import { z } from 'zod'
import { GRAPH_ENTITY_TYPES, type GraphEntityType } from '~~/shared/types/graph'
import { litellmCompletion } from '../litellm/createCompletion'
import { useLitellmAdmin, useLitellmForUser } from '../ai/litellmClient'
import { FEATURE_TAGS, featureMetadata } from '../litellm/featureTags'
import { modelRequestParams } from '../litellm/modelParams'
import { providerRequestFields, withProviderErrors } from '../aiProviders/requestFields'
import type { ResolvedAiProvider } from '../aiProviders/resolve'
import { useLogger } from '../platform/logger'

type GraphSpendContext = Parameters<typeof featureMetadata>[1]

const log = useLogger('graph-extract')

export interface ExtractedEntityDraft {
  surfaceForm: string
  canonicalName: string
  entityType: GraphEntityType
  aliases: string[]
  summary: string
  contextSnippet: string
}

export interface ExtractedRelationDraft {
  sourceName: string
  relationLabel: string
  targetName: string
}

export interface SectionExtractionResult {
  entities: ExtractedEntityDraft[]
  relations: ExtractedRelationDraft[]
}

const EntityItemSchema = z.object({
  surfaceForm: z.string().trim().min(1).max(160),
  canonicalName: z.string().trim().min(1).max(160),
  entityType: z.enum(GRAPH_ENTITY_TYPES),
  aliases: z.array(z.string().trim().min(1).max(120)).max(8).default([]),
  summary: z.string().trim().max(240).default(''),
  contextSnippet: z.string().trim().max(240).default('')
})

const RelationItemSchema = z.object({
  sourceName: z.string().trim().min(1).max(160),
  relationLabel: z.string().trim().min(1).max(60),
  targetName: z.string().trim().min(1).max(160)
})

const ExtractionResponseSchema = z.object({
  entities: z.array(EntityItemSchema).max(25).default([]),
  relations: z.array(RelationItemSchema).max(20).default([])
})

const EXTRACTION_JSON_SCHEMA = {
  name: 'workspace_entity_extraction',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['entities', 'relations'],
    properties: {
      entities: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['surfaceForm', 'canonicalName', 'entityType', 'aliases', 'summary', 'contextSnippet'],
          properties: {
            surfaceForm: { type: 'string' },
            canonicalName: { type: 'string' },
            entityType: { type: 'string', enum: [...GRAPH_ENTITY_TYPES] },
            aliases: { type: 'array', items: { type: 'string' } },
            summary: { type: 'string' },
            contextSnippet: { type: 'string' }
          }
        }
      },
      relations: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['sourceName', 'relationLabel', 'targetName'],
          properties: {
            sourceName: { type: 'string' },
            relationLabel: { type: 'string' },
            targetName: { type: 'string' }
          }
        }
      }
    }
  }
} as const

const SYSTEM_PROMPT = [
  'You extract named entities and typed relationships from a workspace Markdown document to build a knowledge graph.',
  'Extract only salient domain entities: organizations, people, projects, technologies/products, key concepts, and locations.',
  'Skip generic nouns, dates, numbers, and boilerplate headings.',
  'When existing workspace entities are provided, reuse their exact canonicalName whenever a mention refers to the same real-world entity (including abbreviations, nicknames, shortened names, or translations), and put the text as written in surfaceForm.',
  'When the text defines an acronym or alias (for example "BE Semiconductor Industries (BESI)"), set canonicalName to the full name and include the acronym in aliases.',
  'Keep summary to one concise sentence based only on the text, and contextSnippet to the short phrase where the entity appears.',
  'Keep relationLabel short and lowercase (for example "supplies", "works_at", "uses", "depends_on", "part_of").'
].join(' ')

/** Run LiteLLM structured NER + relation extraction on a text chunk. */
export async function extractEntitiesFromText(opts: {
  title: string
  text: string
  existingEntities?: ReadonlyArray<{ canonicalName: string, entityType: GraphEntityType, aliases: readonly string[] }>
  provider: ResolvedAiProvider
  virtualKey?: string | null
  spendCtx?: GraphSpendContext
  excludePeople?: boolean
}): Promise<SectionExtractionResult> {
  const trimmed = opts.text.trim()
  if (trimmed.length < 5) return { entities: [], relations: [] }

  const litellm = opts.virtualKey ? useLitellmForUser(opts.virtualKey) : useLitellmAdmin()
  const providerFields = await providerRequestFields(opts.provider)
  const existingBlock = opts.existingEntities && opts.existingEntities.length > 0
    ? `Existing workspace entities (reuse canonicalName when referring to the same entity):\n${opts.existingEntities.slice(0, 120).map(e => `- ${e.canonicalName} [${e.entityType}]${e.aliases.length > 0 ? ` (aliases: ${e.aliases.slice(0, 5).join(', ')})` : ''}`).join('\n')}\n\n`
    : ''
  const userMsg = `${existingBlock}Document title: ${opts.title}\n\nContent:\n${trimmed.slice(0, 12_000)}`

  try {
    const res = await withProviderErrors(opts.provider, () => litellmCompletion(litellm, {
      ...providerFields,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMsg }
      ],
      response_format: {
        type: 'json_schema',
        json_schema: EXTRACTION_JSON_SCHEMA
      },
      max_tokens: 1400,
      ...modelRequestParams(providerFields.model, { temperature: 0, purpose: 'subcall' }),
      ...featureMetadata(FEATURE_TAGS.utility, opts.spendCtx)
    }))

    const raw = res.choices?.[0]?.message?.content ?? ''
    const parsed = ExtractionResponseSchema.safeParse(JSON.parse(raw))
    if (!parsed.success) return { entities: [], relations: [] }

    const entities = opts.excludePeople
      ? parsed.data.entities.filter(e => e.entityType !== 'person')
      : parsed.data.entities

    return { entities, relations: parsed.data.relations }
  } catch (e) {
    log.warn('entity extraction call failed', { err: e })
    return { entities: [], relations: [] }
  }
}

const DISAMBIGUATION_SCHEMA = {
  name: 'entity_merge_check',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['same'],
    properties: { same: { type: 'boolean' } }
  }
} as const

const CONSOLIDATE_SCHEMA = {
  name: 'entity_merge_suggestions',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['merges'],
    properties: {
      merges: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['sourceEntityId', 'targetEntityId'],
          properties: {
            sourceEntityId: { type: 'string' },
            targetEntityId: { type: 'string' }
          }
        }
      }
    }
  }
} as const

/**
 * Ask the fast LLM to identify duplicate entities in a workspace (for example
 * "LatentSpace" and "LatentSpace Labs", or "BESI" and "BE Semiconductor Industries")
 * that should be merged into one canonical entity.
 */
export async function findDuplicateEntityMergesWithLlm(opts: {
  entities: ReadonlyArray<{ entityId: string, canonicalName: string, entityType: GraphEntityType, aliases: readonly string[] }>
  provider: ResolvedAiProvider
  virtualKey?: string | null
  spendCtx?: GraphSpendContext
}): Promise<Array<{ sourceEntityId: string, targetEntityId: string }>> {
  if (opts.entities.length < 2) return []
  const litellm = opts.virtualKey ? useLitellmForUser(opts.virtualKey) : useLitellmAdmin()
  const providerFields = await providerRequestFields(opts.provider)
  const list = opts.entities.slice(0, 120)
    .map(e => `${e.entityId}: "${e.canonicalName}" [${e.entityType}]${e.aliases.length > 0 ? ` aliases=[${e.aliases.join(', ')}]` : ''}`)
    .join('\n')

  try {
    const res = await withProviderErrors(opts.provider, () => litellmCompletion(litellm, {
      ...providerFields,
      messages: [
        {
          role: 'system',
          content: 'You deduplicate entities in a workspace knowledge graph. Return pairs { sourceEntityId, targetEntityId } where both entries clearly refer to the same real-world entity (abbreviations, shortened names, translations, or spelling variants). Prefer the fuller/more official name as targetEntityId. Return an empty array if there are no clear duplicates.'
        },
        { role: 'user', content: list }
      ],
      response_format: { type: 'json_schema', json_schema: CONSOLIDATE_SCHEMA },
      max_tokens: 400,
      ...modelRequestParams(providerFields.model, { temperature: 0, purpose: 'subcall' }),
      ...featureMetadata(FEATURE_TAGS.utility, opts.spendCtx)
    }))
    const raw = res.choices?.[0]?.message?.content ?? ''
    const parsed = JSON.parse(raw) as { merges?: Array<{ sourceEntityId?: unknown, targetEntityId?: unknown }> }
    if (!Array.isArray(parsed.merges)) return []
    const validIds = new Set(opts.entities.map(e => e.entityId))
    return parsed.merges
      .filter((m): m is { sourceEntityId: string, targetEntityId: string } =>
        typeof m.sourceEntityId === 'string'
        && typeof m.targetEntityId === 'string'
        && m.sourceEntityId !== m.targetEntityId
        && validIds.has(m.sourceEntityId)
        && validIds.has(m.targetEntityId)
      )
  } catch (e) {
    log.warn('entity consolidation call failed', { err: e })
    return []
  }
}

/** Ask the fast model whether two ambiguous entity mentions refer to the same real-world entity. */
export async function confirmEntityMergeWithLlm(opts: {
  candidateName: string
  candidateContext: string
  existingName: string
  existingSummary: string
  entityType: GraphEntityType
  provider: ResolvedAiProvider
  virtualKey?: string | null
  spendCtx?: GraphSpendContext
}): Promise<boolean> {
  const litellm = opts.virtualKey ? useLitellmForUser(opts.virtualKey) : useLitellmAdmin()
  const providerFields = await providerRequestFields(opts.provider)

  try {
    const res = await withProviderErrors(opts.provider, () => litellmCompletion(litellm, {
      ...providerFields,
      messages: [
        { role: 'system', content: 'Answer whether two entity mentions in the same workspace refer to the exact same real-world entity. Return JSON { "same": true | false }.' },
        {
          role: 'user',
          content: `Type: ${opts.entityType}\nExisting: "${opts.existingName}" (${opts.existingSummary || 'no summary'})\nNew mention: "${opts.candidateName}" (context: "${opts.candidateContext || 'none'}")`
        }
      ],
      response_format: { type: 'json_schema', json_schema: DISAMBIGUATION_SCHEMA },
      max_tokens: 40,
      ...modelRequestParams(providerFields.model, { temperature: 0, purpose: 'subcall' }),
      ...featureMetadata(FEATURE_TAGS.utility, opts.spendCtx)
    }))
    const raw = res.choices?.[0]?.message?.content ?? ''
    const parsed = JSON.parse(raw) as { same?: unknown }
    return parsed.same === true
  } catch (e) {
    log.warn('entity disambiguation call failed', { err: e })
    return false
  }
}

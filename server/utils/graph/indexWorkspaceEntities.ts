import { normalizeLinkTarget } from '~~/shared/utils/graph/extractDocLinks'
import { resolveEntityCandidate, splitSectionsWithHashes, type ExistingEntityCandidate } from '~~/shared/utils/graph/entityResolution'
import {
  listWorkspaceDocsForExtraction,
  loadResolutionContext,
  mergeWorkspaceEntities,
  replaceDocumentEntityMentions,
  upsertWorkspaceEntity
} from '../../repos/graphEntities'
import type { WorkspaceAccess } from '../../repos/proofs'
import { embedDocuments } from '../knowledge/embeddings'
import { readWorkerDefault } from '../aiProviders/config'
import type { ResolvedAiProvider } from '../aiProviders/resolve'
import type { featureMetadata } from '../litellm/featureTags'
import { confirmEntityMergeWithLlm, extractEntitiesFromText, findDuplicateEntityMergesWithLlm, type ExtractedEntityDraft } from './extractEntities'
import { useLogger } from '../platform/logger'

type GraphSpendContext = Parameters<typeof featureMetadata>[1]

const log = useLogger('graph-index')

export interface ExtractWorkspaceEntitiesOptions {
  /** Specific docIds to extract; omit to extract all stale/unindexed docs in the workspace. */
  docIds?: readonly string[]
  /** Force re-extraction even when section hashes did not change. */
  force?: boolean
  /** Exclude `person` entities (privacy preference). */
  excludePeople?: boolean
  /** Caller's resolved chat/worker provider; falls back to instance worker default. */
  provider?: ResolvedAiProvider | null
  virtualKey?: string | null
  spendCtx?: GraphSpendContext
}

export interface ExtractWorkspaceEntitiesResult {
  docsProcessed: number
  entitiesResolved: number
  mentionsSaved: number
  relationsSaved: number
  skippedReason?: string
}

async function tryEmbedEntities(drafts: readonly ExtractedEntityDraft[]): Promise<Array<number[] | null>> {
  if (drafts.length === 0) return []
  try {
    const inputs = drafts.map(d => `${d.canonicalName}: ${d.summary || d.contextSnippet || d.entityType}`)
    return await embedDocuments(inputs)
  } catch (e) {
    log.debug('entity embeddings unavailable, continuing with lexical/acronym resolution', { err: e })
    return drafts.map(() => null)
  }
}

async function resolveOrCreateEntity(
  ws: WorkspaceAccess<'editor'>,
  draft: ExtractedEntityDraft,
  embedding: number[] | null,
  existing: ExistingEntityCandidate[],
  negativePairs: Set<string>,
  provider: ResolvedAiProvider,
  opts: ExtractWorkspaceEntitiesOptions
): Promise<string> {
  const decision = resolveEntityCandidate(
    {
      name: draft.canonicalName,
      entityType: draft.entityType,
      aliasHints: [draft.surfaceForm, ...draft.aliases],
      embedding
    },
    existing,
    negativePairs
  )

  let mergeTargetId: string | null = decision.action === 'auto_merge' ? decision.targetEntityId : null
  if (decision.action === 'needs_llm' && decision.targetEntityId) {
    const target = existing.find(e => e.entityId === decision.targetEntityId)
    if (target) {
      const same = await confirmEntityMergeWithLlm({
        candidateName: draft.canonicalName,
        candidateContext: draft.contextSnippet || draft.summary,
        existingName: target.canonicalName,
        existingSummary: '',
        entityType: draft.entityType,
        provider,
        virtualKey: opts.virtualKey,
        spendCtx: opts.spendCtx
      })
      if (same) mergeTargetId = target.entityId
    }
  }

  if (mergeTargetId) {
    const target = existing.find(e => e.entityId === mergeTargetId)
    const updated = await upsertWorkspaceEntity(ws, {
      entityId: mergeTargetId,
      canonicalName: target?.canonicalName ?? draft.canonicalName,
      entityType: draft.entityType,
      aliases: [draft.canonicalName, draft.surfaceForm, ...draft.aliases],
      summary: draft.summary
    })
    if (target) target.aliases = updated.aliases
    return updated.entityId
  }

  const created = await upsertWorkspaceEntity(ws, {
    canonicalName: draft.canonicalName,
    entityType: draft.entityType,
    aliases: [draft.surfaceForm, ...draft.aliases],
    summary: draft.summary,
    embedding
  })
  existing.push({
    entityId: created.entityId,
    canonicalName: created.canonicalName,
    canonicalNameNorm: normalizeLinkTarget(created.canonicalName),
    entityType: created.entityType,
    aliases: created.aliases,
    embedding
  })
  return created.entityId
}

async function processSingleDoc(
  ws: WorkspaceAccess<'editor'>,
  doc: { docId: string, title: string, body: string, yjsId: number | null, prevHashes: Record<string, string> },
  existing: ExistingEntityCandidate[],
  negativePairs: Set<string>,
  provider: ResolvedAiProvider,
  opts: ExtractWorkspaceEntitiesOptions
): Promise<{ processed: boolean, entitiesResolved: number, mentionsSaved: number, relationsSaved: number }> {
  if (doc.body.trim().length < 5 && doc.title.trim().length < 3) return { processed: false, entitiesResolved: 0, mentionsSaved: 0, relationsSaved: 0 }
  const sections = splitSectionsWithHashes(doc.body)
  const nextHashes: Record<string, string> = {}
  let anyChanged = Boolean(opts.force)
  for (const s of sections) {
    nextHashes[s.key] = s.hash
    if (doc.prevHashes[s.key] !== s.hash) anyChanged = true
  }
  if (!anyChanged) return { processed: false, entitiesResolved: 0, mentionsSaved: 0, relationsSaved: 0 }

  const extracted = await extractEntitiesFromText({
    title: doc.title,
    text: doc.body,
    existingEntities: existing,
    provider,
    virtualKey: opts.virtualKey,
    spendCtx: opts.spendCtx ? { ...opts.spendCtx, docId: doc.docId } : undefined,
    excludePeople: opts.excludePeople
  })

  const embeddings = await tryEmbedEntities(extracted.entities)
  const nameToEntityId = new Map<string, string>()
  const mentions: Array<{ entityId: string, surfaceForm: string, contextSnippet: string, confidence: number }> = []

  for (let i = 0; i < extracted.entities.length; i++) {
    const draft = extracted.entities[i]
    if (!draft) continue
    const entityId = await resolveOrCreateEntity(ws, draft, embeddings[i] ?? null, existing, negativePairs, provider, opts)
    nameToEntityId.set(normalizeLinkTarget(draft.canonicalName), entityId)
    nameToEntityId.set(normalizeLinkTarget(draft.surfaceForm), entityId)
    mentions.push({ entityId, surfaceForm: draft.surfaceForm, contextSnippet: draft.contextSnippet, confidence: 0.85 })
  }

  const relations = extracted.relations
    .map((r) => {
      const srcId = nameToEntityId.get(normalizeLinkTarget(r.sourceName))
      const tgtId = nameToEntityId.get(normalizeLinkTarget(r.targetName))
      return srcId && tgtId && srcId !== tgtId ? { sourceEntityId: srcId, targetEntityId: tgtId, relationLabel: r.relationLabel } : null
    })
    .filter((r): r is NonNullable<typeof r> => r !== null)

  await replaceDocumentEntityMentions(ws, { docId: doc.docId, yjsId: doc.yjsId, sectionHashes: nextHashes, mentions, relations })
  return { processed: true, entitiesResolved: mentions.length, mentionsSaved: mentions.length, relationsSaved: relations.length }
}

function resolveDefaultWorkerProvider(): ResolvedAiProvider | null {
  const def = readWorkerDefault()
  if (!def) return null
  return {
    capability: 'chat',
    source: 'instance',
    model: def.model,
    credentials: def.credentials,
    supportsVision: def.supportsVision
  }
}

async function consolidateDuplicateEntities(
  ws: WorkspaceAccess<'editor'>,
  existing: readonly ExistingEntityCandidate[],
  negativePairs: ReadonlySet<string>,
  provider: ResolvedAiProvider,
  opts: ExtractWorkspaceEntitiesOptions
): Promise<void> {
  if (existing.length < 2) return
  const merges = await findDuplicateEntityMergesWithLlm({
    entities: existing,
    provider,
    virtualKey: opts.virtualKey,
    spendCtx: opts.spendCtx
  })
  const mergedAway = new Set<string>()
  for (const pair of merges) {
    if (mergedAway.has(pair.sourceEntityId) || mergedAway.has(pair.targetEntityId)) continue
    const src = existing.find(e => e.entityId === pair.sourceEntityId)
    if (!src || negativePairs.has(`${pair.targetEntityId}:${src.canonicalNameNorm}`)) continue
    try {
      await mergeWorkspaceEntities(ws, pair.sourceEntityId, pair.targetEntityId)
      mergedAway.add(pair.sourceEntityId)
    } catch (e) {
      log.debug('skipping duplicate merge pair', { pair, err: e })
    }
  }
}

/**
 * Extract entities and typed relations from workspace documents via LiteLLM,
 * resolve aliases against existing workspace entities, and persist mentions.
 */
export async function indexWorkspaceEntities(
  ws: WorkspaceAccess<'editor'>,
  opts: ExtractWorkspaceEntitiesOptions = {}
): Promise<ExtractWorkspaceEntitiesResult> {
  const provider = opts.provider ?? resolveDefaultWorkerProvider()
  if (!provider) {
    return { docsProcessed: 0, entitiesResolved: 0, mentionsSaved: 0, relationsSaved: 0, skippedReason: 'ai_unavailable' }
  }

  const docs = await listWorkspaceDocsForExtraction(ws, opts.docIds)
  if (docs.length === 0) {
    return { docsProcessed: 0, entitiesResolved: 0, mentionsSaved: 0, relationsSaved: 0 }
  }

  const { existing, negativePairs } = await loadResolutionContext(ws)
  let docsProcessed = 0
  let entitiesResolved = 0
  let mentionsSaved = 0
  let relationsSaved = 0

  for (const doc of docs) {
    const r = await processSingleDoc(ws, doc, existing, negativePairs, provider, opts)
    if (r.processed) docsProcessed++
    entitiesResolved += r.entitiesResolved
    mentionsSaved += r.mentionsSaved
    relationsSaved += r.relationsSaved
  }

  await consolidateDuplicateEntities(ws, existing, negativePairs, provider, opts)

  return { docsProcessed, entitiesResolved, mentionsSaved, relationsSaved }
}

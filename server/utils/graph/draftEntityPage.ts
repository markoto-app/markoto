import type { DraftEntityPageResponse, EntityDossierResponse } from '~~/shared/types/graph'
import { normalizeLinkTarget } from '~~/shared/utils/graph/extractDocLinks'
import { createDocument } from '../documents/createDocument'
import { openTrustedCommentClient } from '../documents/commentsServerClient'
import { withoutEmDashes } from '../ai/dashFilter'
import { resolveAiProviders } from '../aiProviders/resolve'
import { providerRequestFields } from '../aiProviders/requestFields'
import { resolveUserPlan } from '../billing/entitlements'
import { getUserKeyToken } from '../litellm/userKeys'
import { litellmCompletion } from '../litellm/createCompletion'
import { useLitellmForUser } from '../ai/litellmClient'
import { FEATURE_TAGS, featureMetadata } from '../litellm/featureTags'
import { modelRequestParams } from '../litellm/modelParams'
import { getEntityDossier, upsertWorkspaceEntity } from '../../repos/graphEntities'
import { resolveGhostLinkToDoc } from '../../repos/graph'
import { useLogger } from '../platform/logger'
import type { UserScope, WorkspaceAccess } from '../../repos/proofs'

const log = useLogger('graph-draft-page')

export interface DraftEntityPageInput {
  owner: UserScope
  ws: WorkspaceAccess<'editor'>
  title: string
  entityId?: string | null
  folderId?: string | null
  draftWithAi?: boolean
  initialMarkdown?: string | null
  customInstructions?: string | null
}

function buildFallbackMarkdown(title: string, dossier: EntityDossierResponse | null): string {
  const lines: string[] = [`# ${title}`, '']
  if (dossier?.entity.summary) {
    lines.push(dossier.entity.summary, '')
  }
  if (dossier && dossier.entity.aliases.length > 0) {
    lines.push(`**Also known as:** ${dossier.entity.aliases.join(', ')}`, '')
  }
  if (dossier && dossier.mentions.length > 0) {
    lines.push('## Mentions in this workspace', '')
    const seen = new Set<string>()
    for (const m of dossier.mentions) {
      if (seen.has(m.docId)) continue
      seen.add(m.docId)
      const snippet = m.contextSnippet ? `: ${m.contextSnippet}` : ''
      lines.push(`- [[${m.docTitle}]]${snippet}`)
    }
    lines.push('')
  }
  return lines.join('\n')
}

async function generateGroundedDraft(
  owner: UserScope,
  ws: WorkspaceAccess<'editor'>,
  title: string,
  dossier: EntityDossierResponse | null,
  customInstructions?: string | null
): Promise<string | null> {
  const plan = await resolveUserPlan(owner.userId)
  const providers = await resolveAiProviders(owner, plan)
  const provider = providers.worker?.utility ?? providers.worker?.fast ?? providers.chat
  if (!provider) return null
  const virtualKey = await getUserKeyToken(owner.userId, plan)
  if (!virtualKey) return null

  const contextParts: string[] = [`Topic / entity title: ${title}`]
  if (dossier) {
    contextParts.push(`Category: ${dossier.entity.entityType}`)
    if (dossier.entity.aliases.length > 0) {
      contextParts.push(`Aliases: ${dossier.entity.aliases.join(', ')}`)
    }
    if (dossier.entity.summary) {
      contextParts.push(`Summary: ${dossier.entity.summary}`)
    }
    if (dossier.mentions.length > 0) {
      const excerpts = dossier.mentions.slice(0, 12).map(
        m => `- From [[${m.docTitle}]] (as "${m.surfaceForm}"): ${m.contextSnippet}`
      )
      contextParts.push(`Workspace mentions:\n${excerpts.join('\n')}`)
    }
    if (dossier.relations.length > 0) {
      const rels = dossier.relations.slice(0, 12).map(
        r => `- ${r.direction === 'outgoing' ? `${title} ${r.relationLabel} [[${r.otherCanonicalName}]]` : `[[${r.otherCanonicalName}]] ${r.relationLabel} ${title}`}`
      )
      contextParts.push(`Known relations:\n${rels.join('\n')}`)
    }
  }
  if (customInstructions?.trim()) {
    contextParts.push(`Additional user instructions: ${customInstructions.trim()}`)
  }

  try {
    const client = useLitellmForUser(virtualKey)
    const providerFields = await providerRequestFields(provider)
    const res = await litellmCompletion(client, {
      ...providerFields,
      ...modelRequestParams(provider.model, { purpose: 'subcall', temperature: 0.3 }),
      max_tokens: 900,
      ...featureMetadata(FEATURE_TAGS.utility, { userId: owner.userId, workspaceId: ws.workspaceId }),
      messages: [
        {
          role: 'system',
          content:
            'You draft clean, concise canonical knowledge-base pages in Markdown for a workspace wiki. '
            + 'Ground the page strictly in the provided workspace mentions and relations; do not invent private facts. '
            + 'Use [[Document Title]] wikilinks to reference related workspace documents or entities. '
            + 'Start with a level-1 heading `# <Title>`, followed by a crisp overview paragraph and short structured sections only when supported by the context. '
            + 'Never use em-dashes (use commas, colons, or parentheses instead). Output only the Markdown body.'
        },
        {
          role: 'user',
          content: contextParts.join('\n\n')
        }
      ]
    })
    const content = res.choices[0]?.message?.content?.trim()
    return content ? withoutEmDashes(content) : null
  } catch (err) {
    log.warn('AI entity page draft failed, falling back to scaffold', { err })
    return null
  }
}

async function seedDocumentMarkdown(docId: string, userId: number, markdown: string): Promise<void> {
  const clean = withoutEmDashes(markdown)
  if (!clean.trim()) return
  const client = await openTrustedCommentClient(docId, `seed:${userId}`)
  try {
    const ytext = client.ydoc.getText('content')
    client.ydoc.transact(() => {
      ytext.insert(0, clean)
    }, `seed:${userId}`)
  } finally {
    await client.destroy()
  }
}

async function reconcileEntityGhostLinks(
  ws: WorkspaceAccess<'editor'>,
  resolvedTitle: string,
  docId: string,
  dossier: EntityDossierResponse | null
): Promise<void> {
  const targets = new Set<string>([normalizeLinkTarget(resolvedTitle)])
  if (dossier) {
    targets.add(normalizeLinkTarget(dossier.entity.canonicalName))
    for (const a of dossier.entity.aliases) targets.add(normalizeLinkTarget(a))
  }
  for (const norm of targets) {
    if (norm) await resolveGhostLinkToDoc(ws, norm, docId)
  }
}

async function resolvePageBody(
  input: DraftEntityPageInput,
  resolvedTitle: string,
  dossier: EntityDossierResponse | null
): Promise<{ body: string | null, draftedWithAi: boolean }> {
  if (input.initialMarkdown?.trim()) {
    return { body: input.initialMarkdown, draftedWithAi: false }
  }
  if (!input.draftWithAi) {
    return { body: null, draftedWithAi: false }
  }
  const aiDraft = await generateGroundedDraft(input.owner, input.ws, resolvedTitle, dossier, input.customInstructions)
  if (aiDraft) return { body: aiDraft, draftedWithAi: true }
  return { body: buildFallbackMarkdown(resolvedTitle, dossier), draftedWithAi: false }
}

/**
 * Create a canonical workspace document for an entity or unresolved [[wikilink]],
 * bind `canonical_doc_id` if an entity is linked, reconcile ghost wikilinks, and
 * optionally seed the body via explicit markdown or a grounded LiteLLM draft.
 */
export async function draftEntityPage(input: DraftEntityPageInput): Promise<DraftEntityPageResponse> {
  const dossier = input.entityId
    ? await getEntityDossier(input.ws, input.entityId).catch(() => null)
    : null

  const resolvedTitle = (input.title.trim() || dossier?.entity.canonicalName || 'Untitled').slice(0, 255)
  const created = await createDocument({
    owner: input.owner,
    title: resolvedTitle,
    description: dossier?.entity.summary || undefined,
    workspaceId: input.ws.workspaceId,
    folderId: input.folderId ?? null
  })

  if (dossier) {
    await upsertWorkspaceEntity(input.ws, {
      entityId: dossier.entity.entityId,
      canonicalName: dossier.entity.canonicalName,
      canonicalDocId: created.docId,
      isPinned: true
    })
  }

  await reconcileEntityGhostLinks(input.ws, resolvedTitle, created.docId, dossier)

  const { body, draftedWithAi } = await resolvePageBody(input, resolvedTitle, dossier)
  if (body) await seedDocumentMarkdown(created.docId, input.owner.userId, body)

  return {
    docId: created.docId,
    url: created.url,
    title: resolvedTitle,
    entityId: dossier?.entity.entityId ?? null,
    draftedWithAi
  }
}

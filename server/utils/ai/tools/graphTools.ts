import { z } from 'zod'
import { GRAPH_ENTITY_TYPES } from '~~/shared/types/graph'
import { aiStatus } from '~~/shared/ai/statusSteps'
import { planRank, type PlanName } from '~~/shared/config/tiers'
import { defineMetaTool, toolError, toolOk, type ToolResult } from './toolDefinition'
import type { MetaToolContext } from '../../agentic/toolContext'
import { getDocumentNeighborhood, getWorkspaceGraph } from '../../../repos/graph'
import { getEntityDossier, mergeWorkspaceEntities, searchWorkspaceEntities, upsertWorkspaceEntity } from '../../../repos/graphEntities'
import { findWorkspaceGraphGaps } from '../../../repos/graphGaps'
import { getCrossWorkspaceGraph } from '../../../repos/graphCrossWorkspace'
import { memberWorkspaceProofs } from '../../access/workspaceAccess'
import { planHasFeature, resolveUserPlan, resolveWorkspacePlan } from '../../billing/entitlements'
import { draftEntityPage } from '../../graph/draftEntityPage'
import { isRepoError } from '../../../repos/errors'

export const GetWorkspaceGraphArgs = z.object({
  folder_id: z.string().trim().min(1).max(64).optional()
    .describe('Optional folder id to restrict the graph to that folder and its subfolders.'),
  include_orphans: z.boolean().optional()
    .describe('Include documents with zero incoming or outgoing links. Default true.'),
  include_ghosts: z.boolean().optional()
    .describe('Include unresolved [[wikilink]] targets (missing pages) and their mention counts. Default true.')
}).describe('Read the workspace knowledge graph: documents, explicit [[wikilink]] and /d/ links, project-context links, unresolved ghost targets, and summary stats.')

export const GetDocumentNeighborhoodArgs = z.object({
  depth: z.union([z.literal(1), z.literal(2)]).optional()
    .describe('How many hops from the document to traverse (1 or 2). Default 1.')
}).describe('Read the local graph neighborhood around a document: outgoing links, backlinks, project-context links, and unresolved [[wikilink]] targets.')

export const SearchEntitiesArgs = z.object({
  query: z.string().trim().max(120).optional()
    .describe('Optional search text matching canonical names or aliases (e.g. "BESI" finds "BE Semiconductor Industries"). Omit to list all entities.'),
  entity_type: z.enum(GRAPH_ENTITY_TYPES).optional()
    .describe('Optional entity category filter.')
}).describe('Search canonical entities and their aliases in a workspace.')

export const GetEntityDossierArgs = z.object({
  entity_id: z.string().trim().min(1).max(64)
    .describe('The entity id (from search_entities or get_workspace_graph).')
}).describe('Read everything a workspace knows about an entity: canonical page, aliases, summary, all cross-document mention snippets, and typed relations.')

export const UpsertEntityArgs = z.object({
  entity_id: z.string().trim().min(1).max(64).optional()
    .describe('Optional existing entity id to update. Omit to create or match by canonical_name.'),
  canonical_name: z.string().trim().min(1).max(160)
    .describe('Canonical display name of the entity.'),
  entity_type: z.enum(GRAPH_ENTITY_TYPES).optional()
    .describe('Entity category.'),
  aliases: z.array(z.string().trim().min(1).max(120)).max(20).optional()
    .describe('Alternative names or acronyms (e.g. ["BESI"]).'),
  summary: z.string().trim().max(400).optional()
    .describe('Short 1-sentence description.'),
  canonical_doc_id: z.string().trim().min(1).max(64).nullable().optional()
    .describe('Document id that serves as the canonical page for this entity.')
}).describe('Create or update a canonical entity in a workspace knowledge graph.')

export const MergeEntitiesArgs = z.object({
  source_entity_id: z.string().trim().min(1).max(64)
    .describe('The entity id to merge and fold into target_entity_id.'),
  target_entity_id: z.string().trim().min(1).max(64)
    .describe('The canonical entity id to keep.')
}).describe('Merge two entities in a workspace, combining their aliases, mentions, and relations.')

export const FindGraphGapsArgs = z.object({}).describe(
  'Find knowledge gaps in the workspace: unresolved [[wikilink]] targets (missing pages), entities without a canonical page, orphan documents, and disconnected clusters.'
)

export const CreateEntityPageArgs = z.object({
  title: z.string().trim().min(1).max(255)
    .describe('Title of the new canonical page in the current workspace (for example the entity name or unresolved [[wikilink]] target).'),
  entity_id: z.string().trim().min(1).max(64).optional()
    .describe('Optional entity id (from search_entities or find_graph_gaps) to bind this new document as its canonical page.'),
  folder_id: z.string().trim().min(1).max(64).optional()
    .describe('Optional folder id inside the workspace.'),
  initial_markdown: z.string().max(100_000).optional()
    .describe('Markdown body for the new page. Provide this when you have already researched or written the content. If omitted and draft_with_ai is true, the server drafts a page from workspace mentions.'),
  draft_with_ai: z.boolean().optional()
    .describe('When initial_markdown is omitted, auto-draft a grounded page from workspace mentions (default true).')
}).describe('Create a new canonical page inside the current workspace for an entity or unresolved [[wikilink]], bind the entity, and reconcile ghost links. Do not copy the new page body into the current document unless the user asked to.')

export const GetCrossWorkspaceGraphArgs = z.object({}).describe(
  'Read a federated knowledge graph across all workspaces you belong to, including virtual entity bridge edges connecting shared entities across workspaces. Requires a paid plan on hosted deployments.'
)

async function handleGetWorkspaceGraph(
  session: MetaToolContext,
  input: z.output<typeof GetWorkspaceGraphArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess) {
    return toolError('Error: get_workspace_graph requires a workspace.')
  }
  session.updateStatus('tool', aiStatus('readWorkspaceGraph'))
  const graph = await getWorkspaceGraph(session.workspaceAccess, {
    folderId: input.folder_id ?? null,
    includeOrphans: input.include_orphans ?? true,
    includeGhosts: input.include_ghosts ?? true
  })
  return toolOk(JSON.stringify(graph, null, 2))
}

async function handleGetDocumentNeighborhood(
  session: MetaToolContext,
  input: z.output<typeof GetDocumentNeighborhoodArgs>
): Promise<ToolResult> {
  if (!session.docAccess) {
    return toolError('Error: get_document_neighborhood requires a document.')
  }
  session.updateStatus('tool', aiStatus('readDocNeighborhood'))
  const neighborhood = await getDocumentNeighborhood(session.docAccess, {
    depth: input.depth ?? 1
  })
  return toolOk(JSON.stringify(neighborhood, null, 2))
}

async function handleSearchEntities(
  session: MetaToolContext,
  input: z.output<typeof SearchEntitiesArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess) {
    return toolError('Error: search_entities requires a workspace.')
  }
  session.updateStatus(
    'tool',
    input.query?.trim()
      ? aiStatus('searchEntities', { query: input.query.trim() })
      : aiStatus('searchEntitiesAny')
  )
  const entities = await searchWorkspaceEntities(session.workspaceAccess, input.query ?? '', input.entity_type ?? null)
  return toolOk(JSON.stringify({ entities }, null, 2))
}

async function handleGetEntityDossier(
  session: MetaToolContext,
  input: z.output<typeof GetEntityDossierArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess) {
    return toolError('Error: get_entity_dossier requires a workspace.')
  }
  session.updateStatus('tool', aiStatus('readEntityDossier'))
  try {
    const dossier = await getEntityDossier(session.workspaceAccess, input.entity_id)
    return toolOk(JSON.stringify(dossier, null, 2))
  } catch (e) {
    if (isRepoError(e)) return toolError(`Error: ${e.message}`)
    throw e
  }
}

async function handleUpsertEntity(
  session: MetaToolContext,
  input: z.output<typeof UpsertEntityArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess || !session.workspaceAccess.allows('editor')) {
    return toolError('Error: upsert_entity requires editor access in a workspace.')
  }
  session.updateStatus('tool', aiStatus('upsertEntity', { name: input.canonical_name }))
  const entity = await upsertWorkspaceEntity(session.workspaceAccess, {
    entityId: input.entity_id,
    canonicalName: input.canonical_name,
    entityType: input.entity_type,
    aliases: input.aliases,
    summary: input.summary,
    canonicalDocId: input.canonical_doc_id,
    isPinned: true
  })
  return toolOk(JSON.stringify({ entity }, null, 2))
}

async function handleMergeEntities(
  session: MetaToolContext,
  input: z.output<typeof MergeEntitiesArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess || !session.workspaceAccess.allows('editor')) {
    return toolError('Error: merge_entities requires editor access in a workspace.')
  }
  session.updateStatus('tool', aiStatus('mergeEntities'))
  try {
    const entity = await mergeWorkspaceEntities(session.workspaceAccess, input.source_entity_id, input.target_entity_id)
    return toolOk(JSON.stringify({ entity }, null, 2))
  } catch (e) {
    if (isRepoError(e)) return toolError(`Error: ${e.message}`)
    throw e
  }
}

async function handleFindGraphGaps(
  session: MetaToolContext,
  _input: z.output<typeof FindGraphGapsArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess) {
    return toolError('Error: find_graph_gaps requires a workspace.')
  }
  session.updateStatus('tool', aiStatus('findGraphGaps'))
  const gaps = await findWorkspaceGraphGaps(session.workspaceAccess)
  return toolOk(JSON.stringify(gaps, null, 2))
}

async function handleCreateEntityPage(
  session: MetaToolContext,
  input: z.output<typeof CreateEntityPageArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess || !session.workspaceAccess.allows('editor')) {
    return toolError('Error: create_entity_page requires editor access in a workspace.')
  }
  session.updateStatus('tool', aiStatus('createEntityPage', { title: input.title }))
  try {
    const res = await draftEntityPage({
      owner: session.self,
      ws: session.workspaceAccess,
      title: input.title,
      entityId: input.entity_id ?? null,
      folderId: input.folder_id ?? null,
      initialMarkdown: input.initial_markdown ?? null,
      draftWithAi: input.initial_markdown ? false : (input.draft_with_ai ?? true)
    })
    return toolOk(JSON.stringify({
      doc_id: res.docId,
      url: res.url,
      title: res.title,
      entity_id: res.entityId,
      drafted_with_ai: res.draftedWithAi
    }, null, 2))
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Failed to create entity page'
    return toolError(`Error: ${msg}`)
  }
}

async function handleGetCrossWorkspaceGraph(
  session: MetaToolContext,
  _input: z.output<typeof GetCrossWorkspaceGraphArgs>
): Promise<ToolResult> {
  session.updateStatus('tool', aiStatus('readCrossWorkspaceGraph'))
  const proofs = await memberWorkspaceProofs(session.self)
  let bestPlan: PlanName = await resolveUserPlan(session.initiatorUserId)
  if (!planHasFeature(bestPlan, 'crossWorkspaceGraph')) {
    for (const p of proofs) {
      const wsPlan = await resolveWorkspacePlan(p.workspaceId)
      if (planRank(wsPlan) > planRank(bestPlan)) bestPlan = wsPlan
      if (planHasFeature(bestPlan, 'crossWorkspaceGraph')) break
    }
  }
  if (!planHasFeature(bestPlan, 'crossWorkspaceGraph')) {
    return toolError('Error: Cross-workspace knowledge graph requires a paid plan.')
  }
  const graph = await getCrossWorkspaceGraph(session.self, proofs)
  return toolOk(JSON.stringify(graph, null, 2))
}

export const getWorkspaceGraphTool = defineMetaTool({
  name: 'get_workspace_graph',
  description: 'Read the workspace knowledge graph: documents, explicit [[wikilink]] and /d/ links, project-context links, unresolved ghost targets, and orphan/link counts.',
  schema: GetWorkspaceGraphArgs,
  trustBoundary: 'confirm',
  handler: handleGetWorkspaceGraph
})

export const getDocumentNeighborhoodTool = defineMetaTool({
  name: 'get_document_neighborhood',
  description: 'Read the 1-hop or 2-hop local graph around the current document: outgoing links, backlinks, project-context links, and unresolved [[wikilink]] targets.',
  schema: GetDocumentNeighborhoodArgs,
  trustBoundary: 'confirm',
  handler: handleGetDocumentNeighborhood
})

export const searchEntitiesTool = defineMetaTool({
  name: 'search_entities',
  description: 'Search canonical entities and aliases in the workspace knowledge graph (for example "BESI" finds "BE Semiconductor Industries").',
  schema: SearchEntitiesArgs,
  trustBoundary: 'confirm',
  handler: handleSearchEntities
})

export const getEntityDossierTool = defineMetaTool({
  name: 'get_entity_dossier',
  description: 'Read everything the workspace knows about one entity: canonical page, aliases, summary, cross-document mentions with snippets, and typed relations.',
  schema: GetEntityDossierArgs,
  trustBoundary: 'confirm',
  handler: handleGetEntityDossier
})

export const upsertEntityTool = defineMetaTool({
  name: 'upsert_entity',
  description: 'Create or update a canonical entity, its category, aliases, summary, or canonical document in the workspace knowledge graph.',
  schema: UpsertEntityArgs,
  trustBoundary: 'confirm',
  handler: handleUpsertEntity
})

export const mergeEntitiesTool = defineMetaTool({
  name: 'merge_entities',
  description: 'Merge two entities in the workspace knowledge graph, combining aliases, mentions, and relations.',
  schema: MergeEntitiesArgs,
  trustBoundary: 'confirm',
  handler: handleMergeEntities
})

export const findGraphGapsTool = defineMetaTool({
  name: 'find_graph_gaps',
  description: 'Find knowledge gaps in the workspace: missing pages referenced by [[wikilinks]], canonical entities without their own page, orphan documents, and disconnected clusters.',
  schema: FindGraphGapsArgs,
  trustBoundary: 'confirm',
  handler: handleFindGraphGaps
})

export const createEntityPageTool = defineMetaTool({
  name: 'create_entity_page',
  description: 'Create a NEW canonical page inside the current workspace for an entity or unresolved [[wikilink]], bind the entity\'s canonical_doc_id, and reconcile ghost links. Use this instead of create_document when creating pages for workspace entities or missing [[wikilinks]]. Do NOT copy the new page\'s text into the current document unless the user asked you to.',
  schema: CreateEntityPageArgs,
  trustBoundary: 'confirm',
  handler: handleCreateEntityPage
})

export const getCrossWorkspaceGraphTool = defineMetaTool({
  name: 'get_cross_workspace_graph',
  description: 'Read a federated knowledge graph across all workspaces the user belongs to, including virtual cross-workspace entity bridge edges.',
  schema: GetCrossWorkspaceGraphArgs,
  trustBoundary: 'confirm',
  handler: handleGetCrossWorkspaceGraph
})

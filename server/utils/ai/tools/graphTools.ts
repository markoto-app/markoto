import { z } from 'zod'
import { GRAPH_ENTITY_TYPES } from '~~/shared/types/graph'
import { defineMetaTool, toolError, toolOk, type ToolResult } from './toolDefinition'
import type { MetaToolContext } from '../../agentic/toolContext'
import { getDocumentNeighborhood, getWorkspaceGraph } from '../../../repos/graph'
import { getEntityDossier, mergeWorkspaceEntities, searchWorkspaceEntities, upsertWorkspaceEntity } from '../../../repos/graphEntities'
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

async function handleGetWorkspaceGraph(
  session: MetaToolContext,
  input: z.output<typeof GetWorkspaceGraphArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess) {
    return toolError('Error: get_workspace_graph requires a workspace.')
  }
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
  const neighborhood = await getDocumentNeighborhood(session.docAccess, {
    depth: input.depth ?? 1
  })
  return toolOk(JSON.stringify(neighborhood, null, 2))
}

export const getWorkspaceGraphTool = defineMetaTool({
  name: 'get_workspace_graph',
  description: 'Read the workspace knowledge graph: documents, explicit [[wikilink]] and /d/ links, project-context links, unresolved ghost targets, and orphan/link counts.',
  schema: GetWorkspaceGraphArgs,
  trustBoundary: 'confirm',
  handler: handleGetWorkspaceGraph
})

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

async function handleSearchEntities(
  session: MetaToolContext,
  input: z.output<typeof SearchEntitiesArgs>
): Promise<ToolResult> {
  if (!session.workspaceId || !session.workspaceAccess) {
    return toolError('Error: search_entities requires a workspace.')
  }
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
  try {
    const entity = await mergeWorkspaceEntities(session.workspaceAccess, input.source_entity_id, input.target_entity_id)
    return toolOk(JSON.stringify({ entity }, null, 2))
  } catch (e) {
    if (isRepoError(e)) return toolError(`Error: ${e.message}`)
    throw e
  }
}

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

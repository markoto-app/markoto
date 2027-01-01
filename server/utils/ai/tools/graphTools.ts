import { z } from 'zod'
import { defineMetaTool, toolError, toolOk, type ToolResult } from './toolDefinition'
import type { MetaToolContext } from '../../agentic/toolContext'
import { getDocumentNeighborhood, getWorkspaceGraph } from '../../../repos/graph'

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

export const getDocumentNeighborhoodTool = defineMetaTool({
  name: 'get_document_neighborhood',
  description: 'Read the 1-hop or 2-hop local graph around the current document: outgoing links, backlinks, project-context links, and unresolved [[wikilink]] targets.',
  schema: GetDocumentNeighborhoodArgs,
  trustBoundary: 'confirm',
  handler: handleGetDocumentNeighborhood
})

import { z } from 'zod'
import { getWorkspaceGraph } from '../../../repos/graph'

const querySchema = z.object({
  folderId: z.string().min(1).max(64).optional(),
  includeOrphans: z.enum(['true', 'false']).optional(),
  includeGhosts: z.enum(['true', 'false']).optional()
})

// Full workspace knowledge graph: documents, folders, explicit `[[wikilink]]`
// and `/d/` edges, `document_context_links`, and unresolved ghost nodes.
export default defineApiHandler({
  access: allow.workspace('member'),
  query: querySchema,
  handler: async ({ workspaceAccess, query }) => {
    return await getWorkspaceGraph(workspaceAccess, {
      folderId: query.folderId ?? null,
      includeOrphans: query.includeOrphans !== 'false',
      includeGhosts: query.includeGhosts !== 'false'
    })
  }
})

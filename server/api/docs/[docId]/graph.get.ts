import { z } from 'zod'
import { getDocumentNeighborhood } from '../../../repos/graph'

const querySchema = z.object({
  depth: z.enum(['1', '2']).optional()
})

// 1-hop or 2-hop local graph neighborhood for a document (outgoing links,
// backlinks, project-context links, and unresolved ghost mentions).
export default defineApiHandler({
  access: allow.doc('lookup', { reason: 'Returns local neighborhood for viewers who belong to the document workspace (guests filtered to shared docs); non-members get an empty neighborhood.' }),
  query: querySchema,
  handler: async ({ docAccess, query }) => {
    const depth = query.depth === '2' ? 2 : 1
    if (!docAccess.allows('view')) {
      return {
        docId: docAccess.docId,
        workspaceId: null,
        depth,
        nodes: [],
        ghostNodes: [],
        entities: [],
        edges: [],
        outgoingLinks: [],
        backlinks: [],
        contextLinks: [],
        unresolvedLinks: [],
        mentionedEntities: []
      }
    }
    return await getDocumentNeighborhood(docAccess, { depth })
  }
})

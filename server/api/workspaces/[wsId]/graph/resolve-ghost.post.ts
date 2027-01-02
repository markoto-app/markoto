import { z } from 'zod'
import { resolveGhostLinkToDoc } from '../../../../repos/graph'

const bodySchema = z.object({
  targetTitleNorm: z.string().trim().min(1).max(255),
  targetDocId: z.string().trim().min(1).max(64)
})

// Resolve an unresolved ghost wikilink (e.g. [[LatentSpace]]) to an existing
// workspace document (e.g. LatentSpace Labs).
export default defineApiHandler({
  access: allow.workspace('editor'),
  body: bodySchema,
  handler: async ({ workspaceAccess, body }) => {
    return await resolveGhostLinkToDoc(workspaceAccess, body.targetTitleNorm, body.targetDocId)
  }
})

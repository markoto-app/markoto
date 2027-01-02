import { z } from 'zod'
import { mergeWorkspaceEntities } from '../../../../../repos/graphEntities'
import { isRepoError } from '../../../../../repos/errors'

const bodySchema = z.object({
  sourceEntityId: z.string().min(1).max(64),
  targetEntityId: z.string().min(1).max(64)
})

export default defineApiHandler({
  access: allow.workspace('editor'),
  body: bodySchema,
  handler: async ({ workspaceAccess, body }) => {
    try {
      const entity = await mergeWorkspaceEntities(workspaceAccess, body.sourceEntityId, body.targetEntityId)
      return { entity }
    } catch (e) {
      if (isRepoError(e)) throw apiError('resource/not-found')
      throw e
    }
  }
})

import { z } from 'zod'
import { getEntityDossier } from '../../../../../repos/graphEntities'
import { isRepoError } from '../../../../../repos/errors'

const paramsSchema = z.object({
  wsId: z.string().min(1).max(64),
  entityId: z.string().min(1).max(64)
})

export default defineApiHandler({
  access: allow.workspace('member'),
  params: paramsSchema,
  handler: async ({ workspaceAccess, params }) => {
    try {
      return await getEntityDossier(workspaceAccess, params.entityId)
    } catch (e) {
      if (isRepoError(e)) throw apiError('resource/not-found')
      throw e
    }
  }
})

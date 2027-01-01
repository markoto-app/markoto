import { z } from 'zod'
import { splitEntityAlias } from '../../../../../../repos/graphEntities'
import { isRepoError } from '../../../../../../repos/errors'

const paramsSchema = z.object({
  wsId: z.string().min(1).max(64),
  entityId: z.string().min(1).max(64)
})

const bodySchema = z.object({
  alias: z.string().trim().min(1).max(160),
  createStandalone: z.boolean().optional()
})

export default defineApiHandler({
  access: allow.workspace('editor'),
  params: paramsSchema,
  body: bodySchema,
  handler: async ({ workspaceAccess, params, body }) => {
    try {
      return await splitEntityAlias(workspaceAccess, params.entityId, body.alias, body.createStandalone ?? true)
    } catch (e) {
      if (isRepoError(e)) throw apiError('resource/not-found')
      throw e
    }
  }
})

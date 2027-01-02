import { z } from 'zod'
import { GRAPH_ENTITY_TYPES } from '~~/shared/types/graph'
import { upsertWorkspaceEntity } from '../../../../../repos/graphEntities'

const paramsSchema = z.object({
  wsId: z.string().min(1).max(64),
  entityId: z.string().min(1).max(64)
})

const bodySchema = z.object({
  canonicalName: z.string().trim().min(1).max(160),
  entityType: z.enum(GRAPH_ENTITY_TYPES).optional(),
  color: z.string().trim().max(32).nullable().optional(),
  aliases: z.array(z.string().trim().min(1).max(120)).max(20).optional(),
  summary: z.string().trim().max(400).optional(),
  canonicalDocId: z.string().min(1).max(64).nullable().optional(),
  isPinned: z.boolean().optional()
})

export default defineApiHandler({
  access: allow.workspace('editor'),
  params: paramsSchema,
  body: bodySchema,
  handler: async ({ workspaceAccess, params, body }) => {
    const entity = await upsertWorkspaceEntity(workspaceAccess, {
      entityId: params.entityId,
      canonicalName: body.canonicalName,
      entityType: body.entityType,
      color: body.color,
      aliases: body.aliases,
      summary: body.summary,
      canonicalDocId: body.canonicalDocId,
      isPinned: body.isPinned ?? true
    })
    return { entity }
  }
})

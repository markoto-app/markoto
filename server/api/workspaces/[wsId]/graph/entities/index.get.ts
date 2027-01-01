import { z } from 'zod'
import { GRAPH_ENTITY_TYPES } from '~~/shared/types/graph'
import { searchWorkspaceEntities } from '../../../../../repos/graphEntities'

const querySchema = z.object({
  q: z.string().max(120).optional(),
  type: z.enum(GRAPH_ENTITY_TYPES).optional()
})

export default defineApiHandler({
  access: allow.workspace('member'),
  query: querySchema,
  handler: async ({ workspaceAccess, query }) => {
    const entities = await searchWorkspaceEntities(workspaceAccess, query.q ?? '', query.type ?? null)
    return { entities }
  }
})

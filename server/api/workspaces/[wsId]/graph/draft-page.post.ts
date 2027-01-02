import { z } from 'zod'
import { draftEntityPage } from '../../../../utils/graph/draftEntityPage'

const DraftPageBody = z.object({
  title: z.string().trim().min(1).max(255),
  entityId: z.string().trim().min(1).max(64).optional().nullable(),
  folderId: z.string().trim().min(1).max(64).optional().nullable(),
  draftWithAi: z.boolean().optional().default(true),
  customInstructions: z.string().trim().max(500).optional().nullable()
})

export default defineApiHandler({
  access: allow.workspace('editor'),
  body: DraftPageBody,
  handler: async ({ self, workspaceAccess, body }) => {
    return draftEntityPage({
      owner: self,
      ws: workspaceAccess,
      title: body.title,
      entityId: body.entityId,
      folderId: body.folderId,
      draftWithAi: body.draftWithAi,
      customInstructions: body.customInstructions
    })
  }
})

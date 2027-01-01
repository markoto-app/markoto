import { z } from 'zod'
import { indexWorkspaceEntities } from '../../../../utils/graph/indexWorkspaceEntities'
import { resolveAiProviders } from '../../../../utils/aiProviders/resolve'
import { resolveUserPlan } from '../../../../utils/billing/entitlements'
import { getUserKeyToken } from '../../../../utils/litellm/userKeys'
import { useLogger } from '../../../../utils/platform/logger'

const log = useLogger('graph-extract-route')

const bodySchema = z.object({
  docId: z.string().min(1).max(64).optional(),
  force: z.boolean().optional(),
  excludePeople: z.boolean().optional()
}).optional()

// Trigger on-demand LiteLLM entity + relation extraction for a workspace (or one doc).
export default defineApiHandler({
  access: allow.workspace('editor'),
  body: bodySchema,
  handler: async ({ workspaceAccess, user, self, body }) => {
    const plan = await resolveUserPlan(user.id)
    const providers = await resolveAiProviders(self, plan)
    const provider = providers.worker?.utility ?? providers.worker?.fast ?? providers.chat

    let virtualKey: string | null = null
    try {
      virtualKey = await getUserKeyToken(user.id, plan)
    } catch (e) {
      log.debug('virtual key unavailable for graph extraction, falling back to admin key', { err: e })
    }

    return await indexWorkspaceEntities(workspaceAccess, {
      docIds: body?.docId ? [body.docId] : undefined,
      force: body?.force ?? false,
      excludePeople: body?.excludePeople ?? false,
      provider,
      virtualKey,
      spendCtx: {
        userId: user.id,
        workspaceId: workspaceAccess.workspaceId
      }
    })
  }
})

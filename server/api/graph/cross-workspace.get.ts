import { assertPlanFeature, planHasFeature, resolveUserPlan, resolveWorkspacePlan } from '../../utils/billing/entitlements'
import { listWorkspacesForUser } from '../../repos/workspaces'
import { getCrossWorkspaceGraph } from '../../repos/graphCrossWorkspace'
import { planRank, type PlanName } from '~~/shared/config/tiers'
import type { WorkspaceAccess } from '../../repos/proofs'

/**
 * Resolve the highest effective plan granting the user cross-workspace graph:
 * either their personal plan (Pro) or any workspace subscription they belong to (Team / Business).
 */
async function resolveCrossWorkspacePlan(userId: number, workspaceIds: readonly string[]): Promise<PlanName> {
  let best = await resolveUserPlan(userId)
  if (planHasFeature(best, 'crossWorkspaceGraph')) return best
  for (const wsId of workspaceIds) {
    const wsPlan = await resolveWorkspacePlan(wsId)
    if (planRank(wsPlan) > planRank(best)) best = wsPlan
    if (planHasFeature(best, 'crossWorkspaceGraph')) return best
  }
  return best
}

export default defineApiHandler({
  access: allow.user(),
  handler: async ({ user, self, prove }) => {
    const summaries = await listWorkspacesForUser(self)
    const proofs = (await Promise.all(
      summaries.map(s => prove.workspace(s.workspaceId, 'member'))
    )).filter((p): p is WorkspaceAccess<'member'> => p !== null)

    const plan = await resolveCrossWorkspacePlan(user.id, proofs.map(p => p.workspaceId))
    assertPlanFeature(
      plan,
      'crossWorkspaceGraph',
      'Cross-workspace knowledge graph requires a paid plan.'
    )
    return getCrossWorkspaceGraph(self, proofs)
  }
})

import { findWorkspaceGraphGaps } from '../../../../repos/graphGaps'

export default defineApiHandler({
  access: allow.workspace('member'),
  handler: async ({ workspaceAccess }) => {
    return findWorkspaceGraphGaps(workspaceAccess)
  }
})

import { buildUserOnlyTool } from '../lib/wrapDocBoundTool'
import { GetCrossWorkspaceGraphArgs } from '../../utils/ai/tools/graphTools'

export default buildUserOnlyTool({
  name: 'get_cross_workspace_graph',
  description: 'Read a federated knowledge graph across all workspaces you belong to, including virtual entity bridge edges connecting shared entities across workspaces. Requires a paid plan on hosted deployments.',
  scope: 'documents:read',
  annotations: { readOnlyHint: true, openWorldHint: false },
  inputSchema: GetCrossWorkspaceGraphArgs.shape
})

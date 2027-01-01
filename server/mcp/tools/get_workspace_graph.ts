import { z } from 'zod'
import { buildWorkspaceBoundTool } from '../lib/wrapDocBoundTool'
import { GetWorkspaceGraphArgs } from '../../utils/ai/tools/graphTools'

export default buildWorkspaceBoundTool({
  name: 'get_workspace_graph',
  description: 'Read the workspace knowledge graph: documents, folders, explicit [[wikilink]] and /d/ links, project-context links, unresolved ghost targets (missing pages referenced by [[wikilinks]]), and summary counts (documents, links, orphans, unresolved).',
  scope: 'documents:read',
  minRole: 'viewer',
  annotations: { readOnlyHint: true, openWorldHint: false },
  inputSchema: {
    workspace_id: z.string().min(1).describe('The workspace id whose graph to read.'),
    ...GetWorkspaceGraphArgs.shape
  }
})

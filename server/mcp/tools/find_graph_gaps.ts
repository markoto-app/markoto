import { z } from 'zod'
import { buildWorkspaceBoundTool } from '../lib/wrapDocBoundTool'
import { FindGraphGapsArgs } from '../../utils/ai/tools/graphTools'

export default buildWorkspaceBoundTool({
  name: 'find_graph_gaps',
  description: 'Find knowledge gaps in a workspace: unresolved [[wikilink]] targets (missing pages), canonical entities without a dedicated page, orphan documents, and disconnected document clusters.',
  scope: 'documents:read',
  minRole: 'viewer',
  annotations: { readOnlyHint: true, openWorldHint: false },
  inputSchema: {
    workspace_id: z.string().min(1).describe('The workspace id to analyze for knowledge gaps.'),
    ...FindGraphGapsArgs.shape
  }
})

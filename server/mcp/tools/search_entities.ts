import { z } from 'zod'
import { buildWorkspaceBoundTool } from '../lib/wrapDocBoundTool'
import { SearchEntitiesArgs } from '../../utils/ai/tools/graphTools'

export default buildWorkspaceBoundTool({
  name: 'search_entities',
  description: 'Search canonical entities and their aliases in a workspace knowledge graph (for example querying "BESI" finds "BE Semiconductor Industries" with its aliases, type, mention count, and canonical_doc_id).',
  scope: 'documents:read',
  minRole: 'viewer',
  annotations: { readOnlyHint: true, openWorldHint: false },
  inputSchema: {
    workspace_id: z.string().min(1).describe('The workspace id to search.'),
    ...SearchEntitiesArgs.shape
  }
})

import { z } from 'zod'
import { buildWorkspaceBoundTool } from '../lib/wrapDocBoundTool'
import { MergeEntitiesArgs } from '../../utils/ai/tools/graphTools'

export default buildWorkspaceBoundTool({
  name: 'merge_entities',
  description: 'Merge two entities in a workspace knowledge graph, folding source_entity_id (and its aliases, mentions, and relations) into target_entity_id.',
  scope: 'documents:write',
  minRole: 'editor',
  annotations: { readOnlyHint: false, openWorldHint: false },
  inputSchema: {
    workspace_id: z.string().min(1).describe('The workspace id.'),
    ...MergeEntitiesArgs.shape
  }
})

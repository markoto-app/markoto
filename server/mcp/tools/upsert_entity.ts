import { z } from 'zod'
import { buildWorkspaceBoundTool } from '../lib/wrapDocBoundTool'
import { UpsertEntityArgs } from '../../utils/ai/tools/graphTools'

export default buildWorkspaceBoundTool({
  name: 'upsert_entity',
  description: 'Create or update a canonical entity in a workspace knowledge graph (canonical_name, entity_type, aliases, summary, canonical_doc_id). Pins the entity so background extraction preserves your edits.',
  scope: 'documents:write',
  minRole: 'editor',
  annotations: { readOnlyHint: false, openWorldHint: false },
  inputSchema: {
    workspace_id: z.string().min(1).describe('The workspace id.'),
    ...UpsertEntityArgs.shape
  }
})

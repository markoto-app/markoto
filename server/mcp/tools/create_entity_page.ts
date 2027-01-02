import { z } from 'zod'
import { buildWorkspaceBoundTool } from '../lib/wrapDocBoundTool'
import { CreateEntityPageArgs } from '../../utils/ai/tools/graphTools'

export default buildWorkspaceBoundTool({
  name: 'create_entity_page',
  description: 'Create a canonical workspace page for an entity or unresolved [[wikilink]], bind the entity\'s canonical_doc_id, reconcile ghost links, and seed the page body (or auto-draft from workspace mentions).',
  scope: 'documents:write',
  minRole: 'editor',
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  inputSchema: {
    workspace_id: z.string().min(1).describe('The workspace id where the new canonical page will be created.'),
    ...CreateEntityPageArgs.shape
  }
})

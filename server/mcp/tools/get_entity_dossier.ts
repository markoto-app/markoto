import { z } from 'zod'
import { buildWorkspaceBoundTool } from '../lib/wrapDocBoundTool'
import { GetEntityDossierArgs } from '../../utils/ai/tools/graphTools'

export default buildWorkspaceBoundTool({
  name: 'get_entity_dossier',
  description: 'Read everything a workspace knows about one entity: canonical name, type, aliases, summary, canonical page id, every cross-document mention with its surrounding snippet, and typed relations to other entities.',
  scope: 'documents:read',
  minRole: 'viewer',
  annotations: { readOnlyHint: true, openWorldHint: false },
  inputSchema: {
    workspace_id: z.string().min(1).describe('The workspace id.'),
    ...GetEntityDossierArgs.shape
  }
})

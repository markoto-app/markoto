import { z } from 'zod'
import { buildDocBoundTool } from '../lib/wrapDocBoundTool'
import { GetDocumentNeighborhoodArgs } from '../../utils/ai/tools/graphTools'

export default buildDocBoundTool({
  name: 'get_document_neighborhood',
  description: 'Read the 1-hop or 2-hop local graph neighborhood around a document: outgoing links, backlinks, project-context links, and unresolved [[wikilink]] targets.',
  scope: 'documents:read',
  access: 'view',
  annotations: { readOnlyHint: true, openWorldHint: false },
  inputSchema: {
    doc_id: z.string().min(1).describe('The doc id (the slug from /d/<id>) of the document whose neighborhood to read.'),
    ...GetDocumentNeighborhoodArgs.shape
  }
})

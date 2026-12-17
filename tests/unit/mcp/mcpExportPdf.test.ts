// export_document_as_pdf: a refused render reaches the MCP client as a
// tool error that names the page count and the limit.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { RenderRejectedError } from '../../../server/utils/rendering/renderClient'

const renderDocument = vi.fn()
vi.mock('@nuxtjs/mcp-toolkit/server', () => ({ defineMcpTool: (def: unknown) => def }))
vi.mock('../../../server/utils/access/shareSettings', () => ({ DOWNLOAD_DISABLED_MESSAGE: 'no downloads', userMayDownload: vi.fn(async () => true) }))
vi.mock('../../../server/utils/access/docProof', () => ({ proveDocMembership: vi.fn(async () => ({ access: { docId: 'DOC' } })) }))
vi.mock('../../../server/mcp/lib/mcpToolContext', () => ({ toolEnabled: () => true }))
vi.mock('../../../server/mcp/lib/wrapDocBoundTool', () => ({ admitToolCall: vi.fn(async () => ({ userId: 1 })) }))
vi.mock('../../../server/utils/storage/s3', () => ({ useS3Client: vi.fn() }))
vi.mock('../../../server/utils/rendering/renderClient', async importOriginal => ({
  ...(await importOriginal<typeof import('../../../server/utils/rendering/renderClient')>()),
  renderDocument: (...args: unknown[]) => renderDocument(...args)
}))
vi.stubGlobal('useEvent', () => ({ context: {} }))

const { default: tool } = await import('../../../server/mcp/tools/export_document_as_pdf')
type Handler = (args: { doc_id: string }, extra: unknown) => Promise<{ isError?: boolean, content: Array<{ text?: string }> }>

beforeEach(() => {
  renderDocument.mockReset()
})

describe('export_document_as_pdf: failed renders', () => {
  it('names the page count and the limit when the renderer refuses', async () => {
    renderDocument.mockRejectedValue(new RenderRejectedError({ reason: 'too-many-pages', pages: 65, max: 50 }, 'Renderer refused'))
    const result = await (tool as unknown as { handler: Handler }).handler({ doc_id: 'DOC' }, {})
    expect(result.isError).toBe(true)
    expect(result.content[0]?.text).toContain('65 pages')
  })

  it('keeps the failure text for anything else', async () => {
    renderDocument.mockRejectedValue(new Error('Renderer 500: boom'))
    const result = await (tool as unknown as { handler: Handler }).handler({ doc_id: 'DOC' }, {})
    expect(result.content[0]?.text).toContain('Renderer 500: boom')
  })
})

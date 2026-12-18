// The AI's page tools relay a refused or timed-out render as a sentence the
// model can pass on, and keep the renderer's own text for other failures.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { RenderRejectedError, RenderTimeoutError } from '../../../server/utils/rendering/renderClient'
import { getPageCountTool, viewPagesTool } from '../../../server/utils/ai/tools/renderTools'
import type { MetaToolContext } from '../../../server/utils/agentic/toolContext'

const renderDocument = vi.fn()
vi.mock('../../../server/utils/rendering/renderClient', async importOriginal => ({
  ...(await importOriginal<typeof import('../../../server/utils/rendering/renderClient')>()),
  renderDocument: (...args: unknown[]) => renderDocument(...args)
}))

const ctx = { docAccess: { docId: 'DOC' }, updateStatus: vi.fn() } as unknown as MetaToolContext
const tooMany = new RenderRejectedError({ reason: 'too-many-pages', pages: 65, max: 50 }, 'Renderer refused')

beforeEach(() => {
  renderDocument.mockReset()
})

describe('get_page_count / view_pages: failed renders', () => {
  it('tell the model the page count and the limit when the renderer refuses', async () => {
    renderDocument.mockRejectedValue(tooMany)
    for (const result of [await getPageCountTool.run(ctx, {}), await viewPagesTool.run(ctx, { pages: [1] })]) {
      expect(result.isError).toBe(true)
      expect(result.content).toContain('65 pages')
      expect(result.content).toContain('limited to 50')
    }
  })

  it('tell the model to try again on a timeout', async () => {
    renderDocument.mockRejectedValue(new RenderTimeoutError('slow'))
    const result = await getPageCountTool.run(ctx, {})
    expect(result.content).toMatch(/timed out/)
  })

  it('keep the failure text for anything else', async () => {
    renderDocument.mockRejectedValue(new Error('Renderer 500: boom'))
    expect((await getPageCountTool.run(ctx, {})).content).toContain('Renderer 500: boom')
    expect((await viewPagesTool.run(ctx, { pages: [1] })).content).toContain('Renderer 500: boom')
  })
})

// What a failed render tells people (a registered code) and the AI / MCP
// clients (a fixed sentence): a refusal reads as the limit it is.
import { describe, expect, it, vi } from 'vitest'
import { pdfRenderError, renderFailureForModel } from '../../../server/utils/rendering/renderFailure'
import { RenderRejectedError, RenderTimeoutError } from '../../../server/utils/rendering/renderClient'

vi.mock('@sentry/nuxt', () => ({ captureException: vi.fn() }))

const tooMany = new RenderRejectedError({ reason: 'too-many-pages', pages: 65, max: 50 }, 'Renderer refused')

describe('pdfRenderError', () => {
  it('answers a page-limit refusal with docs/too-many-pages and its numbers', () => {
    const e = pdfRenderError(tooMany)
    expect(e.statusCode).toBe(422)
    expect(e.data).toMatchObject({ code: 'docs/too-many-pages', pages: 65, max: 50 })
  })

  it('answers a timeout with docs/render-timeout and anything else with docs/render-failed', () => {
    expect(pdfRenderError(new RenderTimeoutError('slow')).data).toMatchObject({ code: 'docs/render-timeout' })
    expect(pdfRenderError(new Error('Renderer 500: boom')).data).toMatchObject({ code: 'docs/render-failed' })
  })
})

describe('renderFailureForModel', () => {
  it('names the page count, the limit and the way out', () => {
    const text = renderFailureForModel(tooMany)
    expect(text).toContain('65 pages')
    expect(text).toContain('limited to 50')
    expect(text).toContain('File → Print')
  })

  it('leaves other failures to the caller', () => {
    expect(renderFailureForModel(new Error('Renderer 500'))).toBeNull()
  })
})

describe('renderFailureForModel: other reasons', () => {
  it('says a published page is too large', () => {
    expect(renderFailureForModel(new RenderRejectedError({ reason: 'web-too-large' }, 'Renderer refused'))).toMatch(/too large/)
  })

  it('says to try again after a timeout', () => {
    expect(renderFailureForModel(new RenderTimeoutError('slow'))).toMatch(/timed out/)
  })
})

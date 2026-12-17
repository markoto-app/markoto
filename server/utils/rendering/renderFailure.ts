import type { H3Error } from 'h3'
import { apiError } from '../api/apiError'
import { RenderRejectedError, RenderTimeoutError } from './renderClient'

// What a failed render tells its caller. Each refusal reason maps to one
// registered error code (people) or one fixed sentence (the AI and MCP
// clients), so a product limit reads as itself, never as "something went
// wrong": match on these types here, never on an error's message text.

/** The API error a failed PDF render answers with. */
export function pdfRenderError(e: unknown): H3Error {
  if (e instanceof RenderRejectedError && e.rejection.reason === 'too-many-pages') {
    return apiError('docs/too-many-pages', { pages: e.rejection.pages, max: e.rejection.max }, { cause: e })
  }
  // Too slow (renderer queue full, deadline reached): 504, so the client can
  // tell "try again in a moment" from a broken render.
  if (e instanceof RenderTimeoutError) return apiError('docs/render-timeout', undefined, { cause: e })
  return apiError('docs/render-failed', undefined, { cause: e })
}

/**
 * The sentence an AI tool or MCP client gets for a refused or timed-out
 * render, written so the model can relay it; null for any other failure.
 */
export function renderFailureForModel(e: unknown): string | null {
  if (e instanceof RenderRejectedError) {
    switch (e.rejection.reason) {
      case 'too-many-pages':
        return `The document has ${e.rejection.pages} pages; server-side rendering is limited to ${e.rejection.max} pages, so it cannot be rendered here. Tell the user: they can still save it as a PDF with File → Print (the browser's print dialog), or shorten or split the document.`
      case 'web-too-large':
        return 'The document is too large to render as a web page.'
    }
  }
  if (e instanceof RenderTimeoutError) return 'The renderer is busy and the render timed out. Try again in a moment.'
  return null
}

import type { RenderRejection } from '../../shared/contracts/render'

/**
 * A render refused for a reason the user can act on (the document is too
 * long). Answered with 422 and the reason, logged, and not sent to Sentry:
 * a product limit working as designed, not a fault.
 */
export class RenderRejected extends Error {
  constructor(readonly rejection: RenderRejection, message: string) {
    super(message)
    this.name = 'RenderRejected'
  }
}

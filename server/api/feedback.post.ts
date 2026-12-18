import { nanoid } from 'nanoid'
import { insertFeedback } from '../repos/feedback'
import { notifyFeedbackTelegram } from '../utils/feedback/telegram'
import { FEEDBACK_RATE_LIMIT, feedbackPagePath } from '~~/shared/config/feedback'
import { submitFeedbackBody } from '~~/shared/api/feedback'
import { isApiErrorCode } from '~~/shared/api/errors'

// In-app product feedback from a signed-in user: stored for the admins
// (/admin/feedback) with the author's account, then a best-effort ping to
// the operators that carries no personal data (utils/feedback/telegram.ts).

export default defineApiHandler({
  access: allow.user(),
  body: submitFeedbackBody,
  invalidCode: 'feedback/invalid',
  rateLimit: { ...FEEDBACK_RATE_LIMIT, key: 'user', error: 'feedback/rate-limited' },
  handler: async ({ self, body }) => {
    const feedbackId = `fb-${nanoid(16)}`
    const sentiment = body.sentiment ?? null
    await insertFeedback(self, {
      feedbackId,
      sentiment,
      category: body.category,
      message: body.message,
      // Context the client adds on its own: kept only in a shape we expect,
      // dropped (not refused) otherwise, so the feedback itself still lands.
      pagePath: feedbackPagePath(body.pagePath),
      errorCode: isApiErrorCode(body.errorCode) ? body.errorCode : null,
      contactOk: body.contactOk ?? false,
      locale: body.locale ?? null
    })
    notifyFeedbackTelegram({ category: body.category, sentiment })
    return { ok: true, feedbackId }
  }
})

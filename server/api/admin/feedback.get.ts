import { listFeedbackForAdmin } from '../../repos/feedback'
import { FEEDBACK_STATUSES } from '~~/shared/config/feedback'
import { listFeedbackQuery } from '~~/shared/api/feedback'

// Admin list of product feedback, newest first. Default: the new items.
// The author's email is in the answer only when they allowed contact.

export default defineApiHandler({
  access: allow.admin(),
  query: listFeedbackQuery,
  handler: async ({ query, adminActor }) => {
    const statuses = !query.status ? ['new' as const] : query.status === 'all' ? FEEDBACK_STATUSES : [query.status]
    const rows = await listFeedbackForAdmin(adminActor, statuses, query.limit)
    return rows.map(r => ({
      feedbackId: r.feedbackId,
      sentiment: r.sentiment,
      category: r.category,
      message: r.message,
      pagePath: r.pagePath,
      errorCode: r.errorCode,
      locale: r.locale,
      status: r.status,
      createdAt: r.createdAt.toISOString(),
      handledAt: r.handledAt?.toISOString() ?? null,
      author: { name: r.authorName, email: r.contactOk ? r.authorEmail : null }
    }))
  }
})

// Request schemas of the product feedback routes (`/api/feedback`,
// `/api/admin/feedback/**`). The form validates with the same schema
// before it sends.
import { z } from 'zod'
import { FEEDBACK_CATEGORIES, FEEDBACK_MESSAGE_MAX, FEEDBACK_SENTIMENTS, FEEDBACK_STATUSES } from '../config/feedback'

/**
 * POST /api/feedback. `pagePath` and `errorCode` are context the client
 * adds on its own: the handler strips the path to its path part and drops
 * a code that is not a registered one, instead of refusing the feedback.
 */
export const submitFeedbackBody = z.object({
  sentiment: z.enum(FEEDBACK_SENTIMENTS).nullish(),
  category: z.enum(FEEDBACK_CATEGORIES),
  message: z.string().trim().min(1).max(FEEDBACK_MESSAGE_MAX),
  contactOk: z.boolean().optional(),
  pagePath: z.unknown().optional(),
  errorCode: z.unknown().optional(),
  // A UI locale code (`de`, `zh`); anything else is stored as unknown.
  locale: z.string().regex(/^[a-z]{2}(?:-[a-z0-9]{2,4})?$/i).nullish().catch(null)
})

const FEEDBACK_STATUS_FILTERS = [...FEEDBACK_STATUSES, 'all'] as const

/** GET /api/admin/feedback. An unknown `status` shows the new items; `limit` is clamped to 1–200 (default 100). */
export const listFeedbackQuery = z.object({
  status: z.enum(FEEDBACK_STATUS_FILTERS).optional().catch(undefined),
  limit: z.coerce.number().optional().catch(undefined)
    .transform(v => v === undefined ? 100 : Math.min(200, Math.max(1, Math.trunc(v))))
})

/** PATCH /api/admin/feedback/:feedbackId. */
export const updateFeedbackParams = z.object({ feedbackId: z.string().min(1).max(64) })
export const updateFeedbackBody = z.object({ status: z.enum(FEEDBACK_STATUSES) })

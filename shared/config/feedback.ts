import { HOUR_MS } from './units'

// In-app product feedback (POST /api/feedback, admin page /admin/feedback).
// Shared by the form, the request schema and the table's enum columns, so
// a new value is one edit here.

export const FEEDBACK_SENTIMENTS = ['positive', 'negative'] as const
export type FeedbackSentiment = typeof FEEDBACK_SENTIMENTS[number]

export const FEEDBACK_CATEGORIES = ['bug', 'idea', 'other'] as const
export type FeedbackCategory = typeof FEEDBACK_CATEGORIES[number]

export const FEEDBACK_STATUSES = ['new', 'done'] as const
export type FeedbackStatus = typeof FEEDBACK_STATUSES[number]

/** Longest message the form accepts and the server stores. */
export const FEEDBACK_MESSAGE_MAX = 4000

/** The app path the form was opened on; longer ones are cut, they carry no more meaning. */
export const FEEDBACK_PAGE_PATH_MAX = 300

/** POST /api/feedback: 10 per user per hour. */
export const FEEDBACK_RATE_LIMIT = Object.freeze({ namespace: 'feedback', max: 10, windowMs: HOUR_MS })

/**
 * The path part of an app location, without query string or hash (both
 * can carry tokens: invite links, sign-in returns) and cut to
 * FEEDBACK_PAGE_PATH_MAX. Null for anything that is not an absolute path.
 */
export function feedbackPagePath(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const path = raw.split(/[?#]/, 1)[0]?.trim() ?? ''
  // `//host` would be a protocol-relative URL, not an app path.
  if (!path.startsWith('/') || path.startsWith('//')) return null
  return path.slice(0, FEEDBACK_PAGE_PATH_MAX)
}

import { count, desc, eq, inArray, sql } from 'drizzle-orm'
import { feedback, users } from '../db/schema'
import { useDatabase } from '../db/client'
import type { FeedbackStatus } from '~~/shared/config/feedback'
import type { AdminActor, UserScope } from './proofs'

// Product feedback (`feedback`): written by the signed-in author, read and
// marked handled by instance admins. Rows go with the account (FK cascade).

export type NewFeedback = Omit<typeof feedback.$inferInsert, 'id' | 'userId' | 'status' | 'createdAt' | 'handledAt'>

/** Store feedback written by `author`. */
export async function insertFeedback(author: UserScope, row: NewFeedback): Promise<void> {
  await useDatabase().insert(feedback).values({ ...row, userId: author.userId })
}

/**
 * The admin list: feedback in `statuses`, newest first, with the author's
 * name. The email is projected only when the author ticked "you may
 * contact me": the admin view never sees it otherwise.
 */
export async function listFeedbackForAdmin(_by: AdminActor, statuses: readonly FeedbackStatus[], limit: number) {
  return useDatabase()
    .select({
      feedbackId: feedback.feedbackId,
      sentiment: feedback.sentiment,
      category: feedback.category,
      message: feedback.message,
      pagePath: feedback.pagePath,
      errorCode: feedback.errorCode,
      contactOk: feedback.contactOk,
      locale: feedback.locale,
      status: feedback.status,
      createdAt: feedback.createdAt,
      handledAt: feedback.handledAt,
      authorName: users.name,
      authorEmail: sql<string | null>`CASE WHEN ${feedback.contactOk} THEN ${users.email} ELSE NULL END`
    })
    .from(feedback)
    .innerJoin(users, eq(users.id, feedback.userId))
    .where(inArray(feedback.status, [...statuses]))
    .orderBy(desc(feedback.createdAt), desc(feedback.id))
    .limit(limit)
}

/** Mark feedback done (stamps `handled_at`) or reopen it. False when no such feedback exists. */
export async function setFeedbackStatus(_by: AdminActor, feedbackId: string, status: FeedbackStatus): Promise<boolean> {
  const updated = await useDatabase()
    .update(feedback)
    .set({ status, handledAt: status === 'done' ? sql`now()` : null })
    .where(eq(feedback.feedbackId, feedbackId))
    .returning({ id: feedback.id })
  return updated.length > 0
}

/** Data export: everything the user sent, newest first. */
export async function listFeedbackForExport(self: UserScope) {
  return useDatabase()
    .select({
      feedbackId: feedback.feedbackId,
      sentiment: feedback.sentiment,
      category: feedback.category,
      message: feedback.message,
      pagePath: feedback.pagePath,
      errorCode: feedback.errorCode,
      contactOk: feedback.contactOk,
      locale: feedback.locale,
      status: feedback.status,
      createdAt: feedback.createdAt,
      handledAt: feedback.handledAt
    })
    .from(feedback)
    .where(eq(feedback.userId, self.userId))
    .orderBy(desc(feedback.createdAt), desc(feedback.id))
}

/** How much feedback is still `new` (the admin hub's figure). */
export async function countNewFeedback(_by: AdminActor): Promise<number> {
  const row = (await useDatabase().select({ n: count() }).from(feedback).where(eq(feedback.status, 'new')))[0]
  return row?.n ?? 0
}

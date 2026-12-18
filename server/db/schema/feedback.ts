// In-app product feedback from signed-in users.

import { pgTable, serial, integer, text, timestamp, index, boolean } from 'drizzle-orm/pg-core'
import { FEEDBACK_CATEGORIES, FEEDBACK_SENTIMENTS, FEEDBACK_STATUSES } from '../../../shared/config/feedback'
import { users } from './users'

// What a user told us through the feedback form, read by the instance
// admins on /admin/feedback. Owned by the account: `cascade` deletes it
// with the user, which is the whole retention (no sweeper). The admin
// view shows the author's name, and their email only when `contact_ok`
// (the form's "You may contact me" box) is set.
export const feedback = pgTable('feedback', {
  id: serial('id').primaryKey(),
  feedbackId: text('feedback_id').notNull().unique(),
  userId: integer('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  // The optional thumbs up / down; null when the user picked neither.
  sentiment: text('sentiment', { enum: FEEDBACK_SENTIMENTS }),
  category: text('category', { enum: FEEDBACK_CATEGORIES }).notNull(),
  message: text('message').notNull(),
  // The app path the form was opened on, never its query string or hash.
  pagePath: text('page_path'),
  // A registered API error code when the form was opened from an error.
  errorCode: text('error_code'),
  contactOk: boolean('contact_ok').notNull().default(false),
  locale: text('locale'),
  status: text('status', { enum: FEEDBACK_STATUSES }).notNull().default('new'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  handledAt: timestamp('handled_at', { withTimezone: true })
}, table => [
  // Admin list per status, newest first.
  index('idx_feedback_status').on(table.status, table.createdAt.desc()),
  // Data export per user.
  index('idx_feedback_user').on(table.userId)
])

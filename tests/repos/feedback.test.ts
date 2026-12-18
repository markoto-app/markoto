import { describe, it, expect, beforeEach } from 'vitest'
import { resetDb, testDb } from '../integration/setup/db'
import { createUser } from '../integration/setup/fixtures'
import { adminAs, asUser } from '../helpers/access'
import {
  countNewFeedback,
  insertFeedback,
  listFeedbackForAdmin,
  listFeedbackForExport,
  setFeedbackStatus,
  type NewFeedback
} from '../../server/repos/feedback'

function row(feedbackId: string, overrides: Partial<NewFeedback> = {}): NewFeedback {
  return { feedbackId, sentiment: null, category: 'bug', message: `Message ${feedbackId}`, pagePath: null, errorCode: null, contactOk: false, locale: 'en', ...overrides }
}

describe('feedback repo', () => {
  beforeEach(async () => {
    await resetDb()
  })

  it('lists new feedback newest first with the author\'s name, the email only with contact allowed', async () => {
    const quiet = await createUser({ name: 'Quiet Author', email: 'quiet@test.local' })
    const chatty = await createUser({ name: 'Chatty Author', email: 'chatty@test.local' })
    const admin = await createUser()
    await insertFeedback(asUser(quiet.id), row('fb-1', { sentiment: 'negative', pagePath: '/d/abc', errorCode: 'docs/not-found' }))
    await insertFeedback(asUser(chatty.id), row('fb-2', { sentiment: 'positive', category: 'idea', contactOk: true }))

    const rows = await listFeedbackForAdmin(adminAs(admin.id), ['new'], 50)
    expect(rows.map(r => r.feedbackId)).toEqual(['fb-2', 'fb-1'])
    expect(rows[0]).toMatchObject({ authorName: 'Chatty Author', authorEmail: 'chatty@test.local', contactOk: true, category: 'idea', sentiment: 'positive', status: 'new' })
    expect(rows[1]).toMatchObject({ authorName: 'Quiet Author', authorEmail: null, contactOk: false, pagePath: '/d/abc', errorCode: 'docs/not-found' })
    expect(JSON.stringify(rows)).not.toContain('quiet@test.local')
  })

  it('marks done with a timestamp, reopens, filters by status and counts the new ones', async () => {
    const u = await createUser()
    const admin = adminAs((await createUser()).id)
    await insertFeedback(asUser(u.id), row('fb-a'))
    await insertFeedback(asUser(u.id), row('fb-b'))
    expect(await countNewFeedback(admin)).toBe(2)

    expect(await setFeedbackStatus(admin, 'fb-a', 'done')).toBe(true)
    const done = await listFeedbackForAdmin(admin, ['done'], 50)
    expect(done.map(r => r.feedbackId)).toEqual(['fb-a'])
    expect(done[0]?.handledAt).toBeInstanceOf(Date)
    expect(await countNewFeedback(admin)).toBe(1)
    expect((await listFeedbackForAdmin(admin, ['new', 'done'], 50))).toHaveLength(2)
    expect((await listFeedbackForAdmin(admin, ['new', 'done'], 1))).toHaveLength(1)

    expect(await setFeedbackStatus(admin, 'fb-a', 'new')).toBe(true)
    const reopened = await listFeedbackForAdmin(admin, ['new'], 50)
    expect(reopened.find(r => r.feedbackId === 'fb-a')?.handledAt).toBeNull()
    expect(await setFeedbackStatus(admin, 'fb-missing', 'done')).toBe(false)
  })

  it('exports only the user\'s own feedback', async () => {
    const u = await createUser()
    const other = await createUser()
    await insertFeedback(asUser(u.id), row('fb-mine', { contactOk: true }))
    await insertFeedback(asUser(other.id), row('fb-theirs'))
    const mine = await listFeedbackForExport(asUser(u.id))
    expect(mine.map(r => r.feedbackId)).toEqual(['fb-mine'])
    expect(mine[0]).toMatchObject({ message: 'Message fb-mine', contactOk: true, status: 'new', handledAt: null })
  })

  it('goes with the account (FK cascade is the whole retention)', async () => {
    const u = await createUser()
    const other = await createUser()
    await insertFeedback(asUser(u.id), row('fb-gone'))
    await insertFeedback(asUser(other.id), row('fb-stays'))
    await testDb().query('DELETE FROM users WHERE id = $1', [u.id])
    const left = await testDb().query<{ feedback_id: string }>('SELECT feedback_id FROM feedback')
    expect(left.rows.map(r => r.feedback_id)).toEqual(['fb-stays'])
  })
})

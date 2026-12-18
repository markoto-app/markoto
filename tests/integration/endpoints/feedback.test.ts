import { describe, it, expect, beforeEach } from 'vitest'
import { resetDb, testDb } from '../setup/db'
import { anonClient, loggedInClient } from '../setup/client'
import { createUser } from '../setup/fixtures'
import { TEST_BILLING_OFF_BASE_URL } from '../setup/env'
import { FEEDBACK_MESSAGE_MAX, FEEDBACK_RATE_LIMIT } from '../../../shared/config/feedback'

// The product feedback routes:
//   POST  /api/feedback                        (signed-in users)
//   GET   /api/admin/feedback                  (instance admins)
//   PATCH /api/admin/feedback/:feedbackId      (instance admins)

interface ErrorBody { data?: { code?: string } }

async function promoteToAdmin(userId: number): Promise<void> {
  await testDb().query(`UPDATE users SET is_admin = true WHERE id = $1`, [userId])
}

async function feedbackRows() {
  return (await testDb().query<{ feedback_id: string, user_id: number, sentiment: string | null, category: string, message: string, page_path: string | null, error_code: string | null, contact_ok: boolean, locale: string | null, status: string }>(
    'SELECT feedback_id, user_id, sentiment, category, message, page_path, error_code, contact_ok, locale, status FROM feedback ORDER BY id'
  )).rows
}

describe('POST /api/feedback', () => {
  beforeEach(async () => {
    await resetDb()
  })

  it('refuses anonymous callers', async () => {
    const res = await anonClient().request('/api/feedback', { method: 'POST', body: { category: 'bug', message: 'hi' } })
    expect(res.status).toBe(401)
    expect(await feedbackRows()).toHaveLength(0)
  })

  it('stores the feedback with the author, the path without query or hash and a registered error code', async () => {
    const u = await createUser({ name: 'Maya' })
    const client = await loggedInClient(u.id, u.name)
    const res = await client.request('/api/feedback', {
      method: 'POST',
      body: { sentiment: 'negative', category: 'bug', message: '  Export hangs  ', contactOk: true, pagePath: '/invite/accept?token=secret#x', errorCode: 'export/rate-limited', locale: 'de' }
    })
    expect(res.status).toBe(200)
    const json = await res.json() as { ok: boolean, feedbackId: string }
    expect(json.feedbackId).toMatch(/^fb-/)
    expect(await feedbackRows()).toEqual([{
      feedback_id: json.feedbackId, user_id: u.id, sentiment: 'negative', category: 'bug', message: 'Export hangs',
      page_path: '/invite/accept', error_code: 'export/rate-limited', contact_ok: true, locale: 'de', status: 'new'
    }])
  })

  it('drops context it cannot use instead of refusing the feedback', async () => {
    const u = await createUser()
    const client = await loggedInClient(u.id, u.name)
    const res = await client.request('/api/feedback', {
      method: 'POST',
      body: { category: 'idea', message: 'More themes', pagePath: 'https://evil.example/x', errorCode: 'made/up-code' }
    })
    expect(res.status).toBe(200)
    expect(await feedbackRows()).toMatchObject([{ sentiment: null, page_path: null, error_code: null, contact_ok: false }])
  })

  it('answers feedback/invalid for an empty or too long message or an unknown category', async () => {
    const u = await createUser()
    const client = await loggedInClient(u.id, u.name)
    for (const body of [
      { category: 'bug', message: '   ' },
      { category: 'bug', message: 'x'.repeat(FEEDBACK_MESSAGE_MAX + 1) },
      { category: 'praise', message: 'hello' }
    ]) {
      const res = await client.request('/api/feedback', { method: 'POST', body })
      expect(res.status).toBe(400)
      expect((await res.json() as ErrorBody).data?.code).toBe('feedback/invalid')
    }
    expect(await feedbackRows()).toHaveLength(0)
  })

  it('limits each user to 10 per hour (feedback/rate-limited)', async () => {
    const u = await createUser()
    const client = await loggedInClient(u.id, u.name, TEST_BILLING_OFF_BASE_URL)
    for (let i = 0; i < FEEDBACK_RATE_LIMIT.max; i++) {
      const res = await client.request('/api/feedback', { method: 'POST', body: { category: 'other', message: `n${i}` } })
      expect(res.status).toBe(200)
    }
    const over = await client.request('/api/feedback', { method: 'POST', body: { category: 'other', message: 'one more' } })
    expect(over.status).toBe(429)
    expect((await over.json() as ErrorBody).data?.code).toBe('feedback/rate-limited')
    expect(await feedbackRows()).toHaveLength(FEEDBACK_RATE_LIMIT.max)
  })
})

describe('admin feedback routes', () => {
  beforeEach(async () => {
    await resetDb()
  })

  it('are refused to non-admins', async () => {
    const u = await createUser()
    const client = await loggedInClient(u.id, u.name)
    expect((await client.request('/api/admin/feedback')).status).toBe(403)
    expect((await client.request('/api/admin/feedback/fb-x', { method: 'PATCH', body: { status: 'done' } })).status).toBe(403)
    expect((await anonClient().request('/api/admin/feedback')).status).toBe(401)
  })

  it('list new feedback with the name, the email only when contact is allowed, then mark done and reopen', async () => {
    const quiet = await createUser({ name: 'Quiet', email: 'quiet@test.local' })
    const chatty = await createUser({ name: 'Chatty', email: 'chatty@test.local' })
    const admin = await createUser()
    await promoteToAdmin(admin.id)
    await (await loggedInClient(quiet.id, quiet.name)).request('/api/feedback', { method: 'POST', body: { category: 'bug', message: 'first' } })
    await (await loggedInClient(chatty.id, chatty.name)).request('/api/feedback', { method: 'POST', body: { sentiment: 'positive', category: 'idea', message: 'second', contactOk: true } })

    const adminClient = await loggedInClient(admin.id, admin.name)
    const list = await adminClient.request('/api/admin/feedback')
    expect(list.status).toBe(200)
    const items = await list.json() as Array<{ feedbackId: string, message: string, status: string, handledAt: string | null, author: { name: string | null, email: string | null } }>
    expect(items.map(i => i.message)).toEqual(['second', 'first'])
    expect(items[0]?.author).toEqual({ name: 'Chatty', email: 'chatty@test.local' })
    expect(items[1]?.author).toEqual({ name: 'Quiet', email: null })
    expect(JSON.stringify(items)).not.toContain('quiet@test.local')

    const id = items[1]?.feedbackId ?? ''
    const done = await adminClient.request(`/api/admin/feedback/${id}`, { method: 'PATCH', body: { status: 'done' } })
    expect(done.status).toBe(200)
    expect((await (await adminClient.request('/api/admin/feedback')).json() as unknown[])).toHaveLength(1)
    const doneList = await (await adminClient.request('/api/admin/feedback?status=done')).json() as typeof items
    expect(doneList.map(i => i.feedbackId)).toEqual([id])
    expect(doneList[0]?.handledAt).not.toBeNull()
    expect((await (await adminClient.request('/api/admin/feedback?status=all')).json() as unknown[])).toHaveLength(2)

    const reopen = await adminClient.request(`/api/admin/feedback/${id}`, { method: 'PATCH', body: { status: 'new' } })
    expect(reopen.status).toBe(200)
    expect((await (await adminClient.request('/api/admin/feedback')).json() as unknown[])).toHaveLength(2)
  })

  it('answers feedback/not-found for an unknown id and refuses unknown statuses', async () => {
    const admin = await createUser()
    await promoteToAdmin(admin.id)
    const adminClient = await loggedInClient(admin.id, admin.name)
    const missing = await adminClient.request('/api/admin/feedback/fb-missing', { method: 'PATCH', body: { status: 'done' } })
    expect(missing.status).toBe(404)
    expect((await missing.json() as ErrorBody).data?.code).toBe('feedback/not-found')
    const bad = await adminClient.request('/api/admin/feedback/fb-missing', { method: 'PATCH', body: { status: 'deleted' } })
    expect(bad.status).toBe(400)
  })
})

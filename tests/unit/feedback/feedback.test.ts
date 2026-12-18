import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { stubEnv } from '../../helpers/env'
import { setLogSink } from '../../../shared/logging/core'
import { FEEDBACK_MESSAGE_MAX, FEEDBACK_PAGE_PATH_MAX, feedbackPagePath } from '../../../shared/config/feedback'
import { listFeedbackQuery, submitFeedbackBody, updateFeedbackBody } from '../../../shared/api/feedback'
import { feedbackPingText, notifyFeedbackTelegram } from '../../../server/utils/feedback/telegram'

const TOKEN = '123456789:AAH-secret_bot_token_value'
const realFetch = globalThis.fetch

describe('submitFeedbackBody', () => {
  it('accepts the form as sent and trims the message', () => {
    const r = submitFeedbackBody.parse({ sentiment: 'negative', category: 'bug', message: '  Export hangs  ', contactOk: true, pagePath: '/d/abc', errorCode: 'export/rate-limited', locale: 'de' })
    expect(r).toMatchObject({ sentiment: 'negative', category: 'bug', message: 'Export hangs', contactOk: true, locale: 'de' })
  })

  it('makes the thumbs, the contact box and the context optional', () => {
    expect(submitFeedbackBody.safeParse({ category: 'idea', message: 'More themes' }).success).toBe(true)
    expect(submitFeedbackBody.safeParse({ sentiment: null, category: 'other', message: 'x' }).success).toBe(true)
  })

  it('refuses an empty or too long message and unknown categories or thumbs', () => {
    expect(submitFeedbackBody.safeParse({ category: 'bug', message: '   ' }).success).toBe(false)
    expect(submitFeedbackBody.safeParse({ category: 'bug', message: 'x'.repeat(FEEDBACK_MESSAGE_MAX + 1) }).success).toBe(false)
    expect(submitFeedbackBody.safeParse({ category: 'bug', message: 'x'.repeat(FEEDBACK_MESSAGE_MAX) }).success).toBe(true)
    expect(submitFeedbackBody.safeParse({ category: 'praise', message: 'x' }).success).toBe(false)
    expect(submitFeedbackBody.safeParse({ sentiment: 'meh', category: 'bug', message: 'x' }).success).toBe(false)
  })

  it('stores an unusable locale as unknown instead of refusing', () => {
    expect(submitFeedbackBody.parse({ category: 'bug', message: 'x', locale: '<script>' }).locale).toBeNull()
  })
})

describe('admin feedback schemas', () => {
  it('falls back to the new items and clamps the page size', () => {
    expect(listFeedbackQuery.parse({})).toEqual({ status: undefined, limit: 100 })
    expect(listFeedbackQuery.parse({ status: 'nope', limit: '5000' })).toEqual({ status: undefined, limit: 200 })
    expect(listFeedbackQuery.parse({ status: 'all', limit: '0' })).toEqual({ status: 'all', limit: 1 })
  })

  it('moves feedback only between new and done', () => {
    expect(updateFeedbackBody.safeParse({ status: 'done' }).success).toBe(true)
    expect(updateFeedbackBody.safeParse({ status: 'new' }).success).toBe(true)
    expect(updateFeedbackBody.safeParse({ status: 'deleted' }).success).toBe(false)
  })
})

describe('feedbackPagePath', () => {
  it('keeps the path and drops query string and hash, which can carry tokens', () => {
    expect(feedbackPagePath('/invite/accept?token=secret#x')).toBe('/invite/accept')
    expect(feedbackPagePath('/d/abc#heading')).toBe('/d/abc')
  })

  it('accepts only app paths', () => {
    expect(feedbackPagePath('https://evil.example/x')).toBeNull()
    expect(feedbackPagePath('//evil.example/x')).toBeNull()
    expect(feedbackPagePath('')).toBeNull()
    expect(feedbackPagePath(42)).toBeNull()
  })

  it('cuts very long paths', () => {
    expect(feedbackPagePath(`/${'a'.repeat(1000)}`)).toHaveLength(FEEDBACK_PAGE_PATH_MAX)
  })
})

describe('feedback ping text', () => {
  it('names the kind and links the admin page, nothing else', () => {
    expect(feedbackPingText({ category: 'bug', sentiment: 'negative' }, 'https://markoto.app')).toBe('New feedback: 👎 Bug report\nhttps://markoto.app/admin/feedback')
    expect(feedbackPingText({ category: 'idea', sentiment: 'positive' }, 'https://markoto.app')).toBe('New feedback: 👍 Idea\nhttps://markoto.app/admin/feedback')
    expect(feedbackPingText({ category: 'other', sentiment: null }, null)).toBe('New feedback: Something else\n/admin/feedback')
  })
})

describe('notifyFeedbackTelegram', () => {
  const fetchMock = vi.fn(async () => new Response('{"ok":true}'))
  let records: unknown[] = []

  beforeEach(() => {
    fetchMock.mockReset()
    fetchMock.mockImplementation(async () => new Response('{"ok":true}'))
    vi.stubGlobal('fetch', fetchMock)
    records = []
    setLogSink((record) => {
      records.push(record)
    })
    stubEnv({ NUXT_FEEDBACK_TELEGRAM_BOT_TOKEN: TOKEN, NUXT_FEEDBACK_TELEGRAM_CHAT_ID: '-1001234', NUXT_SITE_URL: 'https://markoto.app' })
  })
  afterEach(() => {
    vi.stubGlobal('fetch', realFetch)
    setLogSink(null)
  })

  function logged(): string {
    return JSON.stringify(records)
  }

  it('posts the ping to the configured chat', () => {
    notifyFeedbackTelegram({ category: 'bug', sentiment: 'negative' })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe(`https://api.telegram.org/bot${TOKEN}/sendMessage`)
    expect(JSON.parse(String(init.body))).toEqual({ chat_id: '-1001234', text: 'New feedback: 👎 Bug report\nhttps://markoto.app/admin/feedback', disable_web_page_preview: true })
  })

  it('sends nothing unless both settings are present', () => {
    stubEnv({ NUXT_FEEDBACK_TELEGRAM_CHAT_ID: undefined })
    notifyFeedbackTelegram({ category: 'idea', sentiment: null })
    stubEnv({ NUXT_FEEDBACK_TELEGRAM_CHAT_ID: '-1001234', NUXT_FEEDBACK_TELEGRAM_BOT_TOKEN: undefined })
    notifyFeedbackTelegram({ category: 'idea', sentiment: null })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('never throws and never logs the token when Telegram fails', async () => {
    fetchMock.mockImplementationOnce(async () => {
      throw new TypeError(`fetch failed: https://api.telegram.org/bot${TOKEN}/sendMessage`)
    })
    expect(() => notifyFeedbackTelegram({ category: 'bug', sentiment: null })).not.toThrow()
    fetchMock.mockImplementationOnce(async () => new Response(`{"description":"bot${TOKEN}"}`, { status: 401 }))
    notifyFeedbackTelegram({ category: 'bug', sentiment: null })
    await vi.waitFor(() => expect(logged()).toContain('feedback ping refused'))
    expect(logged()).toContain('feedback ping failed')
    expect(logged()).toContain('401')
    expect(logged()).not.toContain('secret_bot_token')
  })
})

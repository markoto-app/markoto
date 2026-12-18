import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { stubEnv } from '../../helpers/env'
import { setLogSink } from '../../../shared/logging/core'
import { FEEDBACK_MESSAGE_MAX, FEEDBACK_PAGE_PATH_MAX, feedbackPagePath } from '../../../shared/config/feedback'
import { listFeedbackQuery, submitFeedbackBody, updateFeedbackBody } from '../../../shared/api/feedback'
import { feedbackPingText, notifyFeedbackTelegram } from '../../../server/utils/feedback/telegram'
import { appriseTelegramTargets, splitAppriseUrls } from '../../../shared/utils/notify/appriseUrls'

const TOKEN = '123456789:AAH-secret_bot_token_value'
const OTHER_TOKEN = '987654321:BBx_other-secret'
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

describe('Apprise URL list', () => {
  it('splits on semicolons, commas and whitespace', () => {
    expect(splitAppriseUrls(' a://1 ;b://2,c://3\n d://4  ')).toEqual(['a://1', 'b://2', 'c://3', 'd://4'])
    expect(splitAppriseUrls('')).toEqual([])
    expect(splitAppriseUrls(null)).toEqual([])
  })

  it('reads every chat id of every tgram:// URL and names the other schemes', () => {
    const r = appriseTelegramTargets(`mailto://u:p@smtp.example.com; tgram://${TOKEN}/-1001234/@markoto_ops/, tgram://${OTHER_TOKEN}/42 slack://a/b/c`)
    expect(r.targets).toEqual([
      { botToken: TOKEN, chatId: '-1001234', topicId: null, silent: false },
      { botToken: TOKEN, chatId: '@markoto_ops', topicId: null, silent: false },
      { botToken: OTHER_TOKEN, chatId: '42', topicId: null, silent: false }
    ])
    expect(r.skippedSchemes).toEqual(['mailto', 'slack'])
    expect(r.malformed).toBe(0)
  })

  it('honours the topic (per chat id or ?topic=) and ?silent=, and ignores the other parameters', () => {
    const r = appriseTelegramTargets(`TGRAM://bot${TOKEN}/-1001234:77/55/?topic=9&silent=yes&format=markdown&preview=no&image=yes`)
    expect(r.targets).toEqual([
      { botToken: TOKEN, chatId: '-1001234', topicId: 77, silent: true },
      { botToken: TOKEN, chatId: '55', topicId: 9, silent: true }
    ])
  })

  it('prefixes a bare user name with @', () => {
    expect(appriseTelegramTargets(`tgram://${TOKEN}/markoto_ops`).targets[0]?.chatId).toBe('@markoto_ops')
  })

  it('counts unreadable tgram:// URLs instead of guessing', () => {
    const r = appriseTelegramTargets(`tgram://not-a-token/123 tgram://${TOKEN}/ tgram://${TOKEN}/bad%chat tgram://${TOKEN}/12/?x=1 nonsense`)
    expect(r.targets).toEqual([{ botToken: TOKEN, chatId: '12', topicId: null, silent: false }])
    expect(r.malformed).toBe(3)
    expect(r.skippedSchemes).toEqual(['unknown'])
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
    stubEnv({
      NUXT_OPS_APPRISE_URLS: `mailto://ops:mailpass@smtp.example.com;tgram://${TOKEN}/-1001234:7/?silent=yes`,
      NUXT_SITE_URL: 'https://markoto.app',
      LOG_LEVEL: 'debug'
    })
  })
  afterEach(() => {
    vi.stubGlobal('fetch', realFetch)
    setLogSink(null)
  })

  function logged(): string {
    return JSON.stringify(records)
  }

  it('posts the ping to the Telegram target only, with its topic and silent flag', () => {
    notifyFeedbackTelegram({ category: 'bug', sentiment: 'negative' })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe(`https://api.telegram.org/bot${TOKEN}/sendMessage`)
    expect(JSON.parse(String(init.body))).toEqual({
      chat_id: '-1001234',
      text: 'New feedback: 👎 Bug report\nhttps://markoto.app/admin/feedback',
      disable_web_page_preview: true,
      message_thread_id: 7,
      disable_notification: true
    })
    // The skipped mailto:// entry is named by its scheme only.
    expect(logged()).toContain('mailto')
    expect(logged()).not.toContain('mailpass')
    expect(logged()).not.toContain('smtp.example.com')
  })

  it('sends one message per chat id', () => {
    stubEnv({ NUXT_OPS_APPRISE_URLS: `tgram://${TOKEN}/1/2, tgram://${OTHER_TOKEN}/3` })
    notifyFeedbackTelegram({ category: 'idea', sentiment: null })
    expect(fetchMock).toHaveBeenCalledTimes(3)
  })

  it('sends nothing without Telegram URLs', () => {
    stubEnv({ NUXT_OPS_APPRISE_URLS: undefined })
    notifyFeedbackTelegram({ category: 'idea', sentiment: null })
    stubEnv({ NUXT_OPS_APPRISE_URLS: 'mailto://a@b.example' })
    notifyFeedbackTelegram({ category: 'idea', sentiment: null })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('never throws and never logs a token, chat id or URL', async () => {
    stubEnv({ NUXT_OPS_APPRISE_URLS: `tgram://${TOKEN}/-1001234 tgram://bad-${TOKEN}/-1009999` })
    fetchMock.mockImplementationOnce(async () => {
      throw new TypeError(`fetch failed: https://api.telegram.org/bot${TOKEN}/sendMessage`)
    })
    expect(() => notifyFeedbackTelegram({ category: 'bug', sentiment: null })).not.toThrow()
    fetchMock.mockImplementationOnce(async () => new Response(`{"description":"bot${TOKEN}"}`, { status: 401 }))
    notifyFeedbackTelegram({ category: 'bug', sentiment: null })
    await vi.waitFor(() => expect(logged()).toContain('feedback ping refused'))
    expect(logged()).toContain('feedback ping failed')
    expect(logged()).toContain('unreadable')
    expect(logged()).toContain('401')
    for (const secret of ['secret_bot_token', '123456789', '-1001234', '-1009999', 'api.telegram.org']) {
      expect(logged()).not.toContain(secret)
    }
  })
})

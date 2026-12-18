import type { FeedbackCategory, FeedbackSentiment } from '~~/shared/config/feedback'
import { useEnv } from '~~/shared/env/load'
import { useLogger } from '../platform/logger'
import { emailLinkBaseUrl } from '../platform/siteUrl'

// The operators' "new feedback" ping (NUXT_FEEDBACK_TELEGRAM_*). It says
// only THAT feedback arrived and of which kind, plus a link to the admin
// page: never the message, the page, the error code or anything about the
// author. Telegram therefore receives no personal data and is not a
// sub-processor (server/legal/lawfulBasis.ts, `product_feedback`).

const log = useLogger('feedback-telegram')

const TELEGRAM_API = 'https://api.telegram.org'
const SEND_TIMEOUT_MS = 5000

const CATEGORY_LABEL: Record<FeedbackCategory, string> = {
  bug: 'Bug report',
  idea: 'Idea',
  other: 'Something else'
}

const SENTIMENT_MARK: Record<FeedbackSentiment, string> = {
  positive: '👍',
  negative: '👎'
}

/** The ping's text, in English (it goes to the operators). */
export function feedbackPingText(kind: { category: FeedbackCategory, sentiment: FeedbackSentiment | null }, siteUrl: string | null): string {
  const mark = kind.sentiment ? `${SENTIMENT_MARK[kind.sentiment]} ` : ''
  const link = siteUrl ? `${siteUrl}/admin/feedback` : '/admin/feedback'
  return `New feedback: ${mark}${CATEGORY_LABEL[kind.category]}\n${link}`
}

/**
 * Send the ping when both settings are present. Fire and forget: never
 * throws and never delays the request. Failures are logged by status or
 * error name only, since the request URL carries the bot token.
 */
export function notifyFeedbackTelegram(kind: { category: FeedbackCategory, sentiment: FeedbackSentiment | null }): void {
  const env = useEnv()
  const { telegramBotToken, telegramChatId } = env.feedback
  if (!telegramBotToken || !telegramChatId) return
  const text = feedbackPingText(kind, emailLinkBaseUrl(env.core.siteUrl))
  void fetch(`${TELEGRAM_API}/bot${telegramBotToken}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: telegramChatId, text, disable_web_page_preview: true }),
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS)
  }).then((res) => {
    if (!res.ok) log.warn('feedback ping refused', { status: res.status })
  }, (err: unknown) => {
    log.warn('feedback ping failed', { error: err instanceof Error ? err.name : 'unknown' })
  })
}

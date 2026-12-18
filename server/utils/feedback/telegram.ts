import type { FeedbackCategory, FeedbackSentiment } from '~~/shared/config/feedback'
import { useEnv } from '~~/shared/env/load'
import { appriseTelegramTargets, type TelegramTarget } from '~~/shared/utils/notify/appriseUrls'
import { useLogger } from '../platform/logger'
import { emailLinkBaseUrl } from '../platform/siteUrl'

// The operators' "new feedback" ping, sent to the Telegram entries of
// their Apprise URLs (NUXT_OPS_APPRISE_URLS, the same list the host's
// notification wrapper uses). It says only THAT feedback arrived and of
// which kind, plus a link to the admin page: never the message, the page,
// the error code or anything about the author. Telegram therefore receives
// no personal data and is not a sub-processor (server/legal/lawfulBasis.ts,
// `product_feedback`).
//
// Logs never carry a URL, bot token or chat id: the request URL holds the
// token, so failures are logged by status or error name only.

const log = useLogger('feedback-ping')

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

type FeedbackKind = { category: FeedbackCategory, sentiment: FeedbackSentiment | null }

/** The ping's text, in English (it goes to the operators). */
export function feedbackPingText(kind: FeedbackKind, siteUrl: string | null): string {
  const mark = kind.sentiment ? `${SENTIMENT_MARK[kind.sentiment]} ` : ''
  const link = siteUrl ? `${siteUrl}/admin/feedback` : '/admin/feedback'
  return `New feedback: ${mark}${CATEGORY_LABEL[kind.category]}\n${link}`
}

function sendTelegram(target: TelegramTarget, text: string): void {
  void fetch(`${TELEGRAM_API}/bot${target.botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chat_id: target.chatId,
      text,
      disable_web_page_preview: true,
      ...(target.topicId === null ? {} : { message_thread_id: target.topicId }),
      ...(target.silent ? { disable_notification: true } : {})
    }),
    signal: AbortSignal.timeout(SEND_TIMEOUT_MS)
  }).then((res) => {
    if (!res.ok) log.warn('feedback ping refused', { status: res.status })
  }, (err: unknown) => {
    log.warn('feedback ping failed', { error: err instanceof Error ? err.name : 'unknown' })
  })
}

/** Send the ping to every Telegram target. Fire and forget: never throws, never delays the request. */
export function notifyFeedbackTelegram(kind: FeedbackKind): void {
  const env = useEnv()
  const { targets, skippedSchemes, malformed } = appriseTelegramTargets(env.ops.appriseUrls)
  for (const scheme of skippedSchemes) log.debug('feedback ping skips a non-Telegram notification URL', { scheme })
  if (malformed > 0) log.warn('feedback ping skips unreadable tgram:// URLs', { count: malformed })
  if (targets.length === 0) return
  const text = feedbackPingText(kind, emailLinkBaseUrl(env.core.siteUrl))
  for (const target of targets) sendTelegram(target, text)
}

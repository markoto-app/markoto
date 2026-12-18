// Apprise notification URLs, as the operators keep them for the host's
// notification wrapper and the deploy workflow. The app sends only to
// Telegram itself; this reads the Telegram targets out of the list.
//
// Apprise's syntax (github.com/caronc/apprise/wiki/Notify_telegram):
//   tgram://{bot_token}/{chat_id}[/{chat_id}...][/?{parameters}]
// The bot token contains a colon (`123456789:abc-DEF_ghi`). A chat id is a
// number (negative for groups), `@channel` or a bare user name, and may
// carry its own topic as `{chat_id}:{topic_id}`. Of the parameters, `topic`
// (default topic) and `silent` matter for a plain text ping; `format`,
// `preview`, `image` and `mdv` don't and are ignored.

export interface TelegramTarget {
  botToken: string
  chatId: string
  /** Telegram `message_thread_id` (a forum topic). */
  topicId: number | null
  silent: boolean
}

export interface AppriseTelegramTargets {
  targets: TelegramTarget[]
  /** Schemes of the entries that are not Telegram (`mailto`, `slack`, ...), lower-cased. */
  skippedSchemes: string[]
  /** Entries that look like Telegram but could not be read. */
  malformed: number
}

const BOT_TOKEN = /^\d+:[A-Za-z0-9_-]+$/
const CHAT = /^(-?\d+|@?[A-Za-z][A-Za-z0-9_]{4,})(?::(\d+))?$/
const TOPIC = /^\d+$/
const YES = new Set(['yes', 'true', '1', 'on', 'y'])

/** Split an Apprise URL list: Apprise accepts `;`, `,` and whitespace between URLs. */
export function splitAppriseUrls(raw: string | null | undefined): string[] {
  return (raw ?? '').split(/[\s;,]+/).map(s => s.trim()).filter(Boolean)
}

function schemeOf(url: string): string | null {
  const m = /^([a-z][a-z0-9+.-]*):\/\//i.exec(url)
  return m?.[1]?.toLowerCase() ?? null
}

/** One `tgram://` URL → its targets; null when it cannot be read. */
function parseTelegramUrl(url: string): TelegramTarget[] | null {
  const rest = url.replace(/^tgram:\/\//i, '')
  const q = rest.indexOf('?')
  const path = q === -1 ? rest : rest.slice(0, q)
  const params = new URLSearchParams(q === -1 ? '' : rest.slice(q + 1))
  const [rawToken, ...rawChats] = path.split('/').filter(Boolean).map((p) => {
    try {
      return decodeURIComponent(p)
    } catch {
      return ''
    }
  })
  // Apprise also accepts the token with the Bot API's `bot` prefix.
  const botToken = rawToken?.replace(/^bot(?=\d)/i, '') ?? ''
  if (!BOT_TOKEN.test(botToken) || rawChats.length === 0) return null
  const topicParam = params.get('topic') ?? params.get('thread')
  const defaultTopic = topicParam && TOPIC.test(topicParam) ? Number(topicParam) : null
  const silent = YES.has((params.get('silent') ?? '').toLowerCase())
  const targets: TelegramTarget[] = []
  for (const raw of rawChats) {
    const m = CHAT.exec(raw)
    if (!m?.[1]) return null
    const id = m[1]
    const chatId = /^-?\d+$/.test(id) || id.startsWith('@') ? id : `@${id}`
    targets.push({ botToken, chatId, topicId: m[2] ? Number(m[2]) : defaultTopic, silent })
  }
  return targets
}

/** The Telegram targets of an Apprise URL list, and what was left out. */
export function appriseTelegramTargets(raw: string | null | undefined): AppriseTelegramTargets {
  const out: AppriseTelegramTargets = { targets: [], skippedSchemes: [], malformed: 0 }
  for (const url of splitAppriseUrls(raw)) {
    const scheme = schemeOf(url)
    if (scheme !== 'tgram') {
      out.skippedSchemes.push(scheme ?? 'unknown')
      continue
    }
    const targets = parseTelegramUrl(url)
    if (targets) out.targets.push(...targets)
    else out.malformed += 1
  }
  return out
}

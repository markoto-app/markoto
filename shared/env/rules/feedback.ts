import type { Rule } from '../define'
import type { AppEnv } from '../namespaces'

export const feedbackRules: Rule<AppEnv>[] = [
  {
    services: ['app'],
    // A missing ping must not keep the app from starting.
    warning: true,
    vars: ['NUXT_FEEDBACK_TELEGRAM_BOT_TOKEN', 'NUXT_FEEDBACK_TELEGRAM_CHAT_ID'],
    doc: 'The feedback ping needs both the bot token and the chat id (warning at boot).',
    check: (env) => {
      const { telegramBotToken, telegramChatId } = env.feedback
      if (telegramBotToken && !telegramChatId) return ['NUXT_FEEDBACK_TELEGRAM_BOT_TOKEN is set without NUXT_FEEDBACK_TELEGRAM_CHAT_ID, so no feedback notification is sent.']
      if (telegramChatId && !telegramBotToken) return ['NUXT_FEEDBACK_TELEGRAM_CHAT_ID is set without NUXT_FEEDBACK_TELEGRAM_BOT_TOKEN, so no feedback notification is sent.']
      return []
    }
  }
]

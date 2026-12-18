import { pattern } from '../coerce'
import { defineNamespace, v } from '../define'

// Where the operators hear about new in-app feedback. The ping carries no
// personal data (server/utils/feedback/telegram.ts), only that feedback
// arrived and a link to /admin/feedback.

// The token goes into the Bot API's URL path, so its shape is checked.
const BOT_TOKEN = /^\d+:[A-Za-z0-9_-]+$/
const CHAT_ID = /^(?:-?\d+|@[A-Za-z0-9_]{5,})$/

export const feedback = defineNamespace({
  name: 'feedback',
  title: 'Feedback notifications',
  intro: 'A Telegram message to the operators when a user sends feedback (the type only, never the text or who sent it). Both empty = no notification; the feedback is in /admin/feedback either way.',
  vars: {
    telegramBotToken: v({
      name: 'NUXT_FEEDBACK_TELEGRAM_BOT_TOKEN',
      type: pattern(BOT_TOKEN, 'a Telegram bot token (<digits>:<letters>)'),
      secret: true,
      doc: 'Token of the Telegram bot that posts the feedback ping (from @BotFather).',
      services: ['app'],
      scope: 'both'
    }),
    telegramChatId: v({
      name: 'NUXT_FEEDBACK_TELEGRAM_CHAT_ID',
      type: pattern(CHAT_ID, 'a Telegram chat id (a number) or @channelname'),
      doc: 'Chat, group or channel the bot posts the ping to.',
      services: ['app'],
      scope: 'both'
    })
  }
})

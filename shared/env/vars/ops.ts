import { string } from '../coerce'
import { defineNamespace, v } from '../define'

// Where the app tells the operators about things that need a look (today:
// new in-app feedback). The same Apprise URL list the host's notification
// wrapper and the deploy workflow use, so there is one setting to keep.

export const ops = defineNamespace({
  name: 'ops',
  title: 'Operator notifications',
  intro: 'Apprise URLs the app notifies the operators through. Only Telegram (`tgram://`) is sent by the app itself; other schemes are ignored. Empty = no notification.',
  vars: {
    appriseUrls: v({
      name: 'NUXT_OPS_APPRISE_URLS',
      type: string,
      secret: true,
      doc: 'Apprise URLs for operator notifications (separated by `;`, `,` or spaces); the app sends feedback pings to its `tgram://` entries, other schemes are ignored. Empty = no notification.',
      services: ['app'],
      scope: 'both'
    })
  }
})

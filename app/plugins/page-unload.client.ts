import { trackPageUnload } from '~/utils/platform/pageUnload'

// Lets error toasts tell a request the browser cancelled on navigation
// (Safari rejects them) from a real network failure: see pageUnload.ts.
export default defineNuxtPlugin({
  name: 'markoto:page-unload',
  parallel: true,
  setup() {
    trackPageUnload()
  }
})

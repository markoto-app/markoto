// @vitest-environment nuxt
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { mountSuspended, mockNuxtImport, registerEndpoint } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { FeedbackModal } from '#components'
import ErrorPage from '~/error.vue'

// The feedback form: opened from anywhere through useFeedback() with an
// optional prefill, it sends what the user picked plus the page path and
// error code. Error toasts and the error page offer it to signed-in users.

const { session } = vi.hoisted(() => ({ session: { loggedIn: true } }))
mockNuxtImport('useUserSession', () => () => ({
  loggedIn: ref(session.loggedIn),
  user: ref(session.loggedIn ? { id: 1, name: 'Maya' } : null),
  session: ref({}),
  fetch: vi.fn(),
  clear: vi.fn()
}))

const { toastAdd } = vi.hoisted(() => ({ toastAdd: vi.fn() }))
mockNuxtImport('useToast', () => () => ({ add: toastAdd }))

const bodies: unknown[] = []
registerEndpoint('/api/feedback', {
  method: 'POST',
  handler: async (event) => {
    const { readBody } = await import('h3')
    bodies.push(await readBody(event))
    return { ok: true, feedbackId: 'fb-1' }
  }
})

const mounted: Array<{ unmount: () => void }> = []
const $ = (testid: string) => document.querySelector<HTMLElement>(`[data-testid="${testid}"]`)

beforeEach(() => {
  bodies.length = 0
  toastAdd.mockReset()
  session.loggedIn = true
})
afterEach(() => {
  while (mounted.length) mounted.pop()?.unmount()
  useFeedback().closeFeedback()
})

async function type(text: string): Promise<void> {
  const area = $('feedback-message')?.querySelector('textarea') ?? document.querySelector<HTMLTextAreaElement>('textarea#feedback-message')
  if (!area) throw new Error('no message field')
  area.value = text
  area.dispatchEvent(new Event('input'))
  await flushPromises()
}

describe('feedback form', () => {
  it('sends the thumbs, the prefilled bug category, the message, the page and the error code', async () => {
    mounted.push(await mountSuspended(FeedbackModal, { route: '/d/abc123' }))
    useFeedback().openFeedback({ category: 'bug', errorCode: 'docs/not-found' })
    await flushPromises()
    expect($('feedback-modal')).not.toBeNull()

    $('feedback-negative')?.click()
    await type('  The preview stays blank  ')
    $('feedback-send')?.click()
    await vi.waitFor(() => expect(bodies).toHaveLength(1))
    expect(bodies[0]).toMatchObject({
      sentiment: 'negative',
      category: 'bug',
      message: 'The preview stays blank',
      contactOk: false,
      pagePath: '/d/abc123',
      errorCode: 'docs/not-found'
    })
    await vi.waitFor(() => expect(useFeedback().state.value.open).toBe(false))
  })

  it('cannot be sent without a message', async () => {
    mounted.push(await mountSuspended(FeedbackModal))
    useFeedback().openFeedback()
    await flushPromises()
    expect($('feedback-send')?.hasAttribute('disabled')).toBe(true)
    $('feedback-send')?.click()
    await flushPromises()
    expect(bodies).toHaveLength(0)
  })
})

// useErrorHandler needs a component's setup (vue-i18n).
async function errorHandler(): Promise<ReturnType<typeof useErrorHandler>> {
  let handler: ReturnType<typeof useErrorHandler> | null = null
  const Probe = defineComponent({
    setup() {
      handler = useErrorHandler()
      return () => h('div')
    }
  })
  mounted.push(await mountSuspended(Probe))
  if (!handler) throw new Error('no error handler')
  return handler
}

type ToastArg = { actions?: Array<{ label: string, onClick: () => void }> }

describe('error toasts offer the form', () => {
  it('opens it as a bug report with the error code', async () => {
    const { showError } = await errorHandler()
    showError('error.generic', { statusCode: 500, data: { code: 'internal' } })
    const toast = toastAdd.mock.calls.at(-1)?.[0] as ToastArg
    expect(toast.actions?.[0]?.label).toBe('Tell us what happened')
    toast.actions?.[0]?.onClick()
    expect(useFeedback().state.value).toMatchObject({ open: true, prefill: { category: 'bug', errorCode: 'internal' } })
  })

  it('not for a rate limit, where the toast already says what to do', async () => {
    const { showError } = await errorHandler()
    showError('error.rateLimited', { statusCode: 429, data: { code: 'feedback/rate-limited' } })
    const toast = toastAdd.mock.calls.at(-1)?.[0] as ToastArg
    expect(toast.actions).toBeUndefined()
  })
})

describe('error page', () => {
  it('offers the form to signed-in users with the error\'s code', async () => {
    const error = createError({ statusCode: 500, message: 'boom', data: { code: 'internal' } })
    const w = await mountSuspended(ErrorPage, { props: { error } })
    mounted.push(w)
    await w.get('[data-testid="error-page-feedback"]').trigger('click')
    expect(useFeedback().state.value).toMatchObject({ open: true, prefill: { category: 'bug', errorCode: 'internal' } })
  })

  it('shows no feedback link without a session', async () => {
    session.loggedIn = false
    const w = await mountSuspended(ErrorPage, { props: { error: createError({ statusCode: 404, message: 'nope' }) } })
    mounted.push(w)
    expect(w.find('[data-testid="error-page-feedback"]').exists()).toBe(false)
  })
})

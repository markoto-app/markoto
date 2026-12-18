import type { FeedbackCategory } from '~~/shared/config/feedback'
import type { ApiErrorCode } from '~~/shared/api/errors'

// Opens the feedback form (`FeedbackModal`, mounted once in
// CommonAppOverlays and in app/error.vue) from anywhere: the editor's Help
// menu, the account menu, an error toast, the error page. The form is for
// signed-in users only; callers show the entry point only to them.

export interface FeedbackPrefill {
  category?: FeedbackCategory
  /** A registered API error code when the form is opened from an error. */
  errorCode?: ApiErrorCode | null
}

interface FeedbackFormState {
  open: boolean
  prefill: FeedbackPrefill
  /** The app path the form was opened on (route path: no query string, no hash). */
  pagePath: string | null
  /** Bumped on every open, so the form resets even when it was already open. */
  opened: number
}

export function useFeedback() {
  const state = useState<FeedbackFormState>('feedback-form', () => ({ open: false, prefill: {}, pagePath: null, opened: 0 }))
  const route = useRoute()

  function openFeedback(prefill: FeedbackPrefill = {}): void {
    state.value = { open: true, prefill, pagePath: route.path, opened: state.value.opened + 1 }
  }

  function closeFeedback(): void {
    state.value.open = false
  }

  return { state, openFeedback, closeFeedback }
}

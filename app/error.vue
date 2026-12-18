<script setup lang="ts">
// Nuxt renders this instead of `app.vue` for any unhandled page error
// (404 for an unknown route, 5xx for a failed render), so it has to bring its
// own shell: UApp for Nuxt UI, the brand fonts and the page chrome.
//
// The text is picked by status here, never taken from `error.message`: a
// server error message can carry internals (the framework-level error
// handler already strips them from API responses; this page must not
// re-introduce them from the page-render path).
import type { NuxtError } from '#app'
import { uiFontStylesheetUrls } from '~~/shared/utils/theme/themeFonts'
import { de, en, es, fr, it, ja, zh_cn } from '@nuxt/ui/locale'
import { isApiErrorCode } from '~~/shared/api/errors'
import { apiErrorData, registeredErrorMessage } from '~/utils/api/errors'

const props = defineProps<{ error: NuxtError }>()

const { t, te, locale, localeProperties } = useI18n()

const isNotFound = computed(() => props.error.statusCode === 404)
const title = computed(() => isNotFound.value ? t('error.page.notFoundTitle') : t('error.page.genericTitle'))
// A registered 4xx code (an API URL opened as a tab, e.g. the PDF download)
// has its own text, from the catalog by code, never from `message`.
const codeMessage = computed(() => registeredErrorMessage(props.error.data, { t, te }))
const message = computed(() => codeMessage.value ?? (isNotFound.value ? t('error.page.notFoundMessage') : t('error.page.genericMessage')))

const uiLocales = { en, de, fr, es, it, ja, zh: zh_cn }
const uiLocale = computed(() => uiLocales[locale.value] ?? en)

useHead({
  title: () => `${title.value} · markoto`,
  htmlAttrs: { lang: () => localeProperties.value.language ?? locale.value },
  // An error page is never worth indexing, whatever URL produced it.
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'robots', content: 'noindex' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ...uiFontStylesheetUrls(['Inter', 'JetBrains Mono', 'Fraunces']).map(href => ({ rel: 'stylesheet' as const, href }))
  ]
})

// "Tell us what happened": the feedback form as a bug report, with the
// error's registered code when it carries one. This page replaces app.vue,
// so it mounts the form itself. Signed-in users only (the API refuses
// others).
const { loggedIn } = useUserSession()
const { state: feedbackForm, openFeedback } = useFeedback()
const errorCode = computed(() => {
  // A server-rendered error arrives with `data` as a JSON string.
  const raw = props.error.data
  let data: unknown = raw
  if (typeof raw === 'string') {
    try {
      data = JSON.parse(raw)
    } catch {
      data = null
    }
  }
  const code = apiErrorData({ data })?.code
  return isApiErrorCode(code) ? code : null
})
function tellUs(): void {
  openFeedback({ category: 'bug', errorCode: errorCode.value })
}

// `clearError` with a redirect leaves the error state and navigates in one
// step; going home by link alone would keep rendering this page.
function goHome(): void {
  void clearError({ redirect: '/' })
}
</script>

<template>
  <UApp :locale="uiLocale">
    <div
      class="min-h-[100dvh] bg-default text-default relative"
      data-testid="error-page"
    >
      <CommonHomeLink />
      <main class="max-w-md mx-auto px-4 py-24 sm:py-32 text-center">
        <!-- The status code is a number, not copy: set in the mono register used for meta text. -->
        <p
          class="font-mono text-[10.5px] tracking-[0.06em] uppercase text-muted"
          data-testid="error-page-code"
        >
          {{ error.statusCode }}
        </p>
        <h1
          class="mt-3 font-serif text-3xl font-normal tracking-tight"
          data-testid="error-page-title"
        >
          {{ title }}
        </h1>
        <p
          class="mt-3 text-sm text-muted"
          data-testid="error-page-message"
        >
          {{ message }}
        </p>
        <UButton
          class="mt-8"
          color="neutral"
          variant="outline"
          icon="i-lucide-arrow-left"
          data-testid="error-page-home"
          @click="goHome"
        >
          {{ t('error.page.backHome') }}
        </UButton>
        <p
          v-if="loggedIn"
          class="mt-6 text-sm text-muted"
        >
          <UButton
            variant="link"
            color="neutral"
            class="p-0"
            data-testid="error-page-feedback"
            @click="tellUs"
          >
            {{ t('feedback.tellUs') }}
          </UButton>
        </p>
      </main>
      <LazyFeedbackModal v-if="loggedIn && feedbackForm.opened > 0" />
    </div>
  </UApp>
</template>

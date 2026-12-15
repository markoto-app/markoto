<script setup lang="ts">
import { uiFontStylesheetUrls } from '~~/shared/utils/theme/themeFonts'
import { applyTitleTemplate } from '~~/shared/seo/meta'
import { de, en, es, fr, it, ja, zh_cn } from '@nuxt/ui/locale'

const { t, locales } = useI18n()
// The UI language; `en` on the docs pages, which are English only
// (app/composables/platform/useAreaI18n.ts).
const locale = useAreaLocale()
const { brand: instanceBrand } = useInstanceConfig()

useHead({
  // `%s · markoto`; pages set only their own title. Without one: the
  // default "markoto: Collaborative Markdown".
  titleTemplate: title => applyTitleTemplate(title, instanceBrand.value.name),
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: '#FAF8F4', media: '(prefers-color-scheme: light)' },
    { name: 'theme-color', content: '#14110D', media: '(prefers-color-scheme: dark)' }
  ],
  link: [
    // Brand seal on a bone tile (sumi in dark mode via the SVG's own
    // media query); the .ico is the fallback for browsers without SVG
    // favicons and for the bare /favicon.ico request.
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    // Brand fonts, calibrated against the homepage mockup. Inter is
    // the body/UI workhorse. JetBrains Mono is the eyebrow/meta/CTA
    // register. Fraunces (variable opsz + wght, upright + italic)
    // handles the wordmark, display headlines, and the AI's italic
    // voice. Served from our own origin (shared/utils/theme/themeFonts.ts),
    // no request leaves for Google Fonts.
    ...uiFontStylesheetUrls(['Inter', 'JetBrains Mono', 'Fraunces']).map(href => ({ rel: 'stylesheet' as const, href }))
  ],
  htmlAttrs: {
    // The active UI language (cookie / Accept-Language, `no_prefix`);
    // English on the docs pages.
    lang: () => locales.value.find(l => l.code === locale.value)?.language ?? locale.value
  }
})

// Nuxt UI's own built-in texts (modal close button, command palette, calendar,
// pagination, ...) follow the UI language through UApp's `locale` prop.
const uiLocales: Record<string, typeof en> = { en, de, fr, es, it, ja, zh: zh_cn }
const uiLocale = computed(() => uiLocales[locale.value] ?? en)

// Fallback description; indexable pages set their own (useMarketingSeo,
// docs frontmatter). Open Graph tags come from useMarketingSeo only, so
// a page never shares another page's og:title.
useSeoMeta({
  description: () => t('landing.subtitle')
})

// <link rel="canonical"> for every page (shared/seo/paths.ts).
useCanonical()
</script>

<template>
  <UApp
    :locale="uiLocale"
    :toaster="{ position: 'top-right' }"
  >
    <!-- Offline / deletion-grace banners, onboarding gate, consent
         banner: kept off the server-render page. -->
    <CommonAppOverlays />
    <!-- NuxtLayout wraps NuxtPage with whatever layout the page opts
         into via definePageMeta({ layout: 'name' }). Pages without
         a layout meta render bare (no default layout file exists),
         so existing routes (/d/, /w/, /pricing, /) are unaffected.
         The /docs/* tree opts into the `docs` layout. -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

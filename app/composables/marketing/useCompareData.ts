import { fetchCompareData } from '~/utils/marketing/marketingPage'

/**
 * Claim data of a comparison (content/compare/<competitor>.yml) with its
 * table texts in the page's language: the vue-i18n locale, which on a
 * marketing page is the one its URL names (plugins/marketing-locale.ts).
 * One async-data key per competitor and language, so the page and its
 * `::compare-*` blocks share a single query. An empty competitor (a page
 * that is no comparison) resolves to null.
 */
export function useCompareData(competitor: string) {
  const { locale } = useI18n()
  const language = locale.value
  return useAsyncData(
    `compare:${competitor || '-'}:${language}`,
    () => (competitor ? fetchCompareData(competitor, language) : Promise.resolve(null))
  )
}

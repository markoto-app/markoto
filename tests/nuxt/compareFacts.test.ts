// @vitest-environment nuxt
import { describe, it, expect, afterEach } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { CompareFacts } from '#components'

// `::compare-facts` on a translated comparison page: the table texts
// come from content/compare/<locale>/<slug>.yml (collection
// `compareStrings`) in the page's language, the yes/no values and the
// check date from the English claim data. The collections are faked: the
// component's queries are under test, not Nuxt Content.

const CLAIMS = {
  name: 'Other',
  rows: [
    { feature: 'Price', markoto: { value: 'Free', source: '/docs/x', checked: '2026-11-04' }, competitor: { value: 'Paid plans', source: 'https://example.com/', checked: '2026-10-01' } },
    { feature: 'Slide mode', note: 'Uses reveal.js.', markoto: { value: false, source: '/docs/x', checked: '2026-11-04' }, competitor: { value: true, source: 'https://example.com/', checked: '2026-11-04' } }
  ]
}

const GERMAN = {
  strings: [
    { en: 'Price', text: 'Preis' },
    { en: 'Free', text: 'Kostenlos' },
    { en: 'Paid plans', text: 'Bezahlte Tarife' },
    { en: 'Slide mode', text: 'Folienmodus' },
    { en: 'Uses reveal.js.', text: 'Nutzt reveal.js.' }
  ]
}

const STEMS: Record<string, Record<string, unknown>> = {
  compare: { 'compare/other': CLAIMS },
  compareStrings: { 'compare/de/other': GERMAN }
}

mockNuxtImport('queryCollection', () => (collection: string) => {
  let stem = ''
  const builder = {
    where(_field: string, _op: string, value: string) {
      stem = value
      return builder
    },
    async first() {
      return STEMS[collection]?.[stem] ?? null
    }
  }
  return builder
})

async function mountIn(locale: 'en' | 'de' | 'fr') {
  const i18n = useNuxtApp().$i18n
  await i18n.loadLocaleMessages(locale)
  i18n.locale.value = locale
  return await mountSuspended(CompareFacts, { props: { competitor: 'other' } })
}

describe('::compare-facts in the page\'s language', () => {
  afterEach(() => {
    useNuxtApp().$i18n.locale.value = 'en'
    clearNuxtData()
  })

  it('English: the claim data as written', async () => {
    const table = await mountIn('en')
    const rows = table.findAll('tbody tr')
    expect(rows[0]?.text()).toContain('Price')
    expect(rows[0]?.text()).toContain('Paid plans')
    expect(rows[1]?.find('th').text()).toContain('Uses reveal.js.')
    expect(table.find('.mk-compare__caption').text()).toContain('October 1, 2026')
    table.unmount()
  })

  it('German: translated labels, notes and text values; yes/no and the check date from the English file', async () => {
    const table = await mountIn('de')
    const rows = table.findAll('tbody tr')
    expect(rows[0]?.find('th').text()).toBe('Preis')
    expect(rows[0]?.findAll('td').map(td => td.text())).toEqual(['Kostenlos', 'Bezahlte Tarife'])
    expect(rows[1]?.find('th').text()).toContain('Folienmodus')
    expect(rows[1]?.find('th').text()).toContain('Nutzt reveal.js.')
    expect(rows[1]?.findAll('td').map(td => td.text())).toEqual(['Nein', 'Ja'])
    expect(table.findAll('thead th').map(th => th.text())).toEqual(['markoto', 'Other'])
    expect(table.find('.mk-compare__caption').text()).toContain('1. Oktober 2026')
    expect(table.text()).not.toContain('Paid plans')
    table.unmount()
  })

  it('a language without a texts file shows the English table (the unit test keeps real pages from it)', async () => {
    const table = await mountIn('fr')
    expect(table.findAll('tbody tr')[0]?.find('th').text()).toBe('Price')
    expect(table.findAll('tbody tr')[1]?.findAll('td').map(td => td.text())).toEqual(['Non', 'Oui'])
    table.unmount()
  })
})

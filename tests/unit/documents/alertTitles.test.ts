import { describe, it, expect } from 'vitest'
import { ALERT_KINDS, alertTitleFor, localizeAlertTitles } from '../../../shared/utils/documents/documentLocale'

// The Markdown renderer writes the English kind as an alert's title; the
// preview, PDF and published page show it in the document's language.
const rendered = (kind: string, title: string) => `<div class="markdown-alert markdown-alert-${kind}">\n<p class="markdown-alert-title">${title}</p>\n<p>Body</p>\n</div>`

describe('alert titles in the document language', () => {
  it('swaps every kind for the language word, regional tags included', () => {
    const html = ALERT_KINDS.map(k => rendered(k, k[0]!.toUpperCase() + k.slice(1))).join('\n')
    expect(localizeAlertTitles(html, 'de-CH')).toContain('<p class="markdown-alert-title">Warnung</p>')
    expect(localizeAlertTitles(html, 'it')).toContain('<p class="markdown-alert-title">Suggerimento</p>')
    expect(localizeAlertTitles(html, 'fr')).toContain('<p class="markdown-alert-title">Remarque</p>')
    expect(localizeAlertTitles(html, 'es')).toContain('<p class="markdown-alert-title">Precaución</p>')
  })

  it('also swaps the title of a labelled alert (extra classes on the box)', () => {
    const html = '<div class="markdown-alert markdown-alert-important markoto-alert-labelled">\n<p class="markdown-alert-title">Important</p>\n<p>Satz</p>\n</div>'
    expect(localizeAlertTitles(html, 'de')).toContain('<p class="markdown-alert-title">Wichtig</p>')
  })

  it('keeps English for English and unknown languages, and leaves other HTML untouched', () => {
    const html = `<p>Warning</p>${rendered('note', 'Note')}`
    expect(localizeAlertTitles(html, 'en')).toBe(html)
    expect(localizeAlertTitles(html, 'xx')).toBe(html)
    expect(localizeAlertTitles(html, 'de')).toContain('<p>Warning</p>')
  })

  it('has a title for every kind in every UI language', () => {
    for (const locale of ['en', 'de', 'fr', 'es', 'it', 'ja', 'zh']) {
      for (const kind of ALERT_KINDS) expect(alertTitleFor(kind, locale), `${locale}:${kind}`).toMatch(/\S/)
    }
  })
})

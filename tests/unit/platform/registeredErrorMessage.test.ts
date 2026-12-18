// The error page's text for a registered code: from the catalog by code,
// never a free-form key or message out of the page's query string.
import { describe, expect, it } from 'vitest'
import { registeredErrorMessage } from '../../../app/utils/api/errors'

const catalog: Record<string, string> = {
  'apiErrors.docs.too-many-pages': 'This document has {pages} pages, and PDF export is limited to {max} pages.',
  'error.page.genericMessage': 'Something went wrong.'
}
const i18n = {
  te: (key: string) => key in catalog,
  t: (key: string, params: Record<string, unknown> = {}) => (catalog[key] ?? key).replace(/\{(\w+)\}/g, (_, k: string) => String(params[k]))
}

describe('registeredErrorMessage', () => {
  it('translates a registered code with its params, from an object or the JSON the query carries', () => {
    const data = { code: 'docs/too-many-pages', pages: 65, max: 50 }
    const expected = 'This document has 65 pages, and PDF export is limited to 50 pages.'
    expect(registeredErrorMessage(data, i18n)).toBe(expected)
    expect(registeredErrorMessage(JSON.stringify(data), i18n)).toBe(expected)
  })

  it('gives null when a param the text needs is missing', () => {
    expect(registeredErrorMessage({ code: 'docs/too-many-pages', pages: 65 }, i18n)).toBeNull()
  })

  it('ignores unregistered codes, free-form keys and garbage', () => {
    expect(registeredErrorMessage({ code: 'nope/nope' }, i18n)).toBeNull()
    expect(registeredErrorMessage({ messageKey: 'error.page.genericMessage' }, i18n)).toBeNull()
    expect(registeredErrorMessage('{not json', i18n)).toBeNull()
    expect(registeredErrorMessage(undefined, i18n)).toBeNull()
    expect(registeredErrorMessage([1, 2], i18n)).toBeNull()
  })
})

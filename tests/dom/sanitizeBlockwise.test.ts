// sanitizeRenderedHtml sanitises a large document one top-level node at a
// time, with a cache (app/utils/markdown/sanitizeHtml.ts). That the joined
// pieces equal DOMPurify over the whole document is checked in Chromium
// against the rendered preview fixtures and hostile markup: under
// happy-dom DOMPurify neither drops a leading element correctly nor
// strips handlers, so its results can't be compared here. What is checked
// here: the block path is deterministic (cache) and markup the parser
// treats specially takes the whole-document path.
import { describe, expect, it } from 'vitest'
import { sanitizeRenderedHtml } from '../../app/utils/markdown/sanitizeHtml'

const WHOLE = Number.POSITIVE_INFINITY
describe('sanitizeRenderedHtml blockwise', () => {
  it('gives the same result again from the cache', () => {
    const html = '<p>lead</p>\n<h2 id="x">Two</h2>\n<p>tail <b>b</b></p>'
    expect(sanitizeRenderedHtml(html, 0)).toBe(sanitizeRenderedHtml(html, 0))
  })

  it('sanitises markup with raw-text elements whole', () => {
    const html = '<p>a</p><noscript><p title="</noscript><img src=x onerror=alert(1)>"></noscript><p>b</p>'
    expect(sanitizeRenderedHtml(html, 0)).toBe(sanitizeRenderedHtml(html, WHOLE))
  })
})

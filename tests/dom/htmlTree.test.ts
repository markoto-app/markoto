// The parse cache of composeFinalHtml's DOM passes (app/utils/preview/htmlTree.ts).
import { describe, expect, it } from 'vitest'
import { parseHtml, serializeHtml } from '../../app/utils/preview/htmlTree'

describe('htmlTree', () => {
  it('hands the tree behind the last serialised markup to the next parse of it, once', () => {
    const root = parseHtml('<h2 id="a">A</h2><p>x</p>')
    root.querySelector('p')?.classList.add('lead')
    const html = serializeHtml(root)
    expect(html).toBe('<h2 id="a">A</h2><p class="lead">x</p>')
    const again = parseHtml(html)
    expect(again.querySelector('p.lead')).not.toBeNull()
    again.querySelector('p')?.remove()
    // Handed out once: the next parse of the same markup parses it fresh.
    expect(parseHtml(html).querySelectorAll('p')).toHaveLength(1)
  })

  it('parses other markup fresh', () => {
    serializeHtml(parseHtml('<p>one</p>'))
    expect(parseHtml('<p>two</p>').textContent).toBe('two')
  })
})

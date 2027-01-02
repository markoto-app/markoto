import { describe, expect, it } from 'vitest'
import MarkdownIt from 'markdown-it'
import { wikilinksPlugin } from '~/utils/markdown/markdownWikilinks'

function render(src: string): string {
  const md = new MarkdownIt({ html: false }).use(wikilinksPlugin)
  return md.renderInline(src)
}

describe('wikilinksPlugin', () => {
  it('renders [[Target]] as a span with markoto-wikilink class and target text', () => {
    expect(render('See [[Project Alpha]] now.')).toBe('See <span class="markoto-wikilink">Project Alpha</span> now.')
  })

  it('renders [[Target|Label]] using the display label', () => {
    expect(render('See [[BE Semiconductor Industries|BESI]].')).toBe('See <span class="markoto-wikilink">BESI</span>.')
  })

  it('escapes HTML inside wikilinks', () => {
    expect(render('[[<script>alert(1)</script>]]')).toBe('<span class="markoto-wikilink">&lt;script&gt;alert(1)&lt;/script&gt;</span>')
  })

  it('leaves reserved directives untouched for their own plugins', () => {
    expect(render('[[toc]]')).toBe('[[toc]]')
    expect(render('[[bibliography]]')).toBe('[[bibliography]]')
    expect(render('[[lof]]')).toBe('[[lof]]')
    expect(render('[[lot]]')).toBe('[[lot]]')
  })

  it('does not touch inline code', () => {
    expect(render('`[[Not A Link]]`')).toBe('<code>[[Not A Link]]</code>')
  })
})

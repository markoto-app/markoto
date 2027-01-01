import { describe, expect, it } from 'vitest'
import { extractDocLinks, isReservedWikilinkDirective, normalizeLinkTarget, parseWikilinkInner } from '~~/shared/utils/graph/extractDocLinks'

describe('extractDocLinks', () => {
  it('extracts simple wikilinks and aliased wikilinks', () => {
    const md = 'See [[Project Alpha]] and [[BE Semiconductor Industries|BESI]] for details.'
    expect(extractDocLinks(md)).toEqual([
      { linkType: 'wikilink', target: 'Project Alpha', targetNorm: 'project alpha', displayText: null },
      { linkType: 'wikilink', target: 'BE Semiconductor Industries', targetNorm: 'be semiconductor industries', displayText: 'BESI' }
    ])
  })

  it('deduplicates links by normalized target', () => {
    const md = '[[Roadmap]] then [[  roadmap ]] and [[ROADMAP|Q4 Plan]].'
    expect(extractDocLinks(md)).toEqual([
      { linkType: 'wikilink', target: 'Roadmap', targetNorm: 'roadmap', displayText: null }
    ])
  })

  it('ignores reserved markoto directives', () => {
    const md = '[[toc]]\n\n[[bibliography]]\n\n[[lof]]\n\n[[LOT]]\n\nSee [[Real Note]].'
    expect(extractDocLinks(md)).toEqual([
      { linkType: 'wikilink', target: 'Real Note', targetNorm: 'real note', displayText: null }
    ])
    expect(isReservedWikilinkDirective('TOC')).toBe(true)
    expect(isReservedWikilinkDirective('bibliography')).toBe(true)
    expect(isReservedWikilinkDirective('Real Note')).toBe(false)
  })

  it('ignores links inside fenced code blocks, inline code, and HTML comments', () => {
    const md = [
      'Real: [[Visible Doc]]',
      'Inline: `[[Inline Code]]` and ``[[Double Tick]]``',
      'Comment: <!-- [[Commented Out]] -->',
      '```markdown',
      '[[Inside Backtick Fence]]',
      '[link](/d/abc12345)',
      '```',
      '~~~',
      '[[Inside Tilde Fence]]',
      '~~~',
      'Escaped: \\[[Escaped Link]]',
      'After: [[Also Visible]]'
    ].join('\n')

    expect(extractDocLinks(md).map(l => l.target)).toEqual([
      'Visible Doc',
      'Also Visible'
    ])
  })

  it('extracts internal markoto /d/<docId> markdown links', () => {
    const md = 'Read [the spec](/d/doc_12345678) and [another](/d/abCD9876?view=1#sec).'
    expect(extractDocLinks(md)).toEqual([
      { linkType: 'doc_url', target: 'doc_12345678', targetNorm: 'doc_12345678', displayText: null },
      { linkType: 'doc_url', target: 'abCD9876', targetNorm: 'abCD9876', displayText: null }
    ])
  })

  it('rejects empty, multiline, or nested-bracket wikilinks', () => {
    expect(parseWikilinkInner('')).toBeNull()
    expect(parseWikilinkInner('   ')).toBeNull()
    expect(parseWikilinkInner('a\nb')).toBeNull()
    expect(parseWikilinkInner('a[b]')).toBeNull()
    expect(parseWikilinkInner('|only label')).toBeNull()
    expect(normalizeLinkTarget('  Hello   World  ')).toBe('hello world')
  })
})

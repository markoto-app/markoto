// The pure parts of incremental pagination: reading the parsed source
// (app/utils/preview/paged/incrementalSource.ts), aligning two versions
// block by block (incrementalAlign.ts) and the page decisions
// (incrementalPlan.ts). The layout itself is covered with a stand-in
// chunker in incrementalPager.test.ts and, against real paged.js, by the
// render flows.
import { describe, expect, it } from 'vitest'
import { createSourceMarks } from '../../app/utils/preview/paged/incrementalSource'
import { createBlockAlignment, type BlockRun } from '../../app/utils/preview/paged/incrementalAlign'
import { createPagePlan, type PageMark } from '../../app/utils/preview/paged/incrementalPlan'

const marks = createSourceMarks()
const align = createBlockAlignment()
const plan = createPagePlan(align)

function root(html: string): Element {
  const host = document.createElement('div')
  host.innerHTML = `<div class="paged-doc">${html}</div>`
  const doc = host.firstElementChild
  if (!doc) throw new Error('no root')
  return doc
}

describe('createSourceMarks', () => {
  it('fingerprints each top-level node without the element ids', () => {
    const a = root('<p data-ref="1">One</p><h2 data-ref="2" data-following="x">Two</h2>')
    const b = root('<p data-ref="9">One</p><h2 data-ref="8" data-following="x">Two</h2>')
    expect(marks.blockFingerprints(a)).toEqual(marks.blockFingerprints(b))
    expect(marks.blockFingerprints(a)[1]).toBe('<h2 data-following="x">Two</h2>')
    expect(marks.blockFingerprints(root('<p>a</p>text'))).toEqual(['<p>a</p>', '##text:text'])
  })

  it('reads the root element without its children or id', () => {
    expect(marks.shallowMarkup(root('<p>x</p>'))).toBe('<div class="paged-doc"></div>')
  })

  it('tracks the counters entering every block, resets and increments in document order', () => {
    const doc = root([
      '<h2 data-counter-increment="h2" data-counter-h2-increment="1" data-counter-reset="h3" data-counter-h3-reset="0">A</h2>',
      '<div><h3 data-counter-increment="h3" data-counter-h3-increment="1">a</h3><h3 data-counter-increment="h3" data-counter-h3-increment="1">b</h3></div>',
      '<p>text</p>'
    ].join(''))
    expect(marks.counterStates(doc)).toEqual(['', 'h2=1,h3=0', 'h2=1,h3=2', 'h2=1,h3=2'])
  })

  it('copies element ids onto an identical copy and reports the ids it replaced', () => {
    const from = root('<p data-ref="a"><b data-ref="b">x</b></p>').firstElementChild
    const to = root('<p data-ref="n1"><b data-ref="n2">x</b></p>').firstElementChild
    const replaced = new Set<string>()
    if (!from || !to) throw new Error('no blocks')
    expect(marks.copyRefs(from, to, replaced)).toBe(true)
    expect(to.outerHTML).toBe('<p data-ref="a"><b data-ref="b">x</b></p>')
    expect([...replaced]).toEqual(['n1', 'n2'])
  })

  it('refuses to copy ids between different trees', () => {
    const from = root('<p data-ref="a"><b data-ref="b">x</b></p>').firstElementChild
    const to = root('<p data-ref="n1"><i data-ref="n2">x</i></p>').firstElementChild
    if (!from || !to) throw new Error('no blocks')
    expect(marks.copyRefs(from, to, new Set())).toBe(false)
    expect(to.getAttribute('data-ref')).toBe('n1')
  })

  it('collects the element ids of a subtree', () => {
    const out = new Set<string>()
    marks.refsIn(root('<p data-ref="a"><b data-ref="b">x</b></p>').firstElementChild, out)
    marks.refsIn(null, out)
    expect([...out]).toEqual(['a', 'b'])
  })

  it('locates nodes by path, block and break shape', () => {
    const doc = root('<p>zero</p><ul><li>one</li><li>two <b>bold</b></li></ul>')
    const bold = doc.querySelector('b')
    if (!bold) throw new Error('no b')
    const path = marks.pathOf(doc, bold)
    expect(path).toEqual([1, 1, 1])
    expect(marks.nodeAt(doc, [1, 1, 1])).toBe(bold)
    expect(marks.nodeAt(doc, [5])).toBeNull()
    expect(marks.pathOf(doc, document.createElement('p'))).toBeNull()
    expect(marks.blockIndexer(doc)(bold)).toBe(1)
    expect(marks.blockIndexer(doc)(doc)).toBe(-1)
    const text = bold.firstChild
    if (!text) throw new Error('no text')
    const shape = marks.shapeOf(doc, text, 2)
    expect(shape).toEqual({ block: 1, rel: [1, 1, 0], offset: 2 })
    expect(marks.shapeOf(doc, doc, 0)).toBeNull()
    expect(marks.nodeAtShape(doc, { block: 1, rel: [1, 1, 0], offset: 2 })).toBe(text)
    // Past the end of the text, or no such node.
    expect(marks.nodeAtShape(doc, { block: 1, rel: [1, 1, 0], offset: 99 })).toBeNull()
    expect(marks.nodeAtShape(doc, { block: 7, rel: [], offset: 0 })).toBeNull()
  })
})

describe('createBlockAlignment', () => {
  const runsOf = (a: string[], b: string[]) => align.alignBlocks(a, b).map(r => [r.prev, r.next, r.length])

  it('finds the unchanged runs around an insertion, a deletion and a change', () => {
    expect(runsOf(['a', 'b', 'c', 'd'], ['a', 'b', 'x', 'c', 'd'])).toEqual([[0, 0, 2], [2, 3, 2]])
    expect(runsOf(['a', 'b', 'c', 'd'], ['a', 'c', 'd'])).toEqual([[0, 0, 1], [2, 1, 2]])
    expect(runsOf(['a', 'b', 'c'], ['a', 'x', 'c'])).toEqual([[0, 0, 1], [2, 2, 1]])
    expect(runsOf(['a', 'b'], ['a', 'b'])).toEqual([[0, 0, 2]])
    expect(runsOf([], ['a'])).toEqual([])
  })

  it('aligns two separate changes (a table of contents and a section far below)', () => {
    const prev = ['toc1', 'p1', 'p2', 'p3', 'h', 'p4', 'p5']
    const next = ['toc2', 'p1', 'p2', 'p3', 'h', 'new', 'p4', 'p5']
    expect(runsOf(prev, next)).toEqual([[1, 1, 4], [5, 6, 2]])
  })

  it('anchors on blocks that occur once and aligns the gaps between them', () => {
    const prev = ['x', 'a', 'dup', 'b', 'dup', 'c', 'y']
    const next = ['z', 'a', 'dup', 'b', 'q', 'dup', 'c', 'w']
    expect(runsOf(prev, next)).toEqual([[1, 1, 3], [4, 5, 2]])
  })

  it('keeps an unchanged block only from where the counters entering it agree', () => {
    const runs = align.alignBlocks(['a', 'b', 'c', 'd'], ['x', 'b', 'c', 'd'])
    align.markStable(runs, ['', 'h=1', 'h=1', 'h=1', 'h=1'], ['', 'h=2', 'h=2', 'h=1', 'h=1'])
    expect(runs).toEqual([{ prev: 1, next: 1, length: 3, stable: 3 }])
    expect(align.stableRunAt(runs, 2)).toBeNull()
    expect(align.stableRunAt(runs, 3)).toBe(runs[0])
    expect(align.stableRunAt(runs, 9)).toBeNull()
    expect(align.droppedBlocks(runs, 4)).toEqual([0, 1, 2])
  })

  it('tells the first changed block and whether anything changed', () => {
    const same = align.markStable(align.alignBlocks(['a', 'b'], ['a', 'b']), ['', '', ''], ['', '', ''])
    expect(align.unchanged(same, 2, 2)).toBe(true)
    const edited = align.markStable(align.alignBlocks(['a', 'b', 'c'], ['a', 'x', 'c']), ['', '', '', ''], ['', '', '', ''])
    expect(align.unchanged(edited, 3, 3)).toBe(false)
    expect(align.firstChange(edited)).toBe(1)
    expect(align.firstChange(align.alignBlocks(['a', 'b'], ['x', 'b']))).toBe(0)
    expect(align.firstChange([])).toBe(0)
  })
})

describe('createPagePlan', () => {
  const page = (maxBlock: number, end: number | null, blank = false): PageMark => ({ blank, maxBlock, end: end === null ? null : { block: end, rel: [], offset: 0 } })

  it('starts at the first page that rendered the block before the change', () => {
    const pages = [page(3, 3), page(6, 6), page(9, 9), page(12, null)]
    expect(plan.firstPageToRelayout(pages, 2)).toBe(0)
    expect(plan.firstPageToRelayout(pages, 6)).toBe(1)
    expect(plan.firstPageToRelayout(pages, 7)).toBe(1)
    expect(plan.firstPageToRelayout(pages, 8)).toBe(2)
    // The last page always counts as reached.
    expect(plan.firstPageToRelayout(pages, 50)).toBe(3)
  })

  it('counts what a page rendered past its break, and lays blank pages out again with the page after them', () => {
    // Page 0 ends at block 3 but rendered up to block 7 before it found the overflow.
    expect(plan.firstPageToRelayout([page(7, 3), page(9, 9), page(12, null)], 8)).toBe(0)
    expect(plan.firstPageToRelayout([page(3, 3), page(-1, null, true), page(9, 9), page(12, null)], 9)).toBe(1)
  })

  it('converges where a new page ends at the same place as the old one, in a stable run', () => {
    const runs: BlockRun[] = [{ prev: 0, next: 0, length: 4, stable: 0 }, { prev: 5, next: 6, length: 10, stable: 7 }]
    const at = (block: number, rel: number[] = [], offset = 0) => ({ block, rel, offset })
    expect(plan.convergesWith(at(9), at(8), runs)).toBe(runs[1])
    expect(plan.convergesWith(at(9, [0], 4), at(8, [0], 4), runs)).toBe(runs[1])
    // Different place in the block, the unstable head of a run, a changed block, no break.
    expect(plan.convergesWith(at(9, [0], 4), at(8, [0], 5), runs)).toBeNull()
    expect(plan.convergesWith(at(9, [1]), at(8, [0]), runs)).toBeNull()
    expect(plan.convergesWith(at(6), at(5), runs)).toBeNull()
    expect(plan.convergesWith(at(4), at(4), runs)).toBeNull()
    expect(plan.convergesWith(null, at(8), runs)).toBeNull()
    expect(plan.convergesWith(at(9), null, runs)).toBeNull()
    expect(plan.shifted(at(8, [2], 1), runs[1] as BlockRun)).toEqual(at(9, [2], 1))
  })

  it('keeps old pages up to the next change, or to the end', () => {
    const pages = [page(3, 3), page(6, 6), page(9, 9), page(12, null)]
    expect(plan.reusableUntil(pages, { prev: 0, next: 0, length: 6, stable: 0 }, { prev: 13, next: 13 })).toBe(1)
    expect(plan.reusableUntil(pages, { prev: 5, next: 5, length: 8, stable: 5 }, { prev: 13, next: 13 })).toBe(4)
    // Blocks added after the old end: the old last page is laid out again.
    expect(plan.reusableUntil(pages, { prev: 5, next: 5, length: 8, stable: 5 }, { prev: 13, next: 14 })).toBe(3)
  })
})

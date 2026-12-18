// The paged.js patches in app/utils/preview/paged/pagedFixes.ts, against a
// fake handler and chunker (happy-dom does no layout, so paged.js itself
// can't run here; the real pagination is covered by the render flows).
import { describe, expect, it, vi } from 'vitest'
import { createQueueScheduler, patchTargetCounters } from '../../app/utils/preview/paged/pagedFixes'

/** Stand-in for paged.js's TargetCounters prototype (found by its `target-counter` onContent). */
function fakeTargetCounters() {
  const original = vi.fn()
  const style = document.createElement('style')
  document.head.append(style)
  class TargetCounters {
    counterTargets: Record<string, unknown> = {}
    styleSheet = style.sheet
    onContent(): string {
      return 'target-counter'
    }

    afterPageLayout(...args: unknown[]): void {
      original(...args)
    }
  }
  patchTargetCounters(method => (method === 'afterPageLayout' ? [TargetCounters.prototype] : []))
  return { handler: new TargetCounters(), original }
}

/** Three pages; the TOC entry on page 1 points at a heading on page 3. */
function pages(entry: string, firstPageReset = 'page 0'): HTMLElement {
  const area = document.createElement('div')
  area.innerHTML = `
    <div class="pagedjs_page" style="counter-reset: ${firstPageReset}; counter-increment: page 1">${entry}</div>
    <div class="pagedjs_page" style="counter-increment: page 1"><h2 id="intro">Intro</h2></div>
    <div class="pagedjs_page" style="counter-increment: page 1"><h2 id="results">Results</h2></div>`
  document.body.replaceChildren(area)
  return area
}

/** The rules the patch inserted into the handler's stylesheet. */
function rules(handler: { styleSheet: CSSStyleSheet | null }): string[] {
  return Array.from(handler.styleSheet?.cssRules ?? []).map(r => r.cssText)
}

const tocTarget = { func: 'attr', args: ['href'], counter: 'page', selector: '.toc a::after', variable: 'target-counter-t1' }

describe('patchTargetCounters', () => {
  it('puts the target page number on the entry as its counter, without paged.js', () => {
    const { handler, original } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#results">Results</a></nav>')

    handler.afterPageLayout(null, null, null, { pagesArea: area })

    const link = area.querySelector('.toc a') as HTMLElement
    expect(link.getAttribute('data-target-counter-t1')).toBe('3')
    expect(rules(handler)).toEqual(['[data-target-counter-t1="3"]::after { counter-reset: target-counter-t1 3; }'])
    expect(original).not.toHaveBeenCalled()
  })

  it('counts from a page counter-reset like paged.js', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#results">Results</a></nav>', 'page 10')

    handler.afterPageLayout(null, null, null, { pagesArea: area })

    expect(area.querySelector('.toc a')?.getAttribute('data-target-counter-t1')).toBe('13')
  })

  it('never touches the entry itself, so a sibling it cannot resolve keeps its own counter', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#intro" style="counter-reset: item 4">Intro</a><a href="#missing">Gone</a></nav>')

    handler.afterPageLayout(null, null, null, { pagesArea: area })

    const [resolved, missing] = Array.from(area.querySelectorAll('.toc a')) as HTMLElement[]
    expect(resolved?.style.counterReset).toBe('item 4')
    expect(resolved?.getAttribute('data-target-counter-t1')).toBe('2')
    expect(missing?.hasAttribute('data-target-counter-t1')).toBe(false)
  })

  it('inserts one rule per page number, not per entry', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#intro">A</a><a href="#intro">B</a><a href="#results">C</a></nav>')

    handler.afterPageLayout(null, null, null, { pagesArea: area })

    expect(rules(handler)).toHaveLength(2)
  })

  it('leaves targets it does not handle to paged.js, and skips entries already resolved', () => {
    const { handler, original } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="https://example.org/#x">Out</a><a href="#intro">Intro</a></nav>')
    const args = [null, null, null, { pagesArea: area }]

    handler.afterPageLayout(...args)
    expect(original).toHaveBeenCalledWith(...args)
    expect(area.querySelectorAll('.toc a')[1]?.getAttribute('data-target-counter-t1')).toBe('2')

    const other = { ...tocTarget, counter: 'figure', selector: '.fig::after', variable: 'target-counter-t2' }
    handler.counterTargets = { [other.selector]: other }
    original.mockClear()
    handler.afterPageLayout(...args)
    expect(original).toHaveBeenCalledTimes(1)
  })

  it('refresh moves an entry to its new page number and adds that page\'s rule (incremental passes)', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#results">Results</a></nav>')
    const chunker: Record<string, unknown> = { pagesArea: area }
    handler.afterPageLayout(null, null, null, chunker)
    const results = area.querySelector('.toc a')
    expect(results?.getAttribute('data-target-counter-t1')).toBe('3')

    // Results moves to a new page 4.
    const page4 = document.createElement('div')
    page4.className = 'pagedjs_page'
    page4.style.counterIncrement = 'page 1'
    const moved = area.querySelector('#results')
    if (moved) page4.appendChild(moved)
    area.appendChild(page4)
    expect((chunker.markotoRefreshTargets as () => boolean)()).toBe(true)
    expect(results?.getAttribute('data-target-counter-t1')).toBe('4')
    expect(rules(handler)).toContain('[data-target-counter-t1="4"]::after { counter-reset: target-counter-t1 4; }')
  })

  it('refresh leaves an entry whose target is gone unresolved', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#intro">Intro</a></nav>')
    const chunker: Record<string, unknown> = { pagesArea: area }
    handler.afterPageLayout(null, null, null, chunker)
    const intro = area.querySelector('.toc a')
    expect(intro?.getAttribute('data-target-counter-t1')).toBe('2')
    area.querySelector('#intro')?.remove()
    expect((chunker.markotoRefreshTargets as () => boolean)()).toBe(true)
    expect(intro?.hasAttribute('data-target-counter-t1')).toBe(false)
  })

  it('gives an unresolved entry after a resolved sibling no number', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#results">Results</a><a href="#later">Later</a></nav>')
    const chunker: Record<string, unknown> = { pagesArea: area }
    handler.afterPageLayout(null, null, null, chunker)
    expect((chunker.markotoRefreshTargets as () => boolean)()).toBe(true)
    const [results, later] = Array.from(area.querySelectorAll('.toc a'))
    expect(results?.getAttribute('data-target-counter-t1')).toBe('3')
    expect(later?.hasAttribute('data-target-counter-t1')).toBe(false)
    // The page number lives on the resolved entry's pseudo-element only, never on the element (where siblings would inherit it).
    expect(rules(handler).every(r => r.startsWith('[data-target-counter-t1="') && r.includes('::after'))).toBe(true)
    expect((later as HTMLElement | undefined)?.style.counterReset ?? '').toBe('')
  })

  it('marks the chunker when paged.js had to resolve entries itself', () => {
    const { handler } = fakeTargetCounters()
    const area = pages('<nav class="toc"><a href="#intro">Intro</a></nav>')
    const chunker: Record<string, unknown> = { pagesArea: area }
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    handler.afterPageLayout(null, null, null, chunker)
    expect(chunker.markotoTargetsLeftover).toBeUndefined()
    handler.counterTargets = { [tocTarget.selector]: { ...tocTarget, counter: 'figure' } }
    handler.afterPageLayout(null, null, null, chunker)
    expect(chunker.markotoTargetsLeftover).toBe(true)
    expect((chunker.markotoRefreshTargets as () => boolean)()).toBe(false)
  })

  it('resolves ids with letters beyond ASCII itself (German, French headings)', () => {
    const { handler, original } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#übersicht">Übersicht</a><a href="#résumé">Résumé</a></nav>')
    area.querySelectorAll('.pagedjs_page')[1]?.insertAdjacentHTML('beforeend', '<h2 id="übersicht">Übersicht</h2>')
    area.querySelectorAll('.pagedjs_page')[2]?.insertAdjacentHTML('beforeend', '<h2 id="résumé">Résumé</h2>')
    const chunker: Record<string, unknown> = { pagesArea: area }
    handler.afterPageLayout(null, null, null, chunker)
    const [a, b] = Array.from(area.querySelectorAll('.toc a'))
    expect(a?.getAttribute('data-target-counter-t1')).toBe('2')
    expect(b?.getAttribute('data-target-counter-t1')).toBe('3')
    expect(original).not.toHaveBeenCalled()
    expect(chunker.markotoTargetsLeftover).toBeUndefined()
  })

  it('patches nothing on a handler without target-counter', () => {
    const afterPageLayout = vi.fn()
    const proto = { onContent: () => 'other', afterPageLayout }
    patchTargetCounters(() => [proto])
    expect(proto.afterPageLayout).toBe(afterPageLayout)
  })
})

describe('createQueueScheduler', () => {
  it('replaces the queue tick and runs the tasks in order, without animation frames', async () => {
    const queue = { tick: (cb: () => void) => requestAnimationFrame(cb) }
    createQueueScheduler()({ q: queue })
    const ran: number[] = []
    await new Promise<void>((resolve) => {
      queue.tick(() => ran.push(1))
      queue.tick(() => {
        ran.push(2)
        resolve()
      })
    })
    expect(ran).toEqual([1, 2])
  })

  it('ignores a chunker without a queue', () => {
    expect(() => createQueueScheduler()({})).not.toThrow()
    expect(() => createQueueScheduler()(null)).not.toThrow()
  })
})

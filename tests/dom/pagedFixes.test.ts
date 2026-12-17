// The paged.js patches in app/utils/preview/paged/pagedFixes.ts, against a
// fake handler and chunker (happy-dom does no layout, so paged.js itself
// can't run here; the real pagination is covered by the render flows).
import { describe, expect, it, vi } from 'vitest'
import { createQueueScheduler, patchTargetCounters } from '../../app/utils/preview/paged/pagedFixes'

/** Stand-in for paged.js's TargetCounters prototype (found by its `target-counter` onContent). */
function fakeTargetCounters() {
  const original = vi.fn()
  class TargetCounters {
    counterTargets: Record<string, unknown> = {}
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

const tocTarget = { func: 'attr', args: ['href'], counter: 'page', selector: '.toc a::after', variable: 'target-counter-t1' }

describe('patchTargetCounters', () => {
  it('puts the target page number on the entry as its counter, without paged.js', () => {
    const { handler, original } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#results">Results</a></nav>')

    handler.afterPageLayout(null, null, null, { pagesArea: area })

    const link = area.querySelector('.toc a') as HTMLElement
    expect(link.style.counterReset).toContain('target-counter-t1 3')
    expect(link.hasAttribute('data-target-counter-t1')).toBe(true)
    expect(original).not.toHaveBeenCalled()
  })

  it('counts from a page counter-reset like paged.js', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#results">Results</a></nav>', 'page 10')

    handler.afterPageLayout(null, null, null, { pagesArea: area })

    expect((area.querySelector('.toc a') as HTMLElement).style.counterReset).toContain('target-counter-t1 13')
  })

  it('keeps a counter-reset the entry already has', () => {
    const { handler } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="#intro" style="counter-reset: item 4">Intro</a></nav>')

    handler.afterPageLayout(null, null, null, { pagesArea: area })

    const reset = (area.querySelector('.toc a') as HTMLElement).style.counterReset
    expect(reset).toContain('item 4')
    expect(reset).toContain('target-counter-t1 2')
  })

  it('leaves targets it does not handle to paged.js, and skips entries already resolved', () => {
    const { handler, original } = fakeTargetCounters()
    handler.counterTargets = { [tocTarget.selector]: tocTarget }
    const area = pages('<nav class="toc"><a href="https://example.org/#x">Out</a><a href="#intro">Intro</a></nav>')
    const args = [null, null, null, { pagesArea: area }]

    handler.afterPageLayout(...args)
    expect(original).toHaveBeenCalledWith(...args)
    expect((area.querySelectorAll('.toc a')[1] as HTMLElement).style.counterReset).toContain('target-counter-t1 2')

    const other = { ...tocTarget, counter: 'figure', selector: '.fig::after', variable: 'target-counter-t2' }
    handler.counterTargets = { [other.selector]: other }
    original.mockClear()
    handler.afterPageLayout(...args)
    expect(original).toHaveBeenCalledTimes(1)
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

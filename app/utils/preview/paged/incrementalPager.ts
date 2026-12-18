import type { BlockAlignment } from './incrementalAlign'
import type { CounterRules } from './incrementalCounters'
import type { Relayout, RelayoutJob } from './incrementalLayout'
import type { PagePlan } from './incrementalPlan'
import type { ChunkerLike, PageRecord, PassRecorder } from './incrementalRecorder'
import type { SourceMarks } from './incrementalSource'
import type { PagedState } from './incrementalState'
import type { KeptSource, Prepared, SourceUpdate } from './incrementalUpdate'

/**
 * Incremental pagination, part 9: the pager the preview iframe drives.
 * SELF-CONTAINED like every part in this folder (see `blockQueries.ts`);
 * the runner (`../incrementalPagination.ts`) passes it the other parts.
 *
 * A full pass (paged.js's Previewer) stays alive after it finished: its
 * chunker, its handlers and their stylesheet, the parsed source, and per
 * page where it ends in the source, what it rendered and the state it
 * started with. On an edit `update` parses the new HTML with the same
 * handlers, aligns its top-level blocks with the old ones, keeps the pages
 * before the first one the edit can reach and lays out from there
 * (`incrementalLayout.ts`), taking old pages back wherever the new layout
 * lines up with the old one. Then the cross-references (TOC page numbers)
 * are resolved again over all pages.
 *
 * Kept pages and the source must agree on paged.js's element ids
 * (`data-ref`: splits, repeated table headers and the per-element counter
 * rules use them), so the stable unchanged blocks of the new source take
 * over the old ids.
 *
 * Whatever can't be carried over exactly makes `update` answer `fallback`
 * before it changes anything, and the caller runs a full pass: other
 * inputs (theme, fonts, width), features paged.js keeps per-pass state for
 * (`incrementalState.ts`), a changed document root, a stylesheet grown by
 * many passes, a break that can't be found in the new source.
 *
 * DISPLAY. The pages paged.js lays out stay in the off-screen container,
 * so every pass lays out under the same conditions; what the user sees is
 * a copy, and `syncMirror` replaces only the pages of the copy that
 * changed. The laid-out pages never carry the page count
 * (`--pagedjs-page-count`, which paged.js sets only when a pass ends):
 * every pass lays out without it, as a full pass does; the copy shows it.
 */

interface PreviewerLike { chunker: ChunkerLike, polisher?: { styleSheet?: CSSStyleSheet } }

export interface IncrementalParts {
  marks: SourceMarks
  align: BlockAlignment
  plan: PagePlan
  state: PagedState
  counters: CounterRules
  recorder: PassRecorder
  relayout: Relayout
  source: SourceUpdate
}

export interface IncrementalResult {
  status: 'done' | 'unchanged' | 'fallback' | 'canceled'
  /** Why a full pass is needed (`fallback`). */
  reason?: string
  total: number
  /** Indexes of the pages laid out again (`done`). */
  laid?: number[]
  /** Indexes of other pages that changed (split marks, TOC page numbers). */
  dirty?: number[]
  /** Old pages taken over. */
  reused?: number
}

interface Kept extends KeptSource {
  key: string
  sheet: CSSStyleSheet | null
  baseRules: number
}

export function createIncrementalPager(parts: IncrementalParts) {
  const { marks, align, plan, state, counters, recorder, relayout, source: sourceUpdate } = parts
  let kept: Kept | null = null
  const fallback = (reason: string): IncrementalResult => ({ status: 'fallback', reason, total: 0 })

  /** After a full pass: keep it for the next update. Returns why not, or null. */
  function adopt(previewer: PreviewerLike, key: string): string | null {
    kept = null
    const chunker = previewer.chunker
    const records = recorder.recordsOf(chunker)
    const root = recorder.docRoot(chunker.source)
    if (!records || !root) return 'not tracked'
    if (records.length !== chunker.pages.length) return 'records'
    const reason = state.unsupported(chunker, chunker.source)
    if (reason) return reason
    recorder.quiet(chunker.pages)
    const sheet = previewer.polisher?.styleSheet ?? null
    kept = { chunker, key, root, fingerprints: marks.blockFingerprints(root), counterStates: marks.counterStates(root), sheet, baseRules: sheet?.cssRules.length ?? 0 }
    return null
  }

  function refreshTargets(chunker: ChunkerLike): boolean {
    const refresh: unknown = Reflect.get(chunker, 'markotoRefreshTargets')
    return typeof refresh !== 'function' || refresh() !== false
  }

  /** Puts the kept pass back as it was (a canceled or failed update). */
  function undo(k: Kept, job: RelayoutJob, records: PageRecord[], source: DocumentFragment, next: Prepared): void {
    const { chunker } = k
    const old = new Set(job.tail)
    for (const page of chunker.pages.splice(job.k)) {
      if (!old.has(page)) page.destroy()
    }
    for (const page of job.tail) chunker.pagesArea.appendChild(page.element)
    chunker.pages.push(...job.tail)
    chunker.total = chunker.pages.length
    chunker.source = source
    recorder.setRecords(chunker, records)
    discard(k, next)
    if (!refreshTargets(chunker)) kept = null
  }

  /** The new version is not used: drop the counter rules of its own element ids. */
  function discard(k: Kept, next: Prepared): void {
    const unused = new Set(next.replaced)
    const live = new Set<string>()
    marks.refsIn(next.root, unused)
    marks.refsIn(k.root, live)
    for (const ref of live) unused.delete(ref)
    counters.prune(k.sheet, unused)
  }

  /** Pages (by index) whose attributes changed during the pass, other than the ones laid out. */
  function dirtyPages(chunker: ChunkerLike, touched: Set<Element>, laid: number[]): number[] {
    const fresh = new Set(laid)
    return chunker.pages.flatMap((page, i) => (touched.has(page.element) && !fresh.has(i) ? [i] : []))
  }

  /** Watches the laid-out pages for attribute changes (split marks, TOC numbers on kept pages). */
  function watchPages(area: Element): { stop: () => Set<Element> } {
    const touched = new Set<Element>()
    const collect = (list: MutationRecord[]) => {
      for (const m of list) {
        const page = m.target instanceof Element ? m.target.closest('.pagedjs_page') : null
        if (page) touched.add(page)
      }
    }
    const observer = new MutationObserver(collect)
    observer.observe(area, { attributes: true, subtree: true })
    return {
      stop: () => {
        collect(observer.takeRecords())
        observer.disconnect()
        return touched
      }
    }
  }

  /** The job for laying out `next` over the kept pass; a string says why there is none. */
  function jobFor(k: Kept, records: PageRecord[], next: Prepared, shouldStop: () => boolean): Omit<RelayoutJob, 'tail'> | string {
    const first = plan.firstPageToRelayout(records, align.firstChange(next.runs))
    const startShape = first > 0 ? records[first - 1]?.end : null
    // Before the first change the new source has the same blocks in the same places.
    const start = startShape ? recorder.tokenAt(next.root, startShape) : null
    if ((first > 0 && !start) || !records[first]) return 'start'
    return { chunker: k.chunker, parsed: next.parsed, root: next.root, runs: next.runs, oldRecords: records, lengths: { prev: k.fingerprints.length, next: next.fingerprints.length }, k: first, start, shouldStop }
  }

  /** Takes the pages from `first` on out (they come back where the layout lines up) and resumes paged.js's state there. */
  function setAside(k: Kept, records: PageRecord[], next: Prepared, first: number) {
    const { chunker } = k
    const tail = chunker.pages.splice(first)
    for (const page of tail) page.element.remove()
    chunker.total = first
    state.restoreCarry(chunker, records[first]?.before ?? state.carry(chunker))
    chunker.source = next.parsed
    recorder.setRecords(chunker, records.slice(0, first))
    return tail
  }

  /** After a pass: old pages not taken back go, cross-references are resolved again, unused counter rules go. False when the cross-references can't be resolved. */
  function finish(k: Kept, job: RelayoutJob, next: Prepared): boolean {
    const { chunker } = k
    for (const page of job.tail) {
      if (!chunker.pages.includes(page)) page.destroy()
    }
    // The shown pages still use the old ids' rules: when the new pages can't be shown (a full pass follows), keep them.
    if (!refreshTargets(chunker)) return false
    // Ids that left: the new parse's ids the unchanged blocks took over, the old ids of changed blocks.
    const dead = new Set(next.replaced)
    for (const b of align.droppedBlocks(next.runs, k.fingerprints.length)) marks.refsIn(k.root.childNodes[b], dead)
    counters.prune(k.sheet, dead)
    Object.assign(k, { root: next.root, fingerprints: next.fingerprints, counterStates: next.counterStates })
    return true
  }

  /** Checks, parses and plans an update; a result instead when there is nothing to lay out. */
  async function begin(html: string, key: string, shouldStop: () => boolean): Promise<IncrementalResult | { k: Kept, records: PageRecord[], next: Prepared, planned: Omit<RelayoutJob, 'tail'> }> {
    const k = kept
    if (!k || k.key !== key) return fallback(k ? 'inputs' : 'no previous pass')
    const records = recorder.recordsOf(k.chunker)
    if (!records) return fallback('not tracked')
    // Every parse adds paged.js rules (duplicates of its selector rules); a full pass starts a fresh sheet.
    if (k.sheet && k.sheet.cssRules.length > k.baseRules * 4 + 4000) return fallback('stylesheet')
    const next = await sourceUpdate.prepare(k, html)
    if (typeof next === 'string') return fallback(next)
    const planned = align.unchanged(next.runs, k.fingerprints.length, next.fingerprints.length) ? 'unchanged' : jobFor(k, records, next, shouldStop)
    if (typeof planned !== 'string') return { k, records, next, planned }
    discard(k, next)
    return planned === 'unchanged' ? { status: 'unchanged', total: k.chunker.pages.length } : fallback(planned)
  }

  /**
   * Re-paginates `html` from the first page it changes. `key` names
   * everything else the layout depends on (theme CSS, fonts, width); a
   * different key needs a full pass. `shouldStop` is asked between pages;
   * when it says yes the pass is undone and answers `canceled`.
   */
  async function update(html: string, key: string, shouldStop: () => boolean): Promise<IncrementalResult> {
    const begun = await begin(html, key, shouldStop)
    if ('status' in begun) return begun
    const { k, records, next, planned } = begun
    const { chunker } = k
    const source = chunker.source
    const job: RelayoutJob = { ...planned, tail: setAside(k, records, next, planned.k) }
    const watch = watchPages(chunker.pagesArea)
    const result = await relayout.relayout(job).catch(() => null)
    if (!result || result.status === 'canceled') {
      watch.stop()
      undo(k, job, records, source, next)
      if (!result) kept = null
      return result ? { status: 'canceled', total: chunker.pages.length } : fallback('layout')
    }
    const refreshed = finish(k, job, next)
    const touched = watch.stop()
    recorder.quiet(result.laid.map(i => chunker.pages[i] ?? {}))
    if (!refreshed) {
      // TOC numbers can't be resolved on these pages: a full pass shows the document instead.
      kept = null
      return fallback('cross-references')
    }
    return { status: 'done', total: chunker.pages.length, laid: result.laid, dirty: dirtyPages(chunker, touched, result.laid), reused: result.reused }
  }

  /**
   * Brings the shown copy in line with the laid-out pages after `update`:
   * new and changed pages are copied again (through `prepareCopy`), pages
   * past the end are dropped, every other page stays as it is.
   */
  function syncMirror(mirror: HTMLElement, result: IncrementalResult, prepareCopy: (copy: Node) => Node): void {
    if (result.status !== 'done' || !kept) return
    const real = kept.chunker.pages.map(p => p.element)
    const shown = Array.from(mirror.children).filter(el => el.classList.contains('pagedjs_page'))
    const fresh = new Set([...(result.laid ?? []), ...(result.dirty ?? [])])
    real.forEach((page, j) => {
      const old = shown[j]
      if (old && !fresh.has(j)) return
      const copy = prepareCopy(page.cloneNode(true))
      if (old) old.replaceWith(copy)
      else mirror.appendChild(copy)
    })
    for (const extra of shown.slice(real.length)) extra.remove()
    mirror.style.setProperty('--pagedjs-page-count', String(real.length))
  }

  return { track: recorder.track, adopt, update, syncMirror }
}

import type { BlockRun } from './incrementalAlign'
import type { PagePlan } from './incrementalPlan'
import type { ChunkerLike, PageLike, PageRecord, PassRecorder, TokenLike } from './incrementalRecorder'
import type { SourceMarks } from './incrementalSource'
import type { PagedState } from './incrementalState'

/** One incremental layout: the kept pass, the new source and the pages set aside. */
export interface RelayoutJob {
  chunker: ChunkerLike
  parsed: DocumentFragment
  root: Element
  runs: BlockRun[]
  /** The previous pass's page records, and the number of top-level blocks of both versions. */
  oldRecords: PageRecord[]
  lengths: { prev: number, next: number }
  /** First page laid out again, where it starts (none for page 1), and the old pages from it on. */
  k: number
  start: TokenLike | null
  tail: PageLike[]
  shouldStop: () => boolean
}

export interface RelayoutResult { status: 'done' | 'canceled', laid: number[], reused: number }

/**
 * Incremental pagination, part 7: the layout loop. paged.js's own chunker
 * lays out page after page from the first changed one; after every page
 * that ends where the old page with the same index ended, in a stable
 * unchanged run with the same carried state, the old pages up to the next
 * change go back in and the layout resumes after them (or stops). Between
 * pages it yields, so a newer render can stop it. SELF-CONTAINED like
 * every part in this folder (see `blockQueries.ts`).
 */
export function createRelayout(marks: SourceMarks, plan: PagePlan, state: PagedState, recorder: PassRecorder) {
  const channel = new MessageChannel()
  const waiting: Array<() => void> = []
  channel.port1.onmessage = () => {
    waiting.shift()?.()
  }
  /** Lets queued messages (a newer render) in between two pages. */
  function tick(): Promise<void> {
    return new Promise((resolve) => {
      waiting.push(resolve)
      channel.port2.postMessage(0)
    })
  }

  /** paged.js's Splits handler for one page pair: the previous page learns which of its elements continue. */
  function linkSplits(prevPage: Element, page: Element): void {
    let from: HTMLElement | null = null
    for (const split of Array.from(page.querySelectorAll<HTMLElement>('[data-split-from]'))) {
      const ref = split.dataset.ref ?? ''
      const found = Array.from(prevPage.querySelectorAll<HTMLElement>('[data-ref]')).find(el => el.dataset.ref === ref && !el.hasAttribute('data-split-to'))
      if (!found) continue
      from = found
      from.dataset.splitTo = ref
      if (!from.dataset.splitFrom) from.dataset.splitOriginal = 'true'
    }
    if (!from) return
    const styles = getComputedStyle(from)
    from.dataset.lastSplitElement = 'true'
    from.dataset.alignLastSplitElement = styles.textAlign === 'justify' && styles.textAlignLast === 'auto' ? 'justify' : styles.textAlignLast
  }

  /** Old records `from` .. `to - 1` in the new numbering of `run`; null when one doesn't map. */
  function movedRecords(job: RelayoutJob, from: number, to: number, run: BlockRun): PageRecord[] | null {
    const out: PageRecord[] = []
    for (const r of job.oldRecords.slice(from, to)) {
      const end = r.end ? plan.shifted(r.end, run) : null
      if (end && !recorder.tokenAt(job.root, end)) return null
      out.push({ ...r, maxBlock: r.maxBlock + run.next - run.prev, end })
    }
    return out
  }

  /** The run page `i` converged in (its break token `token`); null when it didn't. */
  function convergedRun(job: RelayoutJob, i: number, token: TokenLike & { node: Node }): BlockRun | null {
    const prev = job.oldRecords[i]
    const nextOld = job.oldRecords[i + 1]
    if (!prev || !nextOld || prev.blank) return null
    const run = plan.convergesWith(marks.shapeOf(job.root, token.node, token.offset), prev.end, job.runs)
    return run && state.sameCarry(state.carry(job.chunker), nextOld.before) ? run : null
  }

  /**
   * Page `i` converged in `run`: the old pages up to the next change go
   * back in after it. Returns where the layout resumes, 'end' when no
   * change follows, null when no old page can stay (the layout goes on).
   */
  function reuseAfter(job: RelayoutJob, i: number, run: BlockRun): TokenLike | 'end' | null {
    const resume = plan.reusableUntil(job.oldRecords, run, job.lengths)
    const moved = resume > i + 1 ? movedRecords(job, i + 1, resume, run) : null
    if (!moved) return null
    const { chunker } = job
    const pages = job.tail.slice(i + 1 - job.k, resume - job.k)
    const before = chunker.pages[chunker.pages.length - 1]
    for (const page of pages) chunker.pagesArea.appendChild(page.element)
    chunker.pages.push(...pages)
    chunker.total = chunker.pages.length
    recorder.setRecords(chunker, [...(recorder.recordsOf(chunker) ?? []), ...moved])
    const first = pages[0]
    if (before && first) linkSplits(before.element, first.element)
    if (resume >= job.oldRecords.length) return 'end'
    const resumeAt = job.oldRecords[resume - 1]?.end
    const resumeState = job.oldRecords[resume]?.before
    const token = resumeAt ? recorder.tokenAt(job.root, plan.shifted(resumeAt, run)) : null
    if (!token || !resumeState) throw new Error('resume')
    state.restoreCarry(chunker, resumeState)
    return token
  }

  /** Lays out the job's pages; throws when paged.js fails (the caller undoes the pass). */
  async function relayout(job: RelayoutJob): Promise<RelayoutResult> {
    const { chunker } = job
    const laid: number[] = []
    let freshFrom = job.k
    let layout = chunker.layout(job.parsed, job.start ?? undefined)
    for (;;) {
      if (job.shouldStop()) return { status: 'canceled', laid, reused: 0 }
      const step = await layout.next()
      if (step.done || step.value instanceof Error) throw new Error('layout stopped')
      for (let j = freshFrom; j < chunker.pages.length; j++) laid.push(j)
      freshFrom = chunker.pages.length
      const token = step.value
      if (!token?.node) break
      const run = convergedRun(job, chunker.pages.length - 1, { ...token, node: token.node })
      const resume = run ? reuseAfter(job, chunker.pages.length - 1, run) : null
      if (resume === 'end') break
      if (resume) {
        freshFrom = chunker.pages.length
        layout = chunker.layout(job.parsed, resume)
      }
      await tick()
    }
    return { status: 'done', laid, reused: chunker.pages.length - job.k - laid.length }
  }

  return { relayout }
}

export type Relayout = ReturnType<typeof createRelayout>

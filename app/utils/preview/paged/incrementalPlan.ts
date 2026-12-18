import type { BlockAlignment, BlockRun } from './incrementalAlign'
import type { BreakShape } from './incrementalSource'

/**
 * Incremental pagination, part 3: the page decisions. From which page the
 * layout has to be redone, and whether a newly laid-out page ends exactly
 * where the old page with the same index ended, so old pages after it can
 * stay. SELF-CONTAINED like every part in this folder (see
 * `blockQueries.ts`); gets the block alignment as its argument.
 */

/** What the planner needs to know about one laid-out page. */
export interface PageMark {
  /** A page paged.js inserted empty (`break-before: right` and the like). */
  blank: boolean
  /** Highest top-level block any node rendered on the page came from (-1 = none). */
  maxBlock: number
  /** Where the page ends; null on the last page and on blank pages. */
  end: BreakShape | null
}

export function createPagePlan(align: BlockAlignment) {
  /**
   * First page that has to be laid out again when old block `first`
   * changed: the first page that rendered anything from the block before
   * it or later, or ends there. A page's layout looks past its break (the
   * overflowing block, the heading kept with it, everything paged.js
   * rendered before it checked for overflow), and `maxBlock` holds all of
   * that. Blank pages paged.js inserted in front of that page are laid
   * out again with it.
   */
  function firstPageToRelayout(pages: readonly PageMark[], first: number): number {
    let k = pages.findIndex(page => !page.blank && (page.maxBlock >= first - 1 || !page.end || page.end.block >= first - 1))
    if (k < 0) k = pages.length
    while (k > 0 && pages[k - 1]?.blank) k--
    return Math.min(k, Math.max(0, pages.length - 1))
  }

  function sameShape(a: BreakShape, b: BreakShape): boolean {
    return a.offset === b.offset && a.rel.length === b.rel.length && a.rel.every((v, i) => v === b.rel[i])
  }

  /**
   * A new page that ends where the old page with the same index ended, in
   * a stable unchanged run: the source from there to the run's end is the
   * same as before, so the old pages after it come out the same (up to the
   * next change). Returns that run, else null.
   */
  function convergesWith(next: BreakShape | null, prev: BreakShape | null, runs: readonly BlockRun[]): BlockRun | null {
    if (!next || !prev) return null
    const run = align.stableRunAt(runs, next.block)
    if (!run || prev.block !== next.block - run.next + run.prev || !sameShape(next, prev)) return null
    return run
  }

  /**
   * After converging in `run`: the old pages up to the first one the next
   * change can reach can stay; all of them when the run ends both versions
   * (blocks added after the old end are a change too: the old last page
   * ended the document).
   */
  function reusableUntil(pages: readonly PageMark[], run: BlockRun, lengths: { prev: number, next: number }): number {
    const nextChange = run.prev + run.length
    if (nextChange >= lengths.prev && run.next + run.length >= lengths.next) return pages.length
    return firstPageToRelayout(pages, nextChange)
  }

  /** A break shape of the old source in the new numbering of `run`. */
  function shifted(shape: BreakShape, run: BlockRun): BreakShape {
    return { ...shape, block: shape.block + run.next - run.prev }
  }

  return { firstPageToRelayout, convergesWith, reusableUntil, shifted }
}

export type PagePlan = ReturnType<typeof createPagePlan>

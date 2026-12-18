/**
 * Incremental pagination, part 2: which top-level blocks of the document
 * stayed the same between two versions. SELF-CONTAINED like every part
 * in this folder (see `blockQueries.ts`); stringified into the preview
 * iframe by `../incrementalPagination.ts`.
 */

/**
 * A run of top-level blocks that is the same in both versions: `prev` and
 * `next` are its first block in the old and the new numbering. `stable`
 * is the first block (new numbering) from which the CSS counters entering
 * it agree too, so the run lays out the same from there on.
 */
export interface BlockRun { prev: number, next: number, length: number, stable: number }

export function createBlockAlignment() {
  /** Unique-in-both matches of two ranges, kept to the longest chain rising in both (patience sorting). */
  function anchors(prev: readonly string[], next: readonly string[], a: [number, number], b: [number, number]): Array<[number, number]> {
    const seen = new Map<string, { a: number, na: number, b: number, nb: number }>()
    for (let i = a[0]; i < a[1]; i++) {
      const e = seen.get(prev[i] ?? '') ?? { a: i, na: 0, b: -1, nb: 0 }
      e.na++
      seen.set(prev[i] ?? '', e)
    }
    for (let j = b[0]; j < b[1]; j++) {
      const e = seen.get(next[j] ?? '')
      if (!e) continue
      e.nb++
      e.b = j
    }
    const pairs = Array.from(seen.values()).filter(e => e.na === 1 && e.nb === 1).map((e): [number, number] => [e.a, e.b]).sort((x, y) => x[0] - y[0])
    const tails: number[] = []
    const back: number[] = []
    pairs.forEach(([, at], i) => {
      let lo = 0
      let hi = tails.length
      while (lo < hi) {
        const mid = (lo + hi) >> 1
        if ((pairs[tails[mid] ?? 0]?.[1] ?? 0) < at) lo = mid + 1
        else hi = mid
      }
      back[i] = lo > 0 ? tails[lo - 1] ?? -1 : -1
      tails[lo] = i
    })
    const chain: Array<[number, number]> = []
    for (let i = tails[tails.length - 1] ?? -1; i >= 0; i = back[i] ?? -1) {
      const pair = pairs[i]
      if (pair) chain.unshift(pair)
    }
    return chain
  }

  /**
   * The runs of unchanged blocks, in order. A patience diff: unchanged
   * blocks are mostly unique (paragraph text), so blocks found exactly
   * once in both versions anchor the alignment, and the gaps between the
   * anchors are aligned the same way. Every run starts out `stable` from
   * its first block; `markStable` narrows that.
   */
  function alignBlocks(prev: readonly string[], next: readonly string[]): BlockRun[] {
    const runs: BlockRun[] = []
    function add(a: number, b: number, length: number): void {
      if (length <= 0) return
      const last = runs[runs.length - 1]
      if (last && last.prev + last.length === a && last.next + last.length === b) last.length += length
      else runs.push({ prev: a, next: b, length, stable: b })
    }
    function align(a0: number, a1: number, b0: number, b1: number): void {
      let start = 0
      while (a0 + start < a1 && b0 + start < b1 && prev[a0 + start] === next[b0 + start]) start++
      add(a0, b0, start)
      let end = 0
      while (a1 - end > a0 + start && b1 - end > b0 + start && prev[a1 - 1 - end] === next[b1 - 1 - end]) end++
      let a = a0 + start
      let b = b0 + start
      if (a < a1 - end && b < b1 - end) {
        for (const [ia, ib] of anchors(prev, next, [a, a1 - end], [b, b1 - end])) {
          align(a, ia, b, ib)
          add(ia, ib, 1)
          a = ia + 1
          b = ib + 1
        }
        if (a > a0 + start || b > b0 + start) align(a, a1 - end, b, b1 - end)
      }
      add(a1 - end, b1 - end, end)
    }
    align(0, prev.length, 0, next.length)
    return runs
  }

  /**
   * Narrows every run's `stable` to the first block whose entering CSS
   * counters (`counterStates`, one entry per block) are the same in both
   * versions: an inserted numbered heading changes how the next chapter
   * heading resets the counters without changing its markup.
   */
  function markStable(runs: BlockRun[], prevStates: readonly string[], nextStates: readonly string[]): BlockRun[] {
    for (const run of runs) {
      let j = 0
      while (j < run.length && nextStates[run.next + j] !== prevStates[run.prev + j]) j++
      run.stable = run.next + j
    }
    return runs
  }

  /** The run holding block `next` (new numbering) in its stable part; null when the block changed. */
  function stableRunAt(runs: readonly BlockRun[], next: number): BlockRun | null {
    return runs.find(r => next >= r.stable && next < r.next + r.length) ?? null
  }

  /** First old block after the unchanged start of the document (0 when the first block changed). */
  function firstChange(runs: readonly BlockRun[]): number {
    const head = runs[0]
    return head && head.prev === 0 && head.next === 0 && head.stable === 0 ? head.length : 0
  }

  /** Old blocks (old numbering) that no stable run carries over. */
  function droppedBlocks(runs: readonly BlockRun[], prevLength: number): number[] {
    const kept = new Set<number>()
    for (const run of runs) {
      for (let b = run.stable; b < run.next + run.length; b++) kept.add(b - run.next + run.prev)
    }
    return Array.from({ length: prevLength }, (_, b) => b).filter(b => !kept.has(b))
  }

  /** True when nothing changed: one run covering both versions whole. */
  function unchanged(runs: readonly BlockRun[], prevLength: number, nextLength: number): boolean {
    const run = runs[0]
    return runs.length === 1 && run !== undefined && run.length === prevLength && run.length === nextLength
  }

  return { alignBlocks, markStable, stableRunAt, firstChange, droppedBlocks, unchanged }
}

export type BlockAlignment = ReturnType<typeof createBlockAlignment>

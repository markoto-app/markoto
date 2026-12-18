import type { PageMark } from './incrementalPlan'
import type { SourceMarks } from './incrementalSource'
import type { Carry, CarryChunker, PagedState } from './incrementalState'

/**
 * Incremental pagination, part 6: what a pass records per page (where it
 * ends in the source, what it rendered, the state it started with), and
 * paged.js's break tokens. SELF-CONTAINED like every part in this folder
 * (see `blockQueries.ts`); gets the source reader and the paged.js state
 * as arguments.
 */

export interface TokenLike { node?: Node | null, offset?: number }
type TokenClass = new (node: Node, offset?: number) => TokenLike
export interface HookLike {
  register: (fn: (...args: never[]) => unknown) => void
  trigger: (...args: unknown[]) => Promise<unknown>
  triggerSync: (...args: unknown[]) => unknown
}
export interface PageLike {
  element: HTMLElement
  position?: number
  blank?: boolean
  endToken?: TokenLike
  layoutMethod?: unknown
  destroy: () => void
  removeListeners?: () => void
}
export interface ChunkerLike extends CarryChunker {
  hooks: Record<string, HookLike | undefined>
  pages: PageLike[]
  total: number
  source: DocumentFragment
  pagesArea: HTMLElement
  layout: (content: DocumentFragment, startAt?: TokenLike) => AsyncGenerator<TokenLike | Error | undefined>
}

export interface PageRecord extends PageMark {
  /** paged.js state before the page. */
  before: Carry
}

export function createPassRecorder(marks: SourceMarks, state: PagedState) {
  const records = new WeakMap<object, PageRecord[]>()
  /** paged.js's BreakToken class (not exported; taken from the first token a page ends with). */
  let tokenClass: TokenClass | null = null

  function docRoot(source: unknown): Element | null {
    return source instanceof DocumentFragment ? source.firstElementChild : null
  }

  function pageIndex(chunker: ChunkerLike, page: PageLike): number {
    return page.position ?? chunker.pages.indexOf(page)
  }

  /** Records every page of this chunker's passes; attach before its first pass. */
  function track(chunker: ChunkerLike): void {
    if (records.has(chunker)) return
    records.set(chunker, [])
    let indexer: { root: Element, of: (node: Node) => number } | null = null
    const hook = (name: string, fn: (...args: never[]) => unknown) => chunker.hooks[name]?.register(fn)
    // Registered before paged.js's own handlers, so it sees the state the page starts with.
    hook('beforePageLayout', (page: PageLike) => {
      const list = records.get(chunker) ?? []
      const index = pageIndex(chunker, page)
      list.length = Math.max(0, index)
      list[index] = { blank: page.blank === true, maxBlock: -1, end: null, before: state.carry(chunker) }
      records.set(chunker, list)
    })
    hook('renderNode', (_clone: Node, node: Node) => {
      const list = records.get(chunker)
      const record = list?.[list.length - 1]
      const root = docRoot(chunker.source)
      if (!record || !root || !(node instanceof Node)) return
      if (indexer?.root !== root) indexer = { root, of: marks.blockIndexer(root) }
      record.maxBlock = Math.max(record.maxBlock, indexer.of(node))
    })
    hook('finalizePage', (_fragment: Element, page: PageLike) => {
      const record = records.get(chunker)?.[pageIndex(chunker, page)]
      const root = docRoot(chunker.source)
      if (!record || !root) return
      const token = page.endToken
      if (token?.node && !tokenClass) tokenClass = token.constructor as TokenClass
      record.blank = page.blank === true || !page.layoutMethod
      record.end = token?.node ? marks.shapeOf(root, token.node, token.offset) : null
    })
  }

  function recordsOf(chunker: ChunkerLike): PageRecord[] | null {
    return records.get(chunker) ?? null
  }

  function setRecords(chunker: ChunkerLike, list: PageRecord[]): void {
    records.set(chunker, list)
  }

  /** A paged.js break token for `shape` in the source under `root`; null when nothing is there. */
  function tokenAt(root: Element, shape: { block: number, rel: number[], offset: number }): TokenLike | null {
    const node = marks.nodeAtShape(root, shape)
    return node && tokenClass ? new tokenClass(node, shape.offset) : null
  }

  /**
   * paged.js watches every page with a ResizeObserver to re-flow on late
   * size changes while it paginates; once a pass is done its callbacks
   * only measure and throw the result away. Pages that are set aside and
   * put back would trigger them on every reuse, so kept pages stop
   * listening.
   */
  function quiet(pages: readonly { removeListeners?: () => void }[]): void {
    for (const page of pages) page.removeListeners?.()
  }

  return { docRoot, track, recordsOf, setRecords, tokenAt, quiet }
}

export type PassRecorder = ReturnType<typeof createPassRecorder>

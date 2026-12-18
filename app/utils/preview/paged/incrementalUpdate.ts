import type { BlockAlignment, BlockRun } from './incrementalAlign'
import type { ChunkerLike, PassRecorder } from './incrementalRecorder'
import type { SourceMarks } from './incrementalSource'
import type { PagedState } from './incrementalState'

/** The source of the pass an update builds on. */
export interface KeptSource {
  chunker: ChunkerLike
  root: Element
  fingerprints: string[]
  counterStates: string[]
}

/** A parsed new version, aligned with the kept one. */
export interface Prepared { parsed: DocumentFragment, root: Element, fingerprints: string[], counterStates: string[], runs: BlockRun[], replaced: Set<string> }

/**
 * Incremental pagination, part 8: the new version of the source. Parsed
 * and marked up by the kept pass's own paged.js handlers (so the parse
 * marks, ids of selector rules and counter values are what a full pass
 * would produce), aligned block by block with the kept source, and given
 * the kept element ids wherever a block is unchanged. SELF-CONTAINED like
 * every part in this folder (see `blockQueries.ts`).
 */
export function createSourceUpdate(marks: SourceMarks, align: BlockAlignment, state: PagedState, recorder: PassRecorder) {
  /** paged.js's ContentParser: the fragment with an id on every element (a random prefix per parse, then a count). */
  function parse(content: string): DocumentFragment {
    const fragment = document.createRange().createContextualFragment(content)
    const prefix = Array.from(crypto.getRandomValues(new Uint32Array(2)), n => n.toString(16).padStart(8, '0')).join('')
    let n = 0
    const walker = document.createTreeWalker(fragment, NodeFilter.SHOW_ELEMENT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!(node instanceof Element)) continue
      if (!node.hasAttribute('data-ref')) node.setAttribute('data-ref', `${prefix}-${(n++).toString(36)}`)
      if (node.id) node.setAttribute('data-id', node.id)
    }
    return fragment
  }

  /**
   * The new source takes over the old ids of every stable unchanged block
   * (and of the document root); the ids it overwrites go into `replaced`.
   */
  function carryRefs(prev: Element, next: Element, runs: readonly BlockRun[], replaced: Set<string>): boolean {
    const nextRootRef = next.getAttribute('data-ref')
    const rootRef = prev.getAttribute('data-ref')
    if (nextRootRef && nextRootRef !== rootRef) replaced.add(nextRootRef)
    if (rootRef) next.setAttribute('data-ref', rootRef)
    return runs.every((run) => {
      for (let to = run.stable; to < run.next + run.length; to++) {
        const a = prev.childNodes[to - run.next + run.prev]
        const b = next.childNodes[to]
        const same = a instanceof Element && b instanceof Element ? marks.copyRefs(a, b, replaced) : a?.nodeType === b?.nodeType
        if (!same) return false
      }
      return true
    })
  }

  /** Parses `html` with the kept pass's handlers and aligns it with the kept source; a string says why not. */
  async function prepare(k: KeptSource, html: string): Promise<Prepared | string> {
    const { chunker } = k
    const content = `<div class="paged-doc">${html}</div>`
    await chunker.hooks.beforeParsed?.trigger(content, chunker)
    const parsed = parse(content)
    chunker.hooks.filter?.triggerSync(parsed)
    await chunker.hooks.afterParsed?.trigger(parsed, chunker)
    const root = recorder.docRoot(parsed)
    if (!root) return 'no document'
    const reason = state.unsupported(chunker, parsed)
    if (reason) return reason
    if (marks.shallowMarkup(root) !== marks.shallowMarkup(k.root)) return 'document root'
    const fingerprints = marks.blockFingerprints(root)
    const counterStates = marks.counterStates(root)
    const runs = align.markStable(align.alignBlocks(k.fingerprints, fingerprints), k.counterStates, counterStates)
    const replaced = new Set<string>()
    if (!carryRefs(k.root, root, runs, replaced)) return 'element ids'
    return { parsed, root, fingerprints, counterStates, runs, replaced }
  }

  return { prepare }
}

export type SourceUpdate = ReturnType<typeof createSourceUpdate>

/**
 * Incremental pagination, part 1: reading the parsed source paged.js lays
 * out from. What each top-level block looks like after paged.js's parse
 * hooks marked it up, the CSS counters entering it, where a page break
 * sits in it, and paged.js's element ids (`data-ref`). SELF-CONTAINED like
 * every part in this folder (see `blockQueries.ts`); stringified into the
 * preview iframe by `../incrementalPagination.ts`.
 */

/** Where a page break sits: the top-level block, the child-index path inside it, the text offset. */
export interface BreakShape { block: number, rel: number[], offset: number }

export function createSourceMarks() {
  const REF_ATTR = / data-ref="[^"]*"/g
  const COUNTED = '[data-counter-reset], [data-counter-increment]'

  /**
   * One string per top-level node of the document root: its markup after
   * paged.js's parse hooks (counter, break and selector marks), without
   * the element ids, which are random on every parse.
   */
  function blockFingerprints(root: Element): string[] {
    return Array.from(root.childNodes, (node) => {
      if (node instanceof Element) return node.outerHTML.replace(REF_ATTR, '')
      return `#${node.nodeName}:${node.textContent ?? ''}`
    })
  }

  /** An element's own markup without its children and id (the document root's parse marks). */
  function shallowMarkup(el: Element): string {
    const copy = el.cloneNode(false)
    return copy instanceof Element ? copy.outerHTML.replace(REF_ATTR, '') : ''
  }

  /**
   * The value of every named CSS counter entering each top-level block
   * (one entry per block plus one for the end), from the per-element marks
   * paged.js's Counters handler sets at parse time
   * (`data-counter-<name>-reset` / `-increment`, in document order, the
   * way it computes its per-element rules).
   */
  function counterStates(root: Element): string[] {
    const counts = new Map<string, number>()
    // Code-unit order, not localeCompare: a fingerprint must not depend on the locale.
    const byCodeUnit = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0)
    const state = (): string => Array.from(counts, ([name, value]) => `${name}=${value}`).sort(byCodeUnit).join(',')
    function apply(el: Element): void {
      for (const name of (el.getAttribute('data-counter-reset') ?? '').split(' ').filter(Boolean)) {
        counts.set(name, Number.parseInt(el.getAttribute(`data-counter-${name}-reset`) ?? '0', 10) || 0)
      }
      for (const name of (el.getAttribute('data-counter-increment') ?? '').split(' ').filter(Boolean)) {
        counts.set(name, (counts.get(name) ?? 0) + (Number.parseInt(el.getAttribute(`data-counter-${name}-increment`) ?? '1', 10) || 0))
      }
    }
    const states: string[] = []
    for (const node of Array.from(root.childNodes)) {
      states.push(state())
      if (!(node instanceof Element)) continue
      if (node.matches(COUNTED)) apply(node)
      for (const el of Array.from(node.querySelectorAll(COUNTED))) apply(el)
    }
    states.push(state())
    return states
  }

  /**
   * Copies `data-ref` from `from` (and its descendant elements) onto the
   * matching elements of `to`, an unchanged copy of the same markup; the
   * ids it overwrites go into `replaced`. False when the two trees don't
   * line up (nothing is copied then).
   */
  function copyRefs(from: Element, to: Element, replaced: Set<string>): boolean {
    const a = [from, ...Array.from(from.querySelectorAll('*'))]
    const b = [to, ...Array.from(to.querySelectorAll('*'))]
    if (a.length !== b.length || a.some((el, i) => el.nodeName !== b[i]?.nodeName)) return false
    a.forEach((el, i) => {
      const ref = el.getAttribute('data-ref')
      const target = b[i]
      if (!ref || !target) return
      const was = target.getAttribute('data-ref')
      if (was && was !== ref) replaced.add(was)
      target.setAttribute('data-ref', ref)
    })
    return true
  }

  /** Adds every element id in `node` (itself included) to `out`. */
  function refsIn(node: Node | null | undefined, out: Set<string>): void {
    if (!(node instanceof Element)) return
    for (const el of [node, ...Array.from(node.querySelectorAll('[data-ref]'))]) {
      const ref = el.getAttribute('data-ref')
      if (ref) out.add(ref)
    }
  }

  /** Child indices from `root` down to `node`; null when `node` is not inside `root`. */
  function pathOf(root: Node, node: Node): number[] | null {
    const path: number[] = []
    let current: Node | null = node
    while (current && current !== root) {
      const parent: Node | null = current.parentNode
      if (!parent) return null
      path.push(Array.prototype.indexOf.call(parent.childNodes, current))
      current = parent
    }
    return current === root ? path.reverse() : null
  }

  function nodeAt(root: Node, path: readonly number[]): Node | null {
    let current: Node | null = root
    for (const index of path) {
      current = current?.childNodes[index] ?? null
      if (!current) return null
    }
    return current
  }

  /**
   * For one root: the index of the top-level block holding a node (-1 for
   * the root itself or outside it). The blocks are indexed once; paged.js
   * renders thousands of nodes per pass.
   */
  function blockIndexer(root: Node): (node: Node) => number {
    const index = new Map<Node, number>()
    root.childNodes.forEach((child, i) => index.set(child, i))
    return (node) => {
      let current: Node | null = node
      while (current && !index.has(current)) current = current.parentNode
      return current ? index.get(current) ?? -1 : -1
    }
  }

  /** A break token (`node`, `offset`) as block + path, or null when its node is not in a block. */
  function shapeOf(root: Node, node: Node, offset: number | undefined): BreakShape | null {
    const path = pathOf(root, node)
    const block = path?.[0]
    return path && block !== undefined ? { block, rel: path.slice(1), offset: offset ?? 0 } : null
  }

  /** The node at `shape` under `root`; null when there is none, or its text is shorter than the offset. */
  function nodeAtShape(root: Element, shape: BreakShape): Node | null {
    const block = root.childNodes[shape.block]
    const node = block ? nodeAt(block, shape.rel) : null
    if (!node || (node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').length < shape.offset)) return null
    return node
  }

  return { blockFingerprints, shallowMarkup, counterStates, copyRefs, refsIn, pathOf, nodeAt, blockIndexer, shapeOf, nodeAtShape }
}

export type SourceMarks = ReturnType<typeof createSourceMarks>

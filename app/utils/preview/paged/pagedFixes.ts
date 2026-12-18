/**
 * Pagination handlers, part 10: fixes to paged.js's own handlers.
 * SELF-CONTAINED like every part (see `blockQueries.ts`). Both take
 * `handlersWith(method)`: the prototypes of paged.js's registered handler
 * classes that define `method`.
 */

/**
 * REWRITTEN SELECTORS KEEP THEIR SPECIFICITY. Two paged.js handlers take
 * rules out of the stylesheet before chunking: Following (every selector
 * containing a "+") and NthOfType (`:first-of-type`, `:last-of-type`,
 * `:nth-of-type`). They mark the matching elements with an id
 * (`data-following` / `data-nth-of-type`): so a paragraph still counts as
 * "after the heading" on the next page, and re-insert the declarations
 * as `*[data-following*='id']`: specificity (0,1,0), so `h1 + p` lost to
 * any `.paged-doc p` rule. Both build the rule in `processSelectors`; this
 * version inserts `:where(<mark>):is(<original>, :where(<mark>))` instead,
 * exactly the marked elements, with the original selector's specificity. A
 * trailing pseudo-element (`h1 + p::first-line`) stays outside the
 * `:is()`. If the browser refuses the selector, paged.js's own form is used.
 */
export function patchSelectorSpecificity(handlersWith: (method: string) => object[]): void {
  /** Marks the elements `base` matches with `id` under `attr`; false when the selector doesn't parse. */
  function markMatches(parsed: Element | DocumentFragment | Document, base: string, attr: string, id: string): boolean {
    let elements: Element[]
    try {
      elements = Array.from(parsed.querySelectorAll(base))
    } catch {
      return false
    }
    for (const element of elements) {
      const was = element.getAttribute(attr)
      element.setAttribute(attr, was ? `${was},${id}` : id)
    }
    return true
  }

  function processSelectors(this: object, parsed: unknown, selectors: unknown): void {
    const sheet: unknown = Reflect.get(this, 'styleSheet')
    if (!(parsed instanceof Element || parsed instanceof DocumentFragment || parsed instanceof Document) || typeof selectors !== 'object' || selectors === null || !(sheet instanceof CSSStyleSheet)) return
    for (const [selector, entry] of Object.entries(selectors)) {
      if (!Array.isArray(entry)) continue
      const [id, declarations] = entry
      if (typeof id !== 'string' || typeof declarations !== 'string' || !/^[\w-]+$/.test(id)) continue
      // "following-<uuid>" → data-following, "nth-of-type-<uuid>" → data-nth-of-type.
      const attr = `data-${id.replace(/-[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i, '')}`
      const s = selector.trim()
      const pseudo = /::?(?:before|after|first-line|first-letter|marker|placeholder|selection)$/i.exec(s)?.[0] ?? ''
      const base = s.slice(0, s.length - pseudo.length)
      if (!markMatches(parsed, base, attr, id)) continue
      const mark = `[${attr}*='${id}']`
      try {
        sheet.insertRule(`:where(${mark}):is(${base}, :where(${mark}))${pseudo} { ${declarations}; }`, sheet.cssRules.length)
      } catch {
        sheet.insertRule(`*${mark} { ${declarations}; }`, sheet.cssRules.length)
      }
    }
  }

  for (const proto of handlersWith('processSelectors')) Reflect.set(proto, 'processSelectors', processSelectors)
}

/**
 * FOOTNOTES IN MULTI-COLUMN PAGES. paged.js's Footnotes handler decides
 * where a note goes as if the page had one column: when the note area
 * would grow over the line holding the call, it assumes the call moves to
 * the next page and defers or clips the note. In a multi-column page the
 * call only moves to the next column of the SAME page, so the note ends up
 * on a later page (often one holding nothing else). After paged.js places
 * a note, this puts it back on the call's page at full height (also when
 * paged.js sized the note area too small for it). If the call really
 * leaves the page, paged.js's overflow removal takes the note along and it
 * is placed again with its call. Single-column pages are left exactly as
 * paged.js lays them out.
 */
export function patchMultiColumnFootnotes(handlersWith: (method: string) => object[]): void {
  const proto = handlersWith('moveFootnote')[0]
  const moveFootnote: unknown = proto ? Reflect.get(proto, 'moveFootnote') : null
  if (!proto || typeof moveFootnote !== 'function') return

  /** Whole pixels of two edge properties (paged.js rounds the same way). */
  function edges(el: Element, top: string, bottom: string): number {
    const style = getComputedStyle(el)
    return (Number.parseInt(style.getPropertyValue(top), 10) || 0) + (Number.parseInt(style.getPropertyValue(bottom), 10) || 0)
  }

  /** The note area of a multi-column page whose call is still on it, or null. */
  function noteAreaFor(node: HTMLElement, pageArea: Element): { inner: HTMLElement, noteContent: Element, ref: string } | null {
    const doc = pageArea.querySelector('.paged-doc')
    if (!doc || (Number.parseInt(getComputedStyle(doc).columnCount, 10) || 1) < 2) return null
    const noteArea = pageArea.querySelector('.pagedjs_footnote_area')
    const noteContent = noteArea?.querySelector('.pagedjs_footnote_content')
    const inner = noteContent?.querySelector('.pagedjs_footnote_inner_content')
    const content = pageArea.querySelector('.pagedjs_page_content')
    if (!(inner instanceof HTMLElement) || !noteContent || !content) return null
    const ref = node.dataset.ref
    if (!ref) return null
    const call = pageArea.querySelector(`[data-footnote-call="${CSS.escape(ref)}"]`)
    const pageRight = content.getBoundingClientRect().right
    if (!call || call.getBoundingClientRect().left >= pageRight - 1) return null
    return { inner, noteContent, ref }
  }

  /**
   * Deferred to the next page ("no room for the note area"): take it back.
   * Null when the note was deferred with others after it (leave it), else
   * whether it was taken back.
   */
  function reclaimDeferred(footnoteHandler: object, node: HTMLElement, area: { inner: HTMLElement, noteContent: Element, ref: string }): boolean | null {
    const queue: unknown = Reflect.get(footnoteHandler, 'needsLayout')
    if (!Array.isArray(queue) || node.parentElement === area.inner) return false
    const last: unknown = queue[queue.length - 1]
    if (!(last instanceof Element) || last.firstChild !== node) return null
    queue.pop()
    area.inner.appendChild(node)
    node.dataset.footnoteMarker = area.ref
    node.id = `note-${area.ref}`
    area.noteContent.classList.remove('pagedjs_footnote_empty')
    return true
  }

  function keepNoteOnCallPage(footnoteHandler: object, node: unknown, pageArea: unknown): void {
    if (!(node instanceof HTMLElement) || !(pageArea instanceof Element)) return
    const area = noteAreaFor(node, pageArea)
    if (!area) return
    const reclaimed = reclaimDeferred(footnoteHandler, node, area)
    if (reclaimed === null || node.parentElement !== area.inner) return
    const { inner, noteContent } = area
    // Clipped to stop above the call: show the notes at full height.
    const clipped = inner.style.height
    if (clipped) inner.style.removeProperty('height')
    const changed = reclaimed || Boolean(clipped)
    // Room the notes need: their own height plus the note area's padding,
    // margins and borders. paged.js's own measure can come out short
    // (padding and margin left out); the note then overflows its area and
    // is deferred to a page of its own.
    const full = inner.scrollHeight + edges(noteContent, 'padding-top', 'padding-bottom') + edges(noteContent, 'margin-top', 'margin-bottom') + edges(noteContent, 'border-top-width', 'border-bottom-width')
    const current = Number.parseFloat(pageArea instanceof HTMLElement ? pageArea.style.getPropertyValue('--pagedjs-footnotes-height') : '') || 0
    if (!changed && full <= current + 1) return
    // Never more than half the page.
    if (full > pageArea.getBoundingClientRect().height / 2) {
      if (clipped) inner.style.height = clipped
      return
    }
    if (pageArea instanceof HTMLElement) pageArea.style.setProperty('--pagedjs-footnotes-height', `${full}px`)
  }

  Reflect.set(proto, 'moveFootnote', function (this: object, node: unknown, pageArea: unknown, needsNoteCall: unknown): unknown {
    const result: unknown = Reflect.apply(moveFootnote, this, [node, pageArea, needsNoteCall])
    if (needsNoteCall === true) {
      try {
        keepNoteOnCallPage(this, node, pageArea)
      } catch {
        // Keep paged.js's own placement.
      }
    }
    return result
  })
}

/**
 * PAGES WITHOUT WAITING FOR A FRAME. paged.js's queue (`utils/queue.js`)
 * starts each task, one per page, on `requestAnimationFrame`: a pass can't
 * go faster than one page per frame (~16.7 ms at 60 Hz, so 100 pages take
 * at least 1.7 s), and it stalls while the document isn't painted (a
 * background tab, an off-screen frame). A MessageChannel message still
 * yields to the event loop after every page, so typing and clicks get
 * through between pages, but the next page starts as soon as the last is
 * done. Returns the function the pagination handler calls with each new
 * chunker.
 */
export function createQueueScheduler(): (chunker: unknown) => void {
  const channel = new MessageChannel()
  const waiting: Array<() => void> = []
  channel.port1.onmessage = () => {
    waiting.shift()?.()
  }
  function tick(task: () => void): void {
    waiting.push(task)
    channel.port2.postMessage(0)
  }
  return (chunker) => {
    const queue: unknown = typeof chunker === 'object' && chunker !== null ? Reflect.get(chunker, 'q') : null
    if (typeof queue === 'object' && queue !== null && typeof Reflect.get(queue, 'tick') === 'function') Reflect.set(queue, 'tick', tick)
  }
}

/**
 * TABLE-OF-CONTENTS PAGE NUMBERS IN LINEAR TIME. paged.js resolves
 * `target-counter(attr(href), page)` (the TOC, citations, cross-references)
 * in TargetCounters.afterPageLayout: for every entry it walks all earlier
 * pages with getComputedStyle, inserts one stylesheet rule
 * (`[data-…]::after { counter-reset: … }`) and forces a reflow. Every
 * inserted rule invalidates the styles just read, so a pass grows with
 * entries × pages. This version reads each page's own counter-reset /
 * counter-increment once (the same arithmetic as paged.js), writes the page
 * number into the entry's data attribute and inserts one rule per page
 * number rather than per entry, on the same pseudo-element. The CSS still says
 * `counter(<var>[, style])`, so counter styles keep working. Only `#id`
 * targets take this path (any characters but `.`, `#` and spaces, which
 * paged.js would read as selector syntax; headings in German or French
 * have ids like `übersicht`); the target is the element with exactly that
 * id, as paged.js's escaped query finds it. Anything else is left to
 * paged.js.
 *
 * Incremental passes (`incrementalPager.ts`) lay out only some pages, so
 * entries on kept pages can point at a target that moved. The patched
 * hook leaves `markotoRefreshTargets()` on the chunker: it resolves every
 * entry again from the current pages (a new number gets its rule, an entry
 * whose target is gone loses its number; false when an entry can't be
 * resolved this way), and sets `markotoTargetsLeftover` when paged.js had
 * to resolve some itself.
 */
export function patchTargetCounters(handlersWith: (method: string) => object[]): void {
  interface CounterTarget { func: string, args: string[], counter: string, selector: string, variable: string }
  const plainTarget = /^#[^\s#.]+$/u
  /**
   * Page element → its own page counter-reset / increment (null = none),
   * read once: a page keeps its classes once laid out, and incremental
   * passes keep pages, so the numbers are summed again each time instead.
   */
  const pageCounters = new WeakMap<Element, { reset: number | null, increment: number | null }>()

  function attrOf(element: Element, names: string[]): string | null {
    for (const name of names) {
      if (element.hasAttribute(name)) return element.getAttribute(name)
    }
    return null
  }

  /** The page counter after `page`, given the counter before it (paged.js's arithmetic). */
  function counterAfter(page: Element, before: number): number {
    let own = pageCounters.get(page)
    if (!own) {
      const styles = getComputedStyle(page)
      const reset = styles.counterReset.replace('page', '').trim()
      const increment = styles.counterIncrement.replace('page', '').trim()
      // An unset value reads as '' in some engines and 'none' in others.
      own = {
        reset: reset !== '' && reset !== 'none' ? Number.parseInt(reset) : null,
        increment: increment !== '' && increment !== 'none' ? Number.parseInt(increment) : null
      }
      pageCounters.set(page, own)
    }
    let pg = before
    if (own.reset !== null) pg = own.reset
    if (own.increment !== null) pg += own.increment
    return pg
  }

  /** Page numbers of the pages in the area, summed again when the pages changed. */
  let numbered: { area: Element, pages: Element[], numbers: Map<Element, number> } | null = null

  /** Page number of the page holding `element`, as paged.js counts it; null when it can't be read. */
  function pageNumberOf(area: Element, element: Element): number | null {
    const target = element.closest('.pagedjs_page')
    if (!target) return null
    const pages = Array.from(area.querySelectorAll(':scope > .pagedjs_page'))
    if (numbered?.area !== area || numbered.pages.length !== pages.length || numbered.pages.some((p, i) => p !== pages[i])) {
      const numbers = new Map<Element, number>()
      let pg = 0
      for (const page of pages) {
        pg = counterAfter(page, pg)
        if (!Number.isFinite(pg)) break
        numbers.set(page, pg)
      }
      numbered = { area, pages, numbers }
    }
    return numbered.numbers.get(target) ?? null
  }

  /** Rules already inserted per handler (one pass): `<variable> <page>`. */
  const insertedRules = new WeakMap<object, Set<string>>()

  /**
   * Gives `selected` page `pg` of `target`: the entry's own data attribute
   * carries the number, and one rule per page number resets the counter on
   * the entry's pseudo-element, as paged.js does. Scoped to the
   * pseudo-element: a reset on the element itself would also reach the
   * entry's following siblings, so an unresolved one next to it would
   * show this number.
   */
  function setPage(handler: object, sheet: CSSStyleSheet, target: CounterTarget, pseudo: string, selected: Element, pg: number): void {
    selected.setAttribute(`data-${target.variable}`, String(pg))
    let inserted = insertedRules.get(handler)
    if (!inserted) {
      inserted = new Set()
      insertedRules.set(handler, inserted)
    }
    const key = `${target.variable} ${pg}${pseudo}`
    if (inserted.has(key)) return
    inserted.add(key)
    sheet.insertRule(`[data-${target.variable}="${pg}"]${pseudo} { counter-reset: ${target.variable} ${pg}; }`, sheet.cssRules.length)
  }

  /** Resolves one target's plain-`#id` entries; true when some entry is left to paged.js. */
  function resolveTarget(handler: object, sheet: CSSStyleSheet, target: CounterTarget, area: Element): boolean {
    let leftover = false
    const split = target.selector.split(/::?/g)
    const query = split[0] ?? ''
    const pseudo = split.length > 1 ? `::${split[1]}` : ''
    for (const selected of Array.from(area.querySelectorAll(`${query}:not([data-${target.variable}])`))) {
      const value = attrOf(selected, target.args)
      if (value === null || !plainTarget.test(value)) {
        leftover = true
        continue
      }
      // Not laid out yet (a TOC points ahead): a later page resolves it.
      const element = area.querySelector(`#${CSS.escape(value.slice(1))}`)
      if (!element) continue
      const pg = pageNumberOf(area, element)
      if (pg === null) {
        leftover = true
        continue
      }
      setPage(handler, sheet, target, pseudo, selected, pg)
    }
    return leftover
  }

  /**
   * Resolves the already resolved entries of one target again; false when
   * an entry's target or page number can't be read this way.
   */
  function refreshTarget(handler: object, sheet: CSSStyleSheet, target: CounterTarget, area: Element, ids: Map<string, Element>): boolean {
    const split = target.selector.split(/::?/g)
    const query = split[0] ?? ''
    const pseudo = split.length > 1 ? `::${split[1]}` : ''
    for (const selected of Array.from(area.querySelectorAll(`${query}[data-${target.variable}]`))) {
      const value = attrOf(selected, target.args)
      if (value === null || !plainTarget.test(value)) return false
      const element = ids.get(value.slice(1))
      if (!element) {
        // The target is gone: unresolved, as a full pass leaves it.
        selected.removeAttribute(`data-${target.variable}`)
        continue
      }
      const pg = pageNumberOf(area, element)
      if (pg === null) return false
      if (selected.getAttribute(`data-${target.variable}`) !== String(pg)) setPage(handler, sheet, target, pseudo, selected, pg)
    }
    return true
  }

  /** Every page target resolved again from the pages as they are now; false when one can't be. */
  function refreshPageTargets(handler: object, sheet: CSSStyleSheet, targets: Record<string, CounterTarget>, area: Element): boolean {
    // First element per id, as an id query finds it.
    const ids = new Map<string, Element>()
    for (const el of Array.from(area.querySelectorAll('[id]'))) {
      if (!ids.has(el.id)) ids.set(el.id, el)
    }
    for (const target of Object.values(targets)) {
      if (target.counter !== 'page' || target.func !== 'attr') return false
      if (!refreshTarget(handler, sheet, target, area, ids)) return false
    }
    return resolvePageTargets(handler, sheet, targets, area)
  }

  /** Resolves every page target it can; false when paged.js should handle the rest. */
  function resolvePageTargets(handler: object, sheet: CSSStyleSheet, targets: Record<string, CounterTarget>, area: Element): boolean {
    let leftover = false
    for (const target of Object.values(targets)) {
      const pageAttr = target.counter === 'page' && target.func === 'attr'
      if (!pageAttr || resolveTarget(handler, sheet, target, area)) leftover = true
    }
    return !leftover
  }

  for (const proto of handlersWith('afterPageLayout')) {
    const onContent: unknown = Reflect.get(proto, 'onContent')
    const original: unknown = Reflect.get(proto, 'afterPageLayout')
    if (typeof onContent !== 'function' || typeof original !== 'function' || !String(onContent).includes('target-counter')) continue
    Reflect.set(proto, 'afterPageLayout', function (this: object, ...args: unknown[]) {
      const chunker: unknown = args[3]
      const targets: unknown = Reflect.get(this, 'counterTargets')
      const area: unknown = typeof chunker === 'object' && chunker !== null ? Reflect.get(chunker, 'pagesArea') : null
      const sheet: unknown = Reflect.get(this, 'styleSheet')
      let done = false
      try {
        if (typeof targets === 'object' && targets !== null && area instanceof Element && sheet instanceof CSSStyleSheet) {
          const pageTargets = targets as Record<string, CounterTarget>
          done = resolvePageTargets(this, sheet, pageTargets, area)
          Reflect.set(chunker as object, 'markotoRefreshTargets', () => {
            try {
              return refreshPageTargets(this, sheet, pageTargets, area)
            } catch {
              return false
            }
          })
        }
      } catch {
        done = false
      }
      // paged.js skips what is already marked, so it only resolves the rest.
      if (!done) {
        if (typeof chunker === 'object' && chunker !== null) Reflect.set(chunker, 'markotoTargetsLeftover', true)
        Reflect.apply(original, this, args)
      }
    })
  }
}

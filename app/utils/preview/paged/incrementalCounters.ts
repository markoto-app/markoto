/**
 * Incremental pagination, part 5: paged.js's per-element counter rules.
 * Its Counters handler turns every CSS counter-reset / increment in the
 * content into one rule per element (`[data-ref="…"]:not([data-split-from])
 * { counter-increment: … }`) and, to merge with an earlier rule for the
 * same element, reads the selector of every rule in its stylesheet: a
 * parse costs elements × rules, and every incremental parse adds rules.
 * This version keeps the rules it inserted by selector and merges exactly
 * as paged.js does, and lets the pager drop the rules of element ids that
 * are gone. SELF-CONTAINED like every part in this folder (see
 * `blockQueries.ts`); gets the paged.js global as its argument.
 */
export function createCounterRules(paged: unknown) {
  const bySheet = new WeakMap<CSSStyleSheet, Map<string, CSSStyleRule[]>>()
  const selectorFor = (ref: string) => `[data-ref="${ref}"]:not([data-split-from])`
  type Merge = (increments: string[], operator: (prev: string | undefined, next: string | undefined) => string | undefined) => string

  const sum = (prev: string | undefined, next: string | undefined) => String((Number.parseInt(prev ?? '') || 0) + (Number.parseInt(next ?? '') || 0))
  const last = (_prev: string | undefined, next: string | undefined) => next

  function rulesOf(sheet: CSSStyleSheet): Map<string, CSSStyleRule[]> {
    let rules = bySheet.get(sheet)
    if (!rules) {
      rules = new Map()
      bySheet.set(sheet, rules)
    }
    return rules
  }

  function incrementCounterForElement(this: object, element: unknown, incrementArray: unknown): void {
    if (!(element instanceof HTMLElement) || !Array.isArray(incrementArray) || incrementArray.length === 0) return
    const sheet: unknown = Reflect.get(this, 'styleSheet')
    const merge: unknown = Reflect.get(this, 'mergeIncrements')
    if (!(sheet instanceof CSSStyleSheet) || typeof merge !== 'function') return
    const mergeWith = merge.bind(this) as Merge
    const rules = rulesOf(sheet)
    const selector = selectorFor(element.dataset.ref ?? '')
    const earlier = (rules.get(selector) ?? []).filter(r => r.parentStyleSheet === sheet && r.style[0] === 'counter-increment')
    // As paged.js: sum this element's own values (a reset and an increment), then let it win over earlier rules.
    const increments = [...earlier.map(r => r.style.counterIncrement), mergeWith(incrementArray.map(String), sum)]
    const at = sheet.cssRules.length
    sheet.insertRule(`${selector} { counter-increment: ${mergeWith(increments, last)} }`, at)
    const rule = sheet.cssRules[at]
    if (rule instanceof CSSStyleRule) rules.set(selector, [...earlier, rule])
  }

  /** Puts the indexed version on paged.js's Counters handler (once). */
  function install(): void {
    const registry: unknown = typeof paged === 'object' && paged !== null ? Reflect.get(paged, 'registeredHandlers') : null
    if (!Array.isArray(registry)) return
    for (const Handler of registry) {
      const proto: unknown = typeof Handler === 'function' ? Reflect.get(Handler, 'prototype') : null
      if (typeof proto !== 'object' || proto === null || Reflect.get(proto, 'markotoIndexed') === true) continue
      if (typeof Reflect.get(proto, 'incrementCounterForElement') !== 'function' || typeof Reflect.get(proto, 'mergeIncrements') !== 'function') continue
      Reflect.set(proto, 'incrementCounterForElement', incrementCounterForElement)
      Reflect.set(proto, 'markotoIndexed', true)
    }
  }
  install()

  /** Drops the counter rules of element ids nothing uses any more. */
  function prune(sheet: CSSStyleSheet | null, dead: Iterable<string>): void {
    const rules = sheet ? bySheet.get(sheet) : null
    if (!sheet || !rules) return
    const doomed = new Set<CSSRule>()
    for (const ref of dead) {
      const selector = selectorFor(ref)
      for (const rule of rules.get(selector) ?? []) doomed.add(rule)
      rules.delete(selector)
    }
    if (doomed.size === 0) return
    for (let i = sheet.cssRules.length - 1; i >= 0; i--) {
      const rule = sheet.cssRules[i]
      if (rule && doomed.has(rule)) sheet.deleteRule(i)
    }
  }

  return { prune }
}

export type CounterRules = ReturnType<typeof createCounterRules>

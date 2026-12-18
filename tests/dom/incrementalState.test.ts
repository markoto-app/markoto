// paged.js state incremental pagination carries between pages
// (app/utils/preview/paged/incrementalState.ts) and the indexed counter
// rules (incrementalCounters.ts), against stand-ins for paged.js's
// handler classes.
import { describe, expect, it } from 'vitest'
import { createPagedState } from '../../app/utils/preview/paged/incrementalState'
import { createCounterRules } from '../../app/utils/preview/paged/incrementalCounters'

class Base {
  constructor(public chunker: unknown) {}
}
class StringSets extends Base {
  stringSetSelectors = { title: {} }
  pageLastString: Record<string, string> | undefined = undefined
}
class Footnotes extends Base {
  needsLayout: unknown[] = []
}
class RunningHeaders extends Base {
  runningSelectors: Record<string, unknown> = {}
}

interface StandInChunker { settings: { maxChars?: number }, maxChars?: number, charsPerBreak: number[] }

function chunker(): StandInChunker {
  return { settings: {}, charsPerBreak: [] }
}

describe('createPagedState', () => {
  it('reads, compares and restores the state carried into a page', () => {
    const paged = { registeredHandlers: [StringSets, Footnotes] }
    const state = createPagedState(paged)
    const c = chunker()
    const [S] = paged.registeredHandlers as Array<new (c: unknown) => StringSets>
    const strings = new (S as new (c: unknown) => StringSets)(c)
    const before = state.carry(c)
    expect(before).toEqual({ strings: 'null', settingsMaxChars: null, maxChars: null, charsPerBreak: [], notes: 0 })

    strings.pageLastString = { title: 'Intro' }
    c.maxChars = 900
    c.charsPerBreak = [900]
    const after = state.carry(c)
    expect(state.sameCarry(before, after)).toBe(false)

    state.restoreCarry(c, before)
    expect(strings.pageLastString).toBeUndefined()
    expect(c.maxChars).toBeUndefined()
    expect(state.sameCarry(state.carry(c), before)).toBe(true)

    // Once paged.js fixed its per-check count, the running estimate doesn't matter.
    c.settings.maxChars = 800
    const fixed = state.carry(c)
    c.charsPerBreak = [1, 2, 3]
    expect(state.sameCarry(fixed, state.carry(c))).toBe(true)
    state.restoreCarry(c, fixed)
    expect(c.settings.maxChars).toBe(800)
  })

  it('names what it cannot carry over', () => {
    const paged = { registeredHandlers: [RunningHeaders, Footnotes] }
    const state = createPagedState(paged)
    const c = chunker()
    const [R] = paged.registeredHandlers as Array<new (c: unknown) => RunningHeaders>
    const running = new (R as new (c: unknown) => RunningHeaders)(c)
    const source = document.createElement('div')
    expect(state.unsupported(c, source)).toBeNull()
    source.innerHTML = '<p data-note="footnote">n</p>'
    expect(state.unsupported(c, source)).toBe('footnotes')
    source.innerHTML = '<h1 data-counter-page-reset="1">x</h1>'
    expect(state.unsupported(c, source)).toBe('page counter reset')
    Reflect.set(c, 'markotoTargetsLeftover', true)
    expect(state.unsupported(c, source)).toBe('cross-references')
    running.runningSelectors = { header: {} }
    expect(state.unsupported(c, source)).toBe('running elements')
  })

  it('wraps each handler class once', () => {
    const paged = { registeredHandlers: [StringSets] }
    createPagedState(paged)
    const wrapped = paged.registeredHandlers[0]
    createPagedState(paged)
    expect(paged.registeredHandlers[0]).toBe(wrapped)
    expect(Object.getPrototypeOf(wrapped)).toBe(StringSets)
  })
})

/** paged.js 0.4.3's Counters, as far as the per-element rules go. */
class Counters {
  styleSheet: CSSStyleSheet
  constructor(sheet: CSSStyleSheet) {
    this.styleSheet = sheet
  }

  incrementCounterForElement(element: HTMLElement, incrementArray: string[]): void {
    const increments = Array.from(this.styleSheet.cssRules)
      .filter(rule => rule instanceof CSSStyleRule && rule.selectorText === `[data-ref="${element.dataset.ref}"]:not([data-split-from])` && rule.style[0] === 'counter-increment')
      .map(rule => (rule as CSSStyleRule).style.counterIncrement)
    increments.push(this.mergeIncrements(incrementArray, (prev, next) => (Number.parseInt(prev ?? '') || 0) + (Number.parseInt(next ?? '') || 0)))
    const counterIncrement = this.mergeIncrements(increments, (_prev, next) => next)
    this.styleSheet.insertRule(`[data-ref="${element.dataset.ref}"]:not([data-split-from]) { counter-increment: ${counterIncrement} }`, this.styleSheet.cssRules.length)
  }

  mergeIncrements(incrementArray: string[], operator: (prev: string | undefined, next: string | undefined) => unknown): string {
    const increments: Record<string, unknown> = {}
    incrementArray.forEach((increment) => {
      const values = increment.split(' ')
      for (let i = 0; i < values.length; i += 2) increments[values[i] ?? ''] = operator(increments[values[i] ?? ''] as string | undefined, values[i + 1])
    })
    return Object.entries(increments).map(([key, value]) => `${key} ${String(value)}`).join(' ')
  }
}

function sheet(): CSSStyleSheet {
  const style = document.createElement('style')
  document.head.appendChild(style)
  if (!style.sheet) throw new Error('no sheet')
  return style.sheet
}

describe('createCounterRules', () => {
  const calls: Array<[string, string[]]> = [['a', ['h2 -3', 'h2 1']], ['b', ['h3 1']], ['a', ['h1 1']], ['c', ['h2 0']], ['a', ['h2 5']]]

  function rulesAfter(counters: Counters): string[] {
    for (const [ref, increments] of calls) {
      const el = document.createElement('h2')
      el.dataset.ref = ref
      counters.incrementCounterForElement(el, increments)
    }
    return Array.from(counters.styleSheet.cssRules, r => r.cssText)
  }

  it('inserts the same rules as paged.js', () => {
    const reference = rulesAfter(new Counters(sheet()))
    class Indexed extends Counters {}
    createCounterRules({ registeredHandlers: [Indexed] })
    expect(rulesAfter(new Indexed(sheet()))).toEqual(reference)
  })

  it('drops the rules of ids that are gone', () => {
    class Indexed extends Counters {}
    const rules = createCounterRules({ registeredHandlers: [Indexed] })
    const counters = new Indexed(sheet())
    rulesAfter(counters)
    rules.prune(counters.styleSheet, ['a', 'missing'])
    expect(Array.from(counters.styleSheet.cssRules, r => r.cssText).some(t => t.includes('"a"'))).toBe(false)
    expect(counters.styleSheet.cssRules.length).toBe(2)
    rules.prune(null, ['b'])
    expect(counters.styleSheet.cssRules.length).toBe(2)
  })
})

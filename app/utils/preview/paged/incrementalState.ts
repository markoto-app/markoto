/**
 * Incremental pagination, part 4: the paged.js state a layout carries
 * from one page into the next, and what can't be carried at all.
 * SELF-CONTAINED like every part in this folder (see `blockQueries.ts`);
 * gets the paged.js global as its argument.
 */

/** The chunker fields this module reads and restores. */
export interface CarryChunker {
  settings: { maxChars?: number }
  maxChars?: number
  charsPerBreak: number[]
}

/** paged.js state before a page: running-header strings, the characters-per-check estimate, deferred footnotes. */
export interface Carry { strings: string, settingsMaxChars: number | null, maxChars: number | null, charsPerBreak: number[], notes: number }

export function createPagedState(paged: unknown) {
  /** paged.js handler instances per chunker (paged.js keeps no list of them). */
  const handlersOf = new WeakMap<object, object[]>()

  /**
   * Every handler class paged.js instantiates per pass is replaced by a
   * subclass that files its instance under the chunker, so the carried
   * state (running strings, the footnote queue) can be read and restored.
   */
  function captureHandlers(): void {
    const registry: unknown = typeof paged === 'object' && paged !== null ? Reflect.get(paged, 'registeredHandlers') : null
    if (!Array.isArray(registry)) return
    registry.forEach((Handler: unknown, i: number) => {
      if (typeof Handler !== 'function' || Reflect.get(Handler, 'markotoCaptured') === true) return
      const Base = Handler as new (...args: unknown[]) => object
      const Captured = class extends Base {
        constructor(...args: unknown[]) {
          super(...args)
          const chunker = args[0]
          if (typeof chunker !== 'object' || chunker === null) return
          const list = handlersOf.get(chunker) ?? []
          list.push(this)
          handlersOf.set(chunker, list)
        }
      }
      Reflect.set(Captured, 'markotoCaptured', true)
      registry[i] = Captured
    })
  }
  captureHandlers()

  /** The first paged.js handler of this chunker that owns `field`. */
  function handlerWith(chunker: object, field: string): object | null {
    return handlersOf.get(chunker)?.find(h => Object.prototype.hasOwnProperty.call(h, field)) ?? null
  }

  function sizeOf(value: unknown): number {
    if (Array.isArray(value)) return value.length
    return typeof value === 'object' && value !== null ? Object.keys(value).length : 0
  }

  /** How much of a handler's `field` there is (entries / items); 0 without that handler. */
  function amount(chunker: object, field: string): number {
    const handler = handlerWith(chunker, field)
    return handler ? sizeOf(Reflect.get(handler, field)) : 0
  }

  function carry(chunker: CarryChunker): Carry {
    const strings = handlerWith(chunker, 'stringSetSelectors')
    return {
      strings: JSON.stringify((strings ? Reflect.get(strings, 'pageLastString') : null) ?? null),
      settingsMaxChars: chunker.settings.maxChars ?? null,
      maxChars: chunker.maxChars ?? null,
      charsPerBreak: [...chunker.charsPerBreak],
      notes: amount(chunker, 'needsLayout')
    }
  }

  function sameCarry(a: Carry, b: Carry): boolean {
    if (a.strings !== b.strings || a.notes !== b.notes || a.settingsMaxChars !== b.settingsMaxChars) return false
    // Once paged.js has fixed its per-check character count the running estimate no longer matters.
    if (a.settingsMaxChars !== null) return true
    return a.maxChars === b.maxChars && a.charsPerBreak.join() === b.charsPerBreak.join()
  }

  function restoreCarry(chunker: CarryChunker, c: Carry): void {
    const strings = handlerWith(chunker, 'stringSetSelectors')
    if (strings) Reflect.set(strings, 'pageLastString', JSON.parse(c.strings) ?? undefined)
    if (c.settingsMaxChars === null) delete chunker.settings.maxChars
    else chunker.settings.maxChars = c.settingsMaxChars
    chunker.maxChars = c.maxChars ?? undefined
    chunker.charsPerBreak = [...c.charsPerBreak]
  }

  /**
   * What can't be carried over exactly; null when nothing. Running
   * elements, `position: fixed` and `target-text` keep per-pass state in
   * paged.js; footnotes move between pages; page / footnote counter resets
   * in the content are kept per page number; cross-references paged.js
   * resolved itself are rules this module can't update.
   */
  function unsupported(chunker: object, source: ParentNode): string | null {
    if (amount(chunker, 'runningSelectors') > 0) return 'running elements'
    if (amount(chunker, 'fixedElementsSelector') > 0) return 'position: fixed'
    if (amount(chunker, 'textTargets') > 0) return 'target-text'
    if (Reflect.get(chunker, 'markotoTargetsLeftover') === true) return 'cross-references'
    if (source.querySelector('[data-note]')) return 'footnotes'
    if (source.querySelector('[data-counter-page-reset], [data-counter-footnote-reset]')) return 'page counter reset'
    return null
  }

  return { carry, sameCarry, restoreCarry, unsupported }
}

export type PagedState = ReturnType<typeof createPagedState>

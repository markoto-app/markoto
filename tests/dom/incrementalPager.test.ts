// The incremental pager (app/utils/preview/incrementalPagination.ts and the
// parts in app/utils/preview/paged/incremental*.ts) driven by a stand-in
// for paged.js's chunker: happy-dom does no layout, so the stand-in fills
// pages by text length, page breaks only between top-level blocks, and
// fires the hooks paged.js fires. An update must give the same pages as a
// fresh pass over the new HTML. The real paged.js layout is compared the
// same way by the preview flows.
import { describe, expect, it } from 'vitest'
import { INCREMENTAL_PAGINATION_SCRIPT, installIncrementalPagination } from '../../app/utils/preview/incrementalPagination'

type Fn = (...args: never[]) => unknown

class Hook {
  hooks: Fn[] = []
  register(fn: Fn) {
    this.hooks.push(fn)
  }

  async trigger(...args: unknown[]) {
    for (const h of this.hooks) await (h as (...a: unknown[]) => unknown)(...args)
  }

  triggerSync(...args: unknown[]) {
    return this.hooks.map(h => (h as (...a: unknown[]) => unknown)(...args))
  }
}

class Token {
  constructor(public node: Node, public offset = 0) {}
}

/** Characters a page holds. */
const CAPACITY = 60

class FakeChunker {
  hooks: Record<string, Hook> = Object.fromEntries(['beforeParsed', 'filter', 'afterParsed', 'beforePageLayout', 'renderNode', 'afterPageLayout', 'finalizePage'].map(n => [n, new Hook()]))
  pages: Array<{ element: HTMLElement, position: number, blank: boolean, endToken?: Token, layoutMethod: object, listening: boolean, destroy: () => void, removeListeners: () => void }> = []
  total = 0
  source = document.createDocumentFragment()
  pagesArea = document.createElement('div')
  settings: { maxChars?: number } = {}
  maxChars?: number
  charsPerBreak: number[] = []
  /** Pages laid out so far (all passes). */
  laidOut = 0

  async* layout(content: DocumentFragment, startAt?: Token): AsyncGenerator<Token | undefined> {
    const root = content.firstElementChild
    if (!root) return
    let at = startAt ? Array.prototype.indexOf.call(root.childNodes, startAt.node) : 0
    for (;;) {
      const element = document.createElement('div')
      element.className = 'pagedjs_page'
      this.pagesArea.appendChild(element)
      const page = {
        element,
        position: this.total,
        blank: false,
        endToken: undefined as Token | undefined,
        layoutMethod: {},
        listening: true,
        destroy: () => element.remove(),
        removeListeners: () => {
          page.listening = false
        }
      }
      this.pages.push(page)
      this.total = this.pages.length
      this.laidOut++
      await this.hooks.beforePageLayout?.trigger(page, content, startAt, this)
      let used = 0
      while (at < root.childNodes.length) {
        const node = root.childNodes[at] as Element
        const length = node.textContent?.length ?? 0
        if (used > 0 && used + length > CAPACITY) break
        const clone = node.cloneNode(true)
        element.appendChild(clone)
        this.hooks.renderNode?.triggerSync(clone, node, this)
        used += length
        at++
      }
      page.endToken = at < root.childNodes.length ? new Token(root.childNodes[at] as Node) : undefined
      await this.hooks.afterPageLayout?.trigger(element, page, page.endToken, this)
      await this.hooks.finalizePage?.trigger(element, page, undefined, this)
      this.charsPerBreak.push(used)
      if (!this.settings.maxChars && this.maxChars) this.settings.maxChars = this.maxChars
      this.maxChars = used
      yield page.endToken
      if (!page.endToken) return
    }
  }
}

function parse(html: string): DocumentFragment {
  const fragment = document.createRange().createContextualFragment(`<div class="paged-doc">${html}</div>`)
  fragment.querySelectorAll('*').forEach((el, i) => el.setAttribute('data-ref', `r${i}-${Math.random()}`))
  return fragment
}

/** A full pass with the stand-in, recorded by the pager. */
async function fullPass(pager: ReturnType<typeof installIncrementalPagination>, html: string) {
  const chunker = new FakeChunker()
  pager.track(chunker as never)
  chunker.source = parse(html)
  for await (const token of chunker.layout(chunker.source)) {
    if (!token) break
  }
  const previewer: Parameters<typeof pager.adopt>[0] = { chunker: chunker as never }
  expect(pager.adopt(previewer, 'key')).toBeNull()
  return chunker
}

const texts = (chunker: FakeChunker) => chunker.pages.map(p => p.element.textContent)

function doc(paragraphs: string[]): string {
  return paragraphs.map(p => `<p>${p}</p>`).join('')
}

const BASE = Array.from({ length: 30 }, (_, i) => `Paragraph ${i} ${'x'.repeat(10 + (i * 7) % 25)}`)

async function expectSameAsFull(edited: string[]) {
  const pager = installIncrementalPagination({})
  const chunker = await fullPass(pager, doc(BASE))
  const before = chunker.laidOut
  const result = await pager.update(doc(edited), 'key', () => false)
  const reference = await fullPass(installIncrementalPagination({}), doc(edited))
  expect(result.status).toBe('done')
  expect(texts(chunker)).toEqual(texts(reference))
  return { result, laid: chunker.laidOut - before, pages: chunker.pages.length }
}

describe('incremental pager', () => {
  it('lays out only around a change that keeps the page breaks', async () => {
    const edited = [...BASE]
    edited[15] = `${edited[15]?.slice(0, -3)}abc`
    const { result, laid, pages } = await expectSameAsFull(edited)
    expect(laid).toBeLessThan(pages / 2)
    expect(result.reused).toBeGreaterThan(0)
  })

  it('handles insertions and deletions that move later breaks, and edits on the first page', async () => {
    await expectSameAsFull([...BASE.slice(0, 10), 'Inserted paragraph with some words', ...BASE.slice(10)])
    await expectSameAsFull([...BASE.slice(0, 10), ...BASE.slice(11)])
    await expectSameAsFull([`${BASE[0]} more`, ...BASE.slice(1)])
    await expectSameAsFull([...BASE, 'At the very end'])
  })

  it('handles two separate changes in one update', async () => {
    const edited = [...BASE]
    edited[2] = 'Changed near the top'
    edited[25] = 'Changed near the bottom'
    await expectSameAsFull(edited)
  })

  it('answers unchanged, and falls back for other inputs or before any pass', async () => {
    const pager = installIncrementalPagination({})
    expect((await pager.update(doc(BASE), 'key', () => false)).status).toBe('fallback')
    await fullPass(pager, doc(BASE))
    expect((await pager.update(doc(BASE), 'key', () => false)).status).toBe('unchanged')
    expect(await pager.update(doc(BASE), 'other', () => false)).toMatchObject({ status: 'fallback', reason: 'inputs' })
  })

  it('undoes a canceled update and keeps building on the old pass', async () => {
    const pager = installIncrementalPagination({})
    const chunker = await fullPass(pager, doc(BASE))
    const before = texts(chunker)
    const edited = [...BASE.slice(0, 5), 'Inserted', ...BASE.slice(5)]
    expect((await pager.update(doc(edited), 'key', () => true)).status).toBe('canceled')
    expect(texts(chunker)).toEqual(before)
    const result = await pager.update(doc(edited), 'key', () => false)
    expect(result.status).toBe('done')
    expect(texts(chunker)).toEqual(texts(await fullPass(installIncrementalPagination({}), doc(edited))))
  })

  it('updates only the changed pages of the shown copy', async () => {
    const pager = installIncrementalPagination({})
    const chunker = await fullPass(pager, doc(BASE))
    const mirror = chunker.pagesArea.cloneNode(true) as HTMLElement
    const kept = Array.from(mirror.children)
    const edited = [...BASE]
    edited[20] = 'Short now'
    const result = await pager.update(doc(edited), 'key', () => false)
    pager.syncMirror(mirror, result, copy => copy)
    expect(Array.from(mirror.children, c => c.textContent)).toEqual(texts(chunker))
    expect(Array.from(mirror.children).filter((c, i) => c === kept[i]).length).toBeGreaterThan(0)
    expect(mirror.style.getPropertyValue('--pagedjs-page-count')).toBe(String(chunker.pages.length))
  })

  it('matches a fresh pass over many random chains of edits', async () => {
    let seed = 7
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 2 ** 32
    }
    const pager = installIncrementalPagination({})
    let current = [...BASE]
    const chunker = await fullPass(pager, doc(current))
    for (let round = 0; round < 60; round++) {
      const next = [...current]
      for (let e = 0; e < 1 + Math.floor(random() * 3); e++) {
        const at = Math.floor(random() * (next.length + 1))
        const kind = random()
        if (kind < 0.35) next.splice(at, 0, `New ${round}.${e} ${'y'.repeat(Math.floor(random() * 40))}`)
        else if (kind < 0.6 && next.length > 3) next.splice(Math.min(at, next.length - 1), 1)
        else next[Math.min(at, next.length - 1)] = `Changed ${round}.${e} ${'z'.repeat(Math.floor(random() * 50))}`
      }
      const result = await pager.update(doc(next), 'key', () => false)
      expect(['done', 'unchanged']).toContain(result.status)
      expect(texts(chunker)).toEqual(texts(await fullPass(installIncrementalPagination({}), doc(next))))
      current = next
    }
  })

  it('stops paged.js watching kept and newly laid-out pages for resizes', async () => {
    const pager = installIncrementalPagination({})
    const chunker = await fullPass(pager, doc(BASE))
    expect(chunker.pages.every(p => !p.listening)).toBe(true)
    const edited = [...BASE]
    edited[12] = 'Changed in the middle'
    expect((await pager.update(doc(edited), 'key', () => false)).status).toBe('done')
    expect(chunker.pages.every(p => !p.listening)).toBe(true)
  })

  it('runs a full pass instead when the TOC numbers cannot be resolved on the new pages', async () => {
    const pager = installIncrementalPagination({})
    const chunker = await fullPass(pager, doc(BASE))
    let refreshable = true
    Reflect.set(chunker, 'markotoRefreshTargets', () => refreshable)
    refreshable = false
    const edited = [...BASE]
    edited[12] = 'Changed in the middle'
    expect(await pager.update(doc(edited), 'key', () => false)).toMatchObject({ status: 'fallback', reason: 'cross-references' })
    // Nothing is kept to build on: the next update needs a full pass too.
    expect((await pager.update(doc(BASE), 'key', () => false)).status).toBe('fallback')
  })

  it('evaluates stand-alone from the inlined script', () => {
    const install = new Function(`return (${INCREMENTAL_PAGINATION_SCRIPT})`)() as typeof installIncrementalPagination
    const pager = install({ registeredHandlers: [] })
    expect(Object.keys(pager).sort()).toEqual(['adopt', 'syncMirror', 'track', 'update'])
  })
})

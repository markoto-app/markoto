#!/usr/bin/env bun
// Fails when the blockwise sanitiser (app/utils/markdown/sanitizeHtml.ts:
// large documents are sanitised one top-level node at a time) gives a
// different result than DOMPurify over the whole document, or when either
// result runs script. Needs a real browser: happy-dom's DOMPurify neither
// strips handlers nor parses like a browser, so the unit tests can't check
// this. Runs in Playwright's Chromium (and WebKit with --webkit), no app
// stack: the sanitiser is bundled with Bun and loaded into a blank page.
//   bun scripts/checks/sanitizer-blockwise.ts [--docs N] [--webkit]
// Run it after changing sanitizeHtml.ts (its hooks, options or the
// blockwise split) or bumping DOMPurify.
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium, webkit } from 'playwright'

const root = join(import.meta.dir, '../..')
const docsAt = process.argv.indexOf('--docs')
const docs = docsAt > 0 ? Number(process.argv[docsAt + 1]) : 3000
const engines = process.argv.includes('--webkit') ? [chromium, webkit] : [chromium]

const dir = mkdtempSync(join(tmpdir(), 'sanitizer-blockwise-'))
const entry = join(dir, 'entry.ts')
writeFileSync(entry, `import { sanitizeRenderedHtml } from '${join(root, 'app/utils/markdown/sanitizeHtml.ts')}'
Reflect.set(globalThis, 'blockwise', (h: string) => sanitizeRenderedHtml(h, 0))
Reflect.set(globalThis, 'whole', (h: string) => sanitizeRenderedHtml(h, Number.POSITIVE_INFINITY))
`)
const built = await Bun.build({ entrypoints: [entry], target: 'browser', outdir: dir, naming: 'bundle.js' })
if (!built.success) throw new AggregateError(built.logs, 'bundle failed')

const X = 'window.pwned=(window.pwned||0)+1'
// Known mXSS and parser-confusion shapes, each also padded into a large document.
const payloads = [
  `<img src=x onerror="${X}">`,
  `<svg></p><style><a id="</style><img src=1 onerror="${X}">">`,
  `<math><mtext><table><mglyph><style><img src=x onerror="${X}">`,
  `<form><math><mtext></form><form><mglyph><style></math><img src onerror="${X}">`,
  `<math><mtext><h1><a><h6></a></h6><mglyph><svg><mtext><style><a title="</style><img src onerror='${X}'>"></style></h1>`,
  `<svg><![CDATA[</svg><img src=x onerror="${X}">]]></svg>`,
  `<math><annotation-xml encoding="text/html"><img src=x onerror="${X}"></annotation-xml></math>`,
  `<math><mi><malignmark><img src=x onerror="${X}"></malignmark></mi></math>`,
  `<table><svg><p><img src=x onerror="${X}"></p></svg></table>`,
  `<table><math><mi><img src=x onerror="${X}">`,
  '<table><tr><td>a',
  '<a href="x"><p>one</p><p>two</p>',
  '<b><p>one</p><p>two',
  `<!-- --!><img src=x onerror="${X}">-->`,
  `<a href="jav&#x09;ascript:${X}">k</a>`,
  `<span class="katex-html"><svg viewBox="0 0 1 1"><path d="M0"/><foreignObject><img src=x onerror="${X}"></foreignObject><animate onbegin="${X}"/></svg></span>`,
  `<listing><img src=x onerror="${X}"></listing><frameset onload="${X}">`,
  `<noscript><p title="</noscript><img src=x onerror=${X}>"></noscript>`,
  `<math><mtext><svg><p><img src=x onerror="${X}">`,
  '<div>'.repeat(600) + `<svg><p><img src=x onerror="${X}">` + '</div>'.repeat(600),
  `<p>a</p></body><body onload="${X}"><p>b</p>`,
  `</p><p title="</p><img src=x onerror='${X}'>">t</p>`,
  '<p title="unterminated'
]

let failed = false
for (const engine of engines) {
  const browser = await engine.launch()
  const page = await browser.newPage()
  await page.setContent('<!doctype html><html><body><div id=t></div></body></html>')
  await page.addScriptTag({ path: join(dir, 'bundle.js') })
  const result = await page.evaluate(async ({ payloads, docs, X }) => {
    const filler = `<p>${'lorem ipsum '.repeat(10)}</p>\n`
    const pad = filler.repeat(Math.ceil(21000 / filler.length))
    const tags = ['a', 'b', 'p', 'div', 'span', 'table', 'tbody', 'tr', 'td', 'caption', 'svg', 'math', 'mtext', 'mi', 'mglyph', 'malignmark', 'annotation-xml', 'foreignObject', 'desc', 'path', 'form', 'li', 'ul', 'h1', 'pre', 'img', 'br', 'input', 'body', 'listing', 'image', 'font', 'nobr', 'button', 'em', 'code', 'x-y']
    const attrs = [' class="katex-html"', ' href="javascript:x()"', ` onerror="${X}"`, ' encoding="text/html"', ' style="color:red"', ' d="M0"', ' id="x"', '']
    const texts = ['x', '<', '&lt;img&gt;', '&nbsp;', ' ', '\u00A0', '-->', '<!--c-->', ']]>']
    let seed = 12345
    const rnd = (n: number): number => {
      seed = (seed * 1103515245 + 12345) & 0x7FFFFFFF
      return seed % n
    }
    const gen = (d: number): string => {
      let s = ''
      for (let j = 1 + rnd(5); j > 0; j--) {
        if (rnd(10) < 3 || d > 7) s += texts[rnd(texts.length)]
        else {
          const tag = tags[rnd(tags.length)]
          s += `<${tag}${attrs[rnd(attrs.length)]}>${gen(d + 1)}${rnd(4) ? `</${tag}>` : ''}`
        }
      }
      return s
    }
    type Sanitize = (html: string) => string
    const whole = Reflect.get(globalThis, 'whole') as Sanitize
    const blockwise = Reflect.get(globalThis, 'blockwise') as Sanitize
    const t = document.getElementById('t')
    if (!t) throw new Error('no target')
    const differ: string[] = []
    const check = async (doc: string): Promise<void> => {
      const w = whole(doc)
      const b = blockwise(doc)
      if (w !== b) differ.push(doc.slice(0, 300))
      t.innerHTML = b
      t.innerHTML = w
    }
    Reflect.set(globalThis, 'pwned', 0)
    for (const p of payloads) {
      await check(p)
      await check(`${pad}${p}\n${pad}`)
    }
    for (let n = 0; n < docs; n++) await check(gen(0) + gen(0) + gen(0))
    t.innerHTML = ''
    await new Promise(r => setTimeout(r, 300))
    return { differ, fired: Number(Reflect.get(globalThis, 'pwned')) }
  }, { payloads, docs, X })
  console.log(`${engine.name()}: ${payloads.length * 2 + docs} documents, ${result.differ.length} differ, ${result.fired} handlers ran`)
  for (const doc of result.differ.slice(0, 5)) console.log(`  differs: ${doc}`)
  if (result.differ.length || result.fired) failed = true
  await browser.close()
}
rmSync(dir, { recursive: true, force: true })
process.exit(failed ? 1 : 0)

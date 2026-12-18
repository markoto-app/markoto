import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'

// Static contract of the preview / print iframe bootstrap
// (app/composables/preview/pagedPreviewIframe.html). The document runs sandboxed in
// an OPAQUE origin (no allow-same-origin) and inherits the app's nonce-based
// CSP, so it must:
//   - talk to the parent only via postMessage, to the parent's exact origin,
//     and accept messages only from window.parent with that origin;
//   - never reach into window.parent's DOM (it would throw anyway);
//   - carry the CSP nonce on every inline script and use no inline event
//     handlers (no 'unsafe-inline' in script-src);
//   - load every vendored asset with SRI + crossorigin=anonymous.
// The substitution itself (buildPreviewSrcdoc) is covered in
// tests/nuxt/previewFrame.test.ts.
//
// Loaded via readFileSync (not `?raw`) so this stays a plain unit test.
const BOOTSTRAP_HTML = readFileSync(
  fileURLToPath(new URL('../../../app/composables/preview/pagedPreviewIframe.html', import.meta.url)),
  'utf8'
)
const WITHOUT_COMMENT = BOOTSTRAP_HTML.replace(/<!--[\s\S]*?-->/, '')

const PLACEHOLDERS = [
  '__CSP_NONCE__',
  '__PARENT_ORIGIN__',
  '__INITIAL_DARK__',
  '__PAGEDJS_POLYFILL_URL__',
  '__PAGEDJS_POLYFILL_SRI__',
  '__KATEX_CSS_URL__',
  '__KATEX_CSS_SRI__',
  '__MERMAID_URL__',
  '__MERMAID_SRI__',
  '__PAGED_HANDLERS_SCRIPT__',
  '__PREVIEW_ZOOM_SCRIPT__',
  '__INCREMENTAL_PAGINATION_SCRIPT__'
]

describe('pagedPreviewIframe.html', () => {
  it('uses each placeholder at a real usage site and no unknown ones', () => {
    for (const p of PLACEHOLDERS) expect(WITHOUT_COMMENT, p).toContain(p)
    const used = new Set(WITHOUT_COMMENT.match(/__[A-Z_]+__/g) ?? [])
    expect([...used].sort()).toEqual([...PLACEHOLDERS].sort())
  })

  it('carries the CSP nonce on every inline script and has no inline handlers', () => {
    // Real tags start a line; `<script>` inside JS comments is prose.
    const scripts = WITHOUT_COMMENT.match(/^<script\b[^>]*>/gm) ?? []
    expect(scripts.length).toBeGreaterThan(0)
    for (const tag of scripts) {
      if (tag.includes(' src=')) continue
      expect(tag).toContain('nonce="__CSP_NONCE__"')
    }
    // on*="…" attributes run only with 'unsafe-inline', the CSP has none.
    expect(WITHOUT_COMMENT).not.toMatch(/<[a-z]+[^>]*\son[a-z]+=/i)
  })

  it('never touches the parent document (opaque origin)', () => {
    expect(WITHOUT_COMMENT).not.toMatch(/window\.parent\.document|parent\.document/)
    expect(WITHOUT_COMMENT).not.toContain('__renderDoc')
  })

  it('posts to the parent origin only and checks the sender of incoming messages', () => {
    // Every postMessage goes through toParent(), which targets PARENT_ORIGIN.
    const posts = WITHOUT_COMMENT.match(/postMessage\([^)]*\)/g) ?? []
    expect(posts).toEqual(['postMessage(msg, PARENT_ORIGIN)'])
    expect(WITHOUT_COMMENT).toContain('e.source !== window.parent || e.origin !== PARENT_ORIGIN')
  })

  it('loads the vendored assets with SRI in CORS mode', () => {
    const pagedjs = WITHOUT_COMMENT.match(/<script\s+src="__PAGEDJS_POLYFILL_URL__"[^>]*>/)?.[0] ?? ''
    expect(pagedjs).toContain('integrity="__PAGEDJS_POLYFILL_SRI__"')
    expect(pagedjs).toContain('crossorigin="anonymous"')
    const katex = WITHOUT_COMMENT.match(/<link\s+rel="stylesheet"\s+href="__KATEX_CSS_URL__"[^>]*>/)?.[0] ?? ''
    expect(katex).toContain('integrity="__KATEX_CSS_SRI__"')
    expect(katex).toContain('crossorigin="anonymous"')
    // Mermaid + the highlight.js theme are injected at runtime with SRI.
    expect(WITHOUT_COMMENT).toContain('s.integrity = MERMAID_SRI')
    expect(WITHOUT_COMMENT).toContain('link.integrity = opts.hljsSri')
    expect(WITHOUT_COMMENT).not.toMatch(/\bimport\(/)
  })

  it('exposes the mount structure and the message protocol the host expects', () => {
    expect(BOOTSTRAP_HTML).toContain('id="mount"')
    expect(BOOTSTRAP_HTML).toContain('id="pending"')
    for (const type of ['iframe-ready', 'paginated', 'iframe-error', 'print-shortcut', 'print-done']) {
      expect(WITHOUT_COMMENT).toContain(`type: '${type}'`)
    }
    expect(WITHOUT_COMMENT).toContain('data.type === \'render\'')
    expect(WITHOUT_COMMENT).toContain('data.type === \'color-mode\'')
    expect(WITHOUT_COMMENT).toContain('data.type === \'zoom\'')
  })

  it('validates zoom messages and leaves pagination alone', () => {
    // The zoom engine is inlined from app/utils/preview/previewZoomFrame.ts and
    // talks to the parent through toParent() only.
    expect(WITHOUT_COMMENT).toContain('var previewZoom = (__PREVIEW_ZOOM_SCRIPT__)(toParent);')
    for (const check of ['modeOk', 'scaleOk', 'pageOk', 'typeof data.animate === \'boolean\'']) {
      expect(WITHOUT_COMMENT).toContain(check)
    }
    // Zoom is re-applied after pagination, never the other way round: no
    // zoom path calls renderDoc / previewer.preview.
    expect(WITHOUT_COMMENT).toContain('else if (msg.type === \'zoom\') previewZoom.set(msg);')
    const reapply = WITHOUT_COMMENT.indexOf('previewZoom.reapply(true);')
    expect(reapply).toBeGreaterThan(WITHOUT_COMMENT.indexOf('mount.replaceChildren('))
    // Pinch zooms the preview, not the app.
    expect(WITHOUT_COMMENT).toContain('touch-action: pan-x pan-y;')
    // Light-mode overview thumbnails keep a visible edge: a hairline sized
    // in screen pixels (divided by the zoom), not the zoomed card shadow.
    expect(WITHOUT_COMMENT).toContain('html.zoom-overview:not(.dark-preview) #mount .pagedjs_page {')
    expect(WITHOUT_COMMENT).toContain('0 0 0 calc(1px / var(--page-zoom, 1)) rgba(20, 17, 13, 0.10)')
  })

  it('scrolls to an outline heading by comparing ids inside the shown pages', () => {
    expect(WITHOUT_COMMENT).toContain('data.type === \'scroll-to-heading\'')
    expect(WITHOUT_COMMENT).toContain('data.id.length <= 512')
    expect(WITHOUT_COMMENT).toContain('else if (msg.type === \'scroll-to-heading\') scrollToHeading(msg.id);')
    const fn = WITHOUT_COMMENT.slice(WITHOUT_COMMENT.indexOf('function scrollToHeading(id)'))
    // No selector built from the message: ids are compared as strings, in #mount only.
    expect(fn.slice(0, 500)).toContain('document.getElementById(\'mount\')')
    expect(fn.slice(0, 500)).toContain('withId[i].id === id')
    expect(fn.slice(0, 500)).not.toContain('querySelector(\'#\' + id')
  })

  it('keeps print at 100 % whatever the preview zoom is', () => {
    const print = WITHOUT_COMMENT.slice(WITHOUT_COMMENT.indexOf('@media print'))
    expect(print).toContain('zoom: 1 !important;')
    expect(print).toContain('display: block !important;')
    expect(print).toContain('#mount { transform: none !important; }')
  })

  it('re-serialises mermaid SVG as XML before turning it into an <img>', () => {
    // Mermaid 11 emits HTML `<br>` inside foreignObject labels; an SVG
    // data: <img> is parsed as XML, so without this a multi-line label
    // breaks the whole diagram. Mirrors toWellFormedSvg in
    // app/utils/markdown/mermaidLoader.ts (covered in tests/dom/mermaidSvg.test.ts).
    expect(WITHOUT_COMMENT).toContain('new XMLSerializer().serializeToString(el)')
    expect(WITHOUT_COMMENT).toContain('var finished = finishMermaidSvg(rendered.svg, locale);')
  })

  it('renders mermaid with the theme config and inlines the SVGs only after pagination', () => {
    // Config = buildMermaidConfig(theme) (document font + colours); a
    // config can never lower the security level.
    expect(WITHOUT_COMMENT).toContain('cfg.securityLevel = \'antiscript\';')
    expect(WITHOUT_COMMENT).toContain('m.initialize(cfg);')
    // <img> during layout (atomic for paged.js), inline SVG only in the
    // shown copy of the pages, which every pass (full or incremental)
    // builds through shownCopy.
    expect(WITHOUT_COMMENT).toMatch(/function shownCopy\(node\) \{\s*var copy = node\.cloneNode\(true\);\s*inlineMermaidSvgs\(copy\);/)
    expect(WITHOUT_COMMENT).toContain('mount.replaceChildren(shownCopy(laidOut));')
    expect(WITHOUT_COMMENT).toContain('pager.syncMirror(shown, result, shownCopy);')
    for (const field of ['mermaidConfig', 'locale']) expect(WITHOUT_COMMENT).toContain('\'' + field + '\'')
  })

  it('keeps CSS counters flowing across the shown pages', () => {
    // content-visibility (and contain: style) scopes counters to each page:
    // heading numbers and caption numbers restart on every page on screen.
    expect(WITHOUT_COMMENT).not.toMatch(/content-visibility|contain:\s*(style|strict|content)/)
  })

  it('runs a full pass for print and when the pager cannot update the shown pages', () => {
    expect(WITHOUT_COMMENT).toContain('var total = opts.print ? null : await incrementalPass(html, key, mount);')
    expect(WITHOUT_COMMENT).toContain('if (total === null) total = await fullPass(opts, html, key, mount, pending);')
    // Theme CSS, fonts, code theme, diagrams, locale and the width are the
    // layout key: a change to any of them needs a full pass.
    // A web font that finished loading since counts too (pages laid out with a fallback).
    expect(WITHOUT_COMMENT).toContain('[opts.themeCss, opts.fontsImport, opts.hljsUrl, opts.mermaidConfig, opts.locale, width, window.devicePixelRatio, fontLoads]')
    expect(WITHOUT_COMMENT).toContain('document.fonts.addEventListener(\'loadingdone\', function () { fontLoads++; });')
  })

  it('lets a newer render stop an incremental pass only early and never twice in a row', () => {
    expect(WITHOUT_COMMENT).toContain('var stoppable = cancelsInARow === 0;')
    expect(WITHOUT_COMMENT).toContain('return stoppable && queuedRender !== null && performance.now() - started < CANCEL_WINDOW_MS;')
  })

  it('falls back to a full pass when the incremental path throws, and shows a pass the pager could not keep', () => {
    const incremental = WITHOUT_COMMENT.slice(WITHOUT_COMMENT.indexOf('async function incrementalPass('), WITHOUT_COMMENT.indexOf('async function renderDoc('))
    expect(incremental).toMatch(/\} catch \(e\) \{[^}]*return null;/)
    expect(WITHOUT_COMMENT).toMatch(/try \{\s*pager\.adopt\(previewer, key\);\s*\} catch/)
  })

  it('caches drawn diagrams only, so a failed render is tried again', () => {
    const block = WITHOUT_COMMENT.slice(WITHOUT_COMMENT.indexOf('async function renderMermaidBlock('), WITHOUT_COMMENT.indexOf('/** Validates a parent'))
    expect(block).toMatch(/if \(entry\.error === undefined\) \{\s*mermaidCache\.set\(cacheKey, entry\);/)
    expect(block.match(/mermaidCache\.set\(/g)).toHaveLength(1)
  })

  it('loads the pagination handlers right after paged.js, as a nonced inline script', () => {
    const polyfill = BOOTSTRAP_HTML.indexOf('__PAGEDJS_POLYFILL_URL__" integrity')
    const handlers = BOOTSTRAP_HTML.indexOf('<script nonce="__CSP_NONCE__">__PAGED_HANDLERS_SCRIPT__</script>')
    expect(polyfill).toBeGreaterThan(0)
    expect(handlers).toBeGreaterThan(polyfill)
  })

  it('keeps every link inside the preview (no self-navigation of the sandboxed frame)', () => {
    expect(WITHOUT_COMMENT).toContain('closest(\'a[href]\')')
    expect(WITHOUT_COMMENT).toMatch(/if \(!a\) return;\s*e\.preventDefault\(\);/)
  })
})

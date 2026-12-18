/**
 * Parse and serialise HTML for the DOM passes of `composeFinalHtml` (TOC
 * depth, heading structure, references, captions, drop cap, markers …).
 * Each pass takes a string and returns one; run one after another they
 * would parse the whole document again and again, which on every
 * keystroke of a long document is most of the compose cost. So the tree
 * behind the last serialised string is kept: when the next pass parses
 * exactly that string, it gets the tree instead of a fresh parse (the
 * same tree a parse would give). A tree is handed out once.
 */
let last: { html: string, root: DocumentFragment } | null = null

/** The (inert) DOM of `html`. */
export function parseHtml(html: string): DocumentFragment {
  if (last && last.html === html) {
    const root = last.root
    last = null
    return root
  }
  const tpl = document.createElement('template')
  tpl.innerHTML = html
  return tpl.content
}

/** The markup of `root`; the tree is kept for the next `parseHtml` of that markup. */
export function serializeHtml(root: DocumentFragment): string {
  const wrap = document.createElement('div')
  wrap.append(root)
  const html = wrap.innerHTML
  const kept = document.createDocumentFragment()
  kept.append(...Array.from(wrap.childNodes))
  last = { html, root: kept }
  return html
}

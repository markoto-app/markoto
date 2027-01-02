import type { MarkdownIt, StateInline } from 'markdown-it'
import { parseWikilinkInner } from '~~/shared/utils/graph/extractDocLinks'

/**
 * Renders `[[Target Title]]` and `[[Target Title|Display Label]]` as
 * `<span class="markoto-wikilink">Display Label</span>`.
 *
 * By default `.markoto-wikilink` is styled to inherit body typography so
 * paged previews and PDFs stay clean and print-ready; document themes or
 * `theme.customCss` can style `.paged-doc .markoto-wikilink` when a visual
 * cue is wanted.
 *
 * Reserved markoto directives (`[[toc]]`, `[[bibliography]]`, `[[lof]]`,
 * `[[lot]]`) return false so their own block plugins handle them.
 */

const WIKILINK_CLASS = 'markoto-wikilink'

function wikilinkRule(state: StateInline, silent: boolean): boolean {
  const start = state.pos
  const max = state.posMax
  if (start + 4 > max) return false
  if (state.src.charCodeAt(start) !== 0x5B /* [ */ || state.src.charCodeAt(start + 1) !== 0x5B /* [ */) {
    return false
  }
  // Escaped `\[[...]]` is handled by markdown-it's escape rule before we run,
  // and `[[[...]]]` is ignored so nested brackets don't misparse.
  if (state.src.charCodeAt(start + 2) === 0x5B) return false

  const close = state.src.indexOf(']]', start + 2)
  if (close === -1 || close > max - 2) return false

  const inner = state.src.slice(start + 2, close)
  const parsed = parseWikilinkInner(inner)
  if (!parsed) return false

  if (!silent) {
    const token = state.push('markoto_wikilink', 'span', 0)
    token.content = parsed.displayText ?? parsed.target
  }

  state.pos = close + 2
  return true
}

export function wikilinksPlugin(md: MarkdownIt): void {
  // Run before `link` and `markoto_bracket_cite` so `[[Target]]` is claimed
  // before single-bracket rules see the inner `[`.
  md.inline.ruler.before('link', 'markoto_wikilink', wikilinkRule)
  md.renderer.rules.markoto_wikilink = (tokens, idx) => {
    const text = tokens[idx]?.content ?? ''
    return `<span class="${WIKILINK_CLASS}">${md.utils.escapeHtml(text)}</span>`
  }
}

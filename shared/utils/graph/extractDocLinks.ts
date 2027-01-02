/**
 * Pure parser for explicit document links inside Markdown:
 *   - `[[Target Title]]` and `[[Target Title|Display Label]]`
 *   - internal markoto document URLs: `[label](/d/<docId>)`
 *
 * Shared by the app, the server, and the sync server so indexing, editor
 * decorations, and preview rendering agree on every link.
 *
 * Reserved markoto directives (`[[toc]]`, `[[bibliography]]`, `[[lof]]`,
 * `[[lot]]`) and matches inside fenced code blocks, inline code spans, or
 * HTML comments are ignored.
 */

export const RESERVED_WIKILINK_DIRECTIVES = new Set([
  'toc',
  'bibliography',
  'lof',
  'lot'
])

export type ExtractedLinkType = 'wikilink' | 'doc_url'

export interface ExtractedDocLink {
  linkType: ExtractedLinkType
  /** Raw target title (for `wikilink`) or target `docId` (for `doc_url`). */
  target: string
  /** Normalized key for case-insensitive matching (`wikilink`) or exact `docId` (`doc_url`). */
  targetNorm: string
  /** Optional display label (e.g. `Label` in `[[Target|Label]]`). */
  displayText: string | null
}

/** Max length of a wikilink target title (matches `documents.title` 255 char cap). */
export const MAX_WIKILINK_TARGET_CHARS = 255

/** Normalize a wikilink target for case-insensitive matching across workspace documents. */
export function normalizeLinkTarget(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').toLowerCase()
}

/** Whether a raw wikilink target is one of markoto's reserved block directives. */
export function isReservedWikilinkDirective(rawTarget: string): boolean {
  return RESERVED_WIKILINK_DIRECTIVES.has(normalizeLinkTarget(rawTarget))
}

/**
 * Parse the inner text of `[[...]]` into target + optional display label.
 * Returns null if the target is empty, too long, contains newlines/brackets,
 * or is a reserved directive (`toc`, `bibliography`, `lof`, `lot`).
 */
export function parseWikilinkInner(inner: string): { target: string, targetNorm: string, displayText: string | null } | null {
  if (!inner || inner.includes('\n') || inner.includes('[') || inner.includes(']')) return null
  const pipeIdx = inner.indexOf('|')
  const rawTarget = (pipeIdx === -1 ? inner : inner.slice(0, pipeIdx)).trim()
  if (!rawTarget || rawTarget.length > MAX_WIKILINK_TARGET_CHARS) return null
  const targetNorm = normalizeLinkTarget(rawTarget)
  if (!targetNorm || RESERVED_WIKILINK_DIRECTIVES.has(targetNorm)) return null
  const rawLabel = pipeIdx === -1 ? null : inner.slice(pipeIdx + 1).trim()
  return {
    target: rawTarget.replace(/\s+/g, ' '),
    targetNorm,
    displayText: rawLabel && rawLabel.length > 0 ? rawLabel : null
  }
}

const FENCE_OPEN_RE = /^ {0,3}(`{3,}|~{3,})/

/** If a fenced code block starts at `i` (line start), return the index past its closing line; else -1. */
function matchFencedBlockEnd(markdown: string, i: number): number {
  const nl0 = markdown.indexOf('\n', i)
  const firstLineEnd = nl0 === -1 ? markdown.length : nl0
  const openMatch = FENCE_OPEN_RE.exec(markdown.slice(i, firstLineEnd))
  if (!openMatch?.[1]) return -1
  if (nl0 === -1) return markdown.length

  const marker = openMatch[1]
  const ch = marker.charAt(0)
  let j = nl0 + 1
  while (j < markdown.length) {
    const nl = markdown.indexOf('\n', j)
    const lineEnd = nl === -1 ? markdown.length : nl
    const trimmed = markdown.slice(j, lineEnd).replace(/^ {0,3}/, '')
    j = nl === -1 ? markdown.length : nl + 1
    if (trimmed.startsWith(marker) && trimmed.replaceAll(ch, '').trim() === '') break
  }
  return j
}

/** If an inline code span starts at `i`, return the index past its closing ticks; else -1. */
function matchInlineCodeEnd(markdown: string, i: number): number {
  let ticks = 0
  while (i + ticks < markdown.length && markdown[i + ticks] === '`') ticks++
  const close = markdown.indexOf('`'.repeat(ticks), i + ticks)
  return close === -1 ? -1 : close + ticks
}

/**
 * Replace fenced code blocks, HTML comments, and inline code spans with spaces
 * so regex scanning never matches code examples or commented-out links.
 */
function maskNonProse(markdown: string): string {
  let out = ''
  const len = markdown.length
  let i = 0
  let atLineStart = true

  while (i < len) {
    const fenceEnd = atLineStart ? matchFencedBlockEnd(markdown, i) : -1
    if (fenceEnd !== -1) {
      out += ' '.repeat(fenceEnd - i)
      i = fenceEnd
      atLineStart = true
      continue
    }

    if (markdown.startsWith('<!--', i)) {
      const end = markdown.indexOf('-->', i + 4)
      const next = end === -1 ? len : end + 3
      out += ' '.repeat(next - i)
      i = next
      atLineStart = false
      continue
    }

    if (markdown[i] === '`') {
      const codeEnd = matchInlineCodeEnd(markdown, i)
      if (codeEnd !== -1) {
        out += ' '.repeat(codeEnd - i)
        i = codeEnd
        atLineStart = false
        continue
      }
    }

    const c = markdown.charAt(i)
    out += c
    atLineStart = c === '\n'
    i++
  }

  return out
}

const WIKILINK_RE = /(?<!\\)\[\[([^[\]\n]{1,300})\]\]/g
const DOC_URL_RE = /\[[^\]\n]{0,200}\]\(\/d\/([A-Za-z0-9_-]{6,64})(?:[?#][^)\s]{0,200})?\)/g

/**
 * Extract all unique explicit document links from Markdown text.
 * Deduplicates by `(linkType, targetNorm)` while preserving first-seen order.
 */
export function extractDocLinks(markdown: string): ExtractedDocLink[] {
  if (!markdown) return []
  const masked = maskNonProse(markdown)
  const seen = new Set<string>()
  const results: ExtractedDocLink[] = []

  for (const m of masked.matchAll(WIKILINK_RE)) {
    const inner = m[1]
    if (!inner) continue
    const parsed = parseWikilinkInner(inner)
    if (!parsed) continue
    const key = `wikilink:${parsed.targetNorm}`
    if (seen.has(key)) continue
    seen.add(key)
    results.push({
      linkType: 'wikilink',
      target: parsed.target,
      targetNorm: parsed.targetNorm,
      displayText: parsed.displayText
    })
  }

  for (const m of masked.matchAll(DOC_URL_RE)) {
    const docId = m[1]
    if (!docId) continue
    const key = `doc_url:${docId}`
    if (seen.has(key)) continue
    seen.add(key)
    results.push({
      linkType: 'doc_url',
      target: docId,
      targetNorm: docId,
      displayText: null
    })
  }

  return results
}

import type { Completion, CompletionContext, CompletionResult } from '@codemirror/autocomplete'
import { Decoration, EditorView, hoverTooltip, ViewPlugin, type DecorationSet, type Tooltip, type ViewUpdate } from '@codemirror/view'
import { RangeSetBuilder, type Extension } from '@codemirror/state'
import { normalizeLinkTarget, parseWikilinkInner } from '~~/shared/utils/graph/extractDocLinks'
import type { DocumentEntityMentionItem, WikilinkTarget } from '~~/shared/types/graph'

/**
 * Editor assist for workspace `[[wikilinks]]`:
 *   - `[[` autocompletion across workspace document titles (with folder detail);
 *   - subtle inline decoration marking resolved vs unresolved `[[...]]` spans;
 *   - hover tooltip with target document info + Open / Create document action;
 *   - Cmd/Ctrl+Click on a `[[wikilink]]` to jump straight to the target (or
 *     create a missing page when allowed).
 */

export interface WikilinkAssistSource {
  targets: () => readonly WikilinkTarget[]
  entities?: () => readonly DocumentEntityMentionItem[]
  currentDocId: () => string
  canCreate: () => boolean
  openDoc: (docId: string) => void
  createDoc: (title: string) => void
  labels: {
    openDoc: () => string
    createDoc: () => string
    missingPage: () => string
    rootFolder: () => string
    entityTypeLabel?: (type: string) => string
  }
}

export function wikilinkCompletionSource(src: WikilinkAssistSource) {
  return (ctx: CompletionContext): CompletionResult | null => {
    const match = ctx.matchBefore(/\[\[[^[\]\n|]{0,120}$/)
    if (!match) return null
    const targets = src.targets()
    if (targets.length === 0) return null

    const currentId = src.currentDocId()
    const after = ctx.state.sliceDoc(ctx.pos, ctx.pos + 2)
    const closing = after === ']]' ? '' : ']]'

    const options: Completion[] = []
    for (const t of targets) {
      if (t.docId === currentId) continue
      const folderDetail = t.folderName ?? src.labels.rootFolder()
      options.push({
        label: t.title,
        detail: folderDetail,
        type: 'text',
        apply: `${t.title}${closing}`
      })
      for (const alias of t.aliases ?? []) {
        options.push({
          label: alias,
          detail: `-> ${t.title}`,
          type: 'text',
          apply: `${t.title}|${alias}${closing}`
        })
      }
    }

    if (options.length === 0) return null
    return {
      from: match.from + 2,
      options,
      validFor: /^[^[\]\n|]*$/
    }
  }
}

interface WikilinkHit {
  from: number
  to: number
  target: string
  targetNorm: string
  displayText: string | null
}

function wikilinkAt(view: EditorView, pos: number): WikilinkHit | null {
  const line = view.state.doc.lineAt(pos)
  const text = line.text
  const offset = pos - line.from
  const open = text.lastIndexOf('[[', offset)
  if (open < 0) return null
  if (open > 0 && text[open - 1] === '\\') return null
  const close = text.indexOf(']]', open + 2)
  if (close < 0 || offset > close + 2) return null
  const parsed = parseWikilinkInner(text.slice(open + 2, close))
  if (!parsed) return null
  return {
    from: line.from + open,
    to: line.from + close + 2,
    target: parsed.target,
    targetNorm: parsed.targetNorm,
    displayText: parsed.displayText
  }
}

function resolveTarget(src: WikilinkAssistSource, targetNorm: string): WikilinkTarget | null {
  const currentId = src.currentDocId()
  for (const t of src.targets()) {
    if (t.docId !== currentId && normalizeLinkTarget(t.title) === targetNorm) {
      return t
    }
  }
  return null
}

const resolvedMark = Decoration.mark({ class: 'cm-wikilink cm-wikilink-resolved' })
const unresolvedMark = Decoration.mark({ class: 'cm-wikilink cm-wikilink-unresolved' })
const entityMark = Decoration.mark({ class: 'cm-entity-mention' })

const WIKILINK_SCAN_RE = /(?<!\\)\[\[([^[\]\n]+?)\]\]/g

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

interface DecorationRange {
  from: number
  to: number
  mark: Decoration
}

function collectEntityRanges(
  slice: string,
  baseOffset: number,
  entities: readonly DocumentEntityMentionItem[],
  occupied: Array<{ from: number, to: number }>
): DecorationRange[] {
  const forms: string[] = []
  for (const e of entities) {
    for (const f of e.surfaceForms) {
      if (f.length >= 2) forms.push(f)
    }
  }
  if (forms.length === 0) return []
  const uniqueForms = [...new Set(forms)].sort((a, b) => b.length - a.length).slice(0, 40)
  const re = new RegExp(`(?<![\\p{L}\\p{N}_])(${uniqueForms.map(escapeRe).join('|')})(?![\\p{L}\\p{N}_])`, 'gu')
  const out: DecorationRange[] = []
  for (const m of slice.matchAll(re)) {
    if (m.index === undefined) continue
    const start = baseOffset + m.index
    const end = start + m[0].length
    const overlaps = occupied.some(r => start < r.to && end > r.from)
    if (!overlaps) out.push({ from: start, to: end, mark: entityMark })
  }
  return out
}

function buildDecorations(view: EditorView, src: WikilinkAssistSource): DecorationSet {
  const all: DecorationRange[] = []
  const entities = src.entities?.() ?? []

  for (const { from, to } of view.visibleRanges) {
    const slice = view.state.sliceDoc(from, to)
    const occupied: Array<{ from: number, to: number }> = []
    for (const m of slice.matchAll(WIKILINK_SCAN_RE)) {
      const inner = m[1]
      if (!inner || m.index === undefined) continue
      const parsed = parseWikilinkInner(inner)
      if (!parsed) continue
      const resolved = resolveTarget(src, parsed.targetNorm)
      const start = from + m.index
      const end = start + m[0].length
      occupied.push({ from: start, to: end })
      all.push({ from: start, to: end, mark: resolved ? resolvedMark : unresolvedMark })
    }
    if (entities.length > 0) {
      all.push(...collectEntityRanges(slice, from, entities, occupied))
    }
  }

  all.sort((a, b) => a.from - b.from || a.to - b.to)
  const builder = new RangeSetBuilder<Decoration>()
  for (const r of all) builder.add(r.from, r.to, r.mark)
  return builder.finish()
}

function wikilinkDecorations(src: WikilinkAssistSource): Extension {
  return ViewPlugin.fromClass(
    class {
      decorations: DecorationSet
      constructor(view: EditorView) {
        this.decorations = buildDecorations(view, src)
      }

      update(update: ViewUpdate) {
        if (update.docChanged || update.viewportChanged) {
          this.decorations = buildDecorations(update.view, src)
        }
      }
    },
    { decorations: v => v.decorations }
  )
}

function entityAt(view: EditorView, pos: number, entities: readonly DocumentEntityMentionItem[]): { entity: DocumentEntityMentionItem, from: number, to: number } | null {
  if (entities.length === 0) return null
  const line = view.state.doc.lineAt(pos)
  const offset = pos - line.from
  for (const entity of entities) {
    for (const form of entity.surfaceForms) {
      if (form.length < 2) continue
      let idx = line.text.indexOf(form)
      while (idx !== -1) {
        if (offset >= idx && offset <= idx + form.length) {
          return { entity, from: line.from + idx, to: line.from + idx + form.length }
        }
        idx = line.text.indexOf(form, idx + 1)
      }
    }
  }
  return null
}

function buildEntityTooltipDom(src: WikilinkAssistSource, entity: DocumentEntityMentionItem): HTMLElement {
  const dom = document.createElement('div')
  dom.className = 'cm-wikilink-tooltip'

  const titleEl = document.createElement('div')
  titleEl.className = 'cm-wikilink-tooltip-title'
  titleEl.textContent = entity.canonicalName
  dom.appendChild(titleEl)

  const typeLabel = src.labels.entityTypeLabel ? src.labels.entityTypeLabel(entity.entityType) : entity.entityType
  const aliasPart = entity.aliases.length > 0 ? ` · ${entity.aliases.slice(0, 3).join(', ')}` : ''
  const metaEl = document.createElement('div')
  metaEl.className = 'cm-wikilink-tooltip-meta'
  metaEl.textContent = `${typeLabel}${aliasPart}`
  dom.appendChild(metaEl)

  if (entity.summary) {
    const sumEl = document.createElement('div')
    sumEl.className = 'cm-wikilink-tooltip-meta'
    sumEl.textContent = entity.summary
    dom.appendChild(sumEl)
  }

  if (entity.canonicalDocId) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'cm-wikilink-tooltip-action'
    btn.textContent = src.labels.openDoc()
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault()
      if (entity.canonicalDocId) src.openDoc(entity.canonicalDocId)
    })
    dom.appendChild(btn)
  } else if (src.canCreate()) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'cm-wikilink-tooltip-action'
    btn.textContent = src.labels.createDoc()
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault()
      src.createDoc(entity.canonicalName)
    })
    dom.appendChild(btn)
  }
  return dom
}

function wikilinkHover(src: WikilinkAssistSource) {
  return (view: EditorView, pos: number): Tooltip | null => {
    const hit = wikilinkAt(view, pos)
    if (!hit) {
      const entHit = entityAt(view, pos, src.entities?.() ?? [])
      if (!entHit) return null
      return {
        pos: entHit.from,
        end: entHit.to,
        above: true,
        create: () => ({ dom: buildEntityTooltipDom(src, entHit.entity) })
      }
    }
    const resolved = resolveTarget(src, hit.targetNorm)
    return {
      pos: hit.from,
      end: hit.to,
      above: true,
      create: () => {
        const dom = document.createElement('div')
        dom.className = 'cm-wikilink-tooltip'

        const titleEl = document.createElement('div')
        titleEl.className = 'cm-wikilink-tooltip-title'
        titleEl.textContent = resolved ? resolved.title : hit.target
        dom.appendChild(titleEl)

        const metaEl = document.createElement('div')
        metaEl.className = 'cm-wikilink-tooltip-meta'
        metaEl.textContent = resolved
          ? (resolved.folderName ?? src.labels.rootFolder())
          : src.labels.missingPage()
        dom.appendChild(metaEl)

        if (resolved) {
          const btn = document.createElement('button')
          btn.type = 'button'
          btn.className = 'cm-wikilink-tooltip-action'
          btn.textContent = src.labels.openDoc()
          btn.addEventListener('mousedown', (e) => {
            e.preventDefault()
            src.openDoc(resolved.docId)
          })
          dom.appendChild(btn)
        } else if (src.canCreate()) {
          const btn = document.createElement('button')
          btn.type = 'button'
          btn.className = 'cm-wikilink-tooltip-action'
          btn.textContent = src.labels.createDoc()
          btn.addEventListener('mousedown', (e) => {
            e.preventDefault()
            src.createDoc(hit.target)
          })
          dom.appendChild(btn)
        }

        return { dom }
      }
    }
  }
}

function wikilinkClickHandler(src: WikilinkAssistSource): Extension {
  return EditorView.domEventHandlers({
    mousedown: (event, view) => {
      if (!event.metaKey && !event.ctrlKey) return false
      const pos = view.posAtCoords({ x: event.clientX, y: event.clientY })
      if (pos === null) return false
      const hit = wikilinkAt(view, pos)
      if (!hit) return false
      const resolved = resolveTarget(src, hit.targetNorm)
      if (resolved) {
        event.preventDefault()
        src.openDoc(resolved.docId)
        return true
      }
      if (src.canCreate()) {
        event.preventDefault()
        src.createDoc(hit.target)
        return true
      }
      return false
    }
  })
}

const wikilinkBaseTheme = EditorView.baseTheme({
  '.cm-wikilink': {
    borderBottom: '1px solid color-mix(in srgb, currentColor 35%, transparent)',
    borderRadius: '2px'
  },
  '.cm-wikilink-unresolved': {
    borderBottomStyle: 'dashed',
    opacity: '0.8'
  },
  '.cm-entity-mention': {
    borderBottom: '1px dotted color-mix(in srgb, currentColor 32%, transparent)'
  },
  '.cm-wikilink-tooltip': {
    padding: '8px 10px',
    fontSize: '12px',
    lineHeight: '1.4',
    maxWidth: '20rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  '.cm-wikilink-tooltip-title': {
    fontWeight: '500',
    color: 'var(--ui-text)'
  },
  '.cm-wikilink-tooltip-meta': {
    fontSize: '11px',
    color: 'var(--ui-text-muted)'
  },
  '.cm-wikilink-tooltip-action': {
    alignSelf: 'flex-start',
    marginTop: '2px',
    padding: '2px 8px',
    borderRadius: '5px',
    border: '1px solid var(--ui-border)',
    backgroundColor: 'var(--ui-bg-elevated)',
    color: 'var(--ui-text)',
    fontSize: '11.5px',
    cursor: 'pointer'
  }
})

export function wikilinkAssistExtensions(src: WikilinkAssistSource): Extension {
  return [
    wikilinkBaseTheme,
    wikilinkDecorations(src),
    hoverTooltip(wikilinkHover(src), { hoverTime: 250 }),
    wikilinkClickHandler(src)
  ]
}

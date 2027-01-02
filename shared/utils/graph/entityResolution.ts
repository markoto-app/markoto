import { normalizeLinkTarget } from './extractDocLinks'
import type { GraphEntityType } from '../../types/graph'

/**
 * Pure entity-resolution and section-hashing helpers for the intelligent
 * workspace knowledge graph:
 *   1. Exact / normalized alias match
 *   2. Acronym / initialism & trigram similarity heuristics (e.g. `BESI` <-> `BE Semiconductor Industries`)
 *   3. Contextual embedding cosine similarity
 *   4. Negative-pair guard (respecting user "Split" decisions)
 */

const STOP_WORDS = new Set(['of', 'the', 'and', 'for', 'in', 'on', 'at', 'to', 'a', 'an', 'de', 'der', 'die', 'das', 'und', 'von', 'la', 'le', 'les', 'du', 'des'])

const ORG_SUFFIXES = new Set([
  'labs', 'lab', 'inc', 'gmbh', 'ag', 'llc', 'ltd', 'corp', 'corporation',
  'industries', 'technologies', 'technology', 'tech', 'systems', 'group',
  'holdings', 'co', 'company', 'sa', 'bv', 'nv', 'plc', 'sarl'
])

/** Strip trailing corporate/descriptor suffixes (e.g. "LatentSpace Labs" -> "latentspace"). */
export function stripEntitySuffixes(raw: string): string {
  const words = normalizeLinkTarget(raw).replace(/[.,]/g, '').split(' ').filter(Boolean)
  while (words.length > 1 && ORG_SUFFIXES.has(words[words.length - 1] ?? '')) {
    words.pop()
  }
  return words.join(' ')
}

/** Build a set of character trigrams for lexical similarity. */
function trigrams(s: string): Set<string> {
  const padded = `  ${s} `
  const out = new Set<string>()
  for (let i = 0; i <= padded.length - 3; i++) {
    out.add(padded.slice(i, i + 3))
  }
  return out
}

/** Dice coefficient over character trigrams in [0, 1]. */
export function trigramSimilarity(a: string, b: string): number {
  const na = normalizeLinkTarget(a)
  const nb = normalizeLinkTarget(b)
  if (!na || !nb) return 0
  if (na === nb) return 1
  const ta = trigrams(na)
  const tb = trigrams(nb)
  let shared = 0
  for (const g of ta) {
    if (tb.has(g)) shared++
  }
  return (2 * shared) / (ta.size + tb.size)
}

/**
 * Whether `short` is a plausible acronym/initialism for `long` (symmetric).
 * Handles both standard initials (`EU` <-> `European Union`) and mixed
 * prefix-acronym forms (`BESI` <-> `BE Semiconductor Industries`).
 */
export function isAcronymMatch(a: string, b: string): boolean {
  const na = normalizeLinkTarget(a)
  const nb = normalizeLinkTarget(b)
  if (!na || !nb || na === nb) return false

  const [shortStr, longStr] = na.length <= nb.length ? [na, nb] : [nb, na]
  // Acronym candidate must be a single compact token of 2-10 letters/digits.
  if (shortStr.includes(' ') || !/^[a-z0-9]{2,10}$/.test(shortStr)) return false

  const words = longStr
    .split(/[\s\-_/]+/)
    .filter(w => w.length > 0 && !STOP_WORDS.has(w))
  if (words.length < 2) return false

  // 1) Classic first-letter initials (e.g. `UN` -> `United Nations`).
  const initials = words.map(w => w.charAt(0)).join('')
  if (initials === shortStr) return true

  // 2) Greedy prefix-initials match: each word contributes 1..3 leading chars
  //    in order, covering `BESI` -> `BE` + `S`emiconductor + `I`ndustries.
  const canCover = (wi: number, si: number): boolean => {
    if (wi === words.length) return si === shortStr.length
    if (si >= shortStr.length) return false
    const w = words[wi]
    if (!w) return false
    const maxTake = Math.min(3, w.length, shortStr.length - si)
    for (let take = 1; take <= maxTake; take++) {
      if (shortStr.slice(si, si + take) === w.slice(0, take)) {
        if (canCover(wi + 1, si + take)) return true
      }
    }
    return false
  }

  return canCover(0, 0)
}

/** Cosine similarity of two equal-length float vectors, or 0 if incompatible. */
export function cosineSimilarity(a: readonly number[] | null | undefined, b: readonly number[] | null | undefined): number {
  if (!a || !b || a.length === 0 || a.length !== b.length) return 0
  let dot = 0
  let normA = 0
  let normB = 0
  for (let i = 0; i < a.length; i++) {
    const va = a[i] ?? 0
    const vb = b[i] ?? 0
    dot += va * vb
    normA += va * va
    normB += vb * vb
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB)
  return denom > 0 ? dot / denom : 0
}

export interface ExistingEntityCandidate {
  entityId: string
  canonicalName: string
  canonicalNameNorm: string
  entityType: GraphEntityType
  aliases: string[]
  embedding: number[] | null
}

export interface ResolutionDecision {
  action: 'auto_merge' | 'needs_llm' | 'create_new'
  targetEntityId: string | null
  score: number
  reason: 'exact' | 'alias_hint' | 'acronym' | 'trigram' | 'embedding' | 'none'
}

export function areTypesCompatible(a: GraphEntityType, b: GraphEntityType): boolean {
  if (a === b) return true
  // Concepts and technologies/projects occasionally shift across mentions.
  const flex = new Set<GraphEntityType>(['concept', 'technology', 'project'])
  return flex.has(a) && flex.has(b)
}

function findExactEntityMatch(
  norm: string,
  hintNorms: Set<string>,
  existing: readonly ExistingEntityCandidate[],
  isBlocked: (entityId: string) => boolean
): ResolutionDecision | null {
  for (const e of existing) {
    if (isBlocked(e.entityId)) continue
    const eNorms = new Set([e.canonicalNameNorm, ...e.aliases.map(normalizeLinkTarget)])
    for (const h of hintNorms) {
      if (eNorms.has(h)) {
        return { action: 'auto_merge', targetEntityId: e.entityId, score: 1, reason: h === norm ? 'exact' : 'alias_hint' }
      }
    }
  }
  return null
}

function scoreEntityPair(
  candidate: { name: string, embedding?: number[] | null },
  e: ExistingEntityCandidate
): ResolutionDecision {
  const namesToCheck = [e.canonicalName, ...e.aliases]
  if (namesToCheck.some(n => isAcronymMatch(candidate.name, n))) {
    return { action: 'auto_merge', targetEntityId: e.entityId, score: 0.94, reason: 'acronym' }
  }

  const candRoot = stripEntitySuffixes(candidate.name)
  if (candRoot.length >= 3 && namesToCheck.some(n => stripEntitySuffixes(n) === candRoot)) {
    return { action: 'auto_merge', targetEntityId: e.entityId, score: 0.93, reason: 'alias_hint' }
  }

  let best: ResolutionDecision = { action: 'create_new', targetEntityId: null, score: 0, reason: 'none' }
  const tri = Math.max(...namesToCheck.map(n => trigramSimilarity(candidate.name, n)))
  if (tri >= 0.88) best = { action: 'auto_merge', targetEntityId: e.entityId, score: tri, reason: 'trigram' }
  else if (tri >= 0.72) best = { action: 'needs_llm', targetEntityId: e.entityId, score: tri, reason: 'trigram' }

  const sim = cosineSimilarity(candidate.embedding, e.embedding)
  if (sim >= 0.90 && sim > best.score) best = { action: 'auto_merge', targetEntityId: e.entityId, score: sim, reason: 'embedding' }
  else if (sim >= 0.74 && sim > best.score) best = { action: 'needs_llm', targetEntityId: e.entityId, score: sim, reason: 'embedding' }
  return best
}

/**
 * 4-step deterministic + embedding resolution cascade.
 * Checks exact match -> explicit alias hints -> acronym/trigram -> embedding
 * cosine similarity, while respecting user negative pairs (`entityId:aliasNorm`).
 */
export function resolveEntityCandidate(
  candidate: {
    name: string
    entityType: GraphEntityType
    aliasHints?: string[]
    embedding?: number[] | null
  },
  existing: readonly ExistingEntityCandidate[],
  negativePairs: ReadonlySet<string>
): ResolutionDecision {
  const norm = normalizeLinkTarget(candidate.name)
  const hintNorms = new Set((candidate.aliasHints ?? []).map(normalizeLinkTarget).filter(Boolean))
  hintNorms.add(norm)

  const isBlocked = (entityId: string) => {
    for (const h of hintNorms) {
      if (negativePairs.has(`${entityId}:${h}`)) return true
    }
    return false
  }

  const exact = findExactEntityMatch(norm, hintNorms, existing, isBlocked)
  if (exact) return exact

  let best: ResolutionDecision = { action: 'create_new', targetEntityId: null, score: 0, reason: 'none' }
  for (const e of existing) {
    if (isBlocked(e.entityId) || !areTypesCompatible(candidate.entityType, e.entityType)) continue
    const scored = scoreEntityPair(candidate, e)
    if (scored.score > best.score) best = scored
    if (best.reason === 'acronym') return best
  }
  return best
}

/**
 * Split a Markdown document into heading-delimited sections with stable FNV-1a
 * hashes so incremental extraction only re-processes sections that changed.
 */
export function splitSectionsWithHashes(markdown: string): Array<{ key: string, heading: string, text: string, hash: string }> {
  const lines = markdown.split('\n')
  const sections: Array<{ heading: string, lines: string[] }> = []
  let current = { heading: '_intro', lines: [] as string[] }

  for (const line of lines) {
    const m = /^(#{1,4}) ([^\n]+)$/.exec(line)
    if (m?.[2]) {
      if (current.lines.join('\n').trim().length > 0) sections.push(current)
      current = { heading: m[2].trim().slice(0, 120), lines: [line] }
    } else {
      current.lines.push(line)
    }
  }
  if (current.lines.join('\n').trim().length > 0) sections.push(current)

  return sections.map((s, idx) => {
    const text = s.lines.join('\n').trim()
    return {
      key: `${idx}:${normalizeLinkTarget(s.heading).slice(0, 48)}`,
      heading: s.heading,
      text,
      hash: fnv1aHex(text)
    }
  })
}

function fnv1aHex(input: string): string {
  let h = 0x811C9DC5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0')
}

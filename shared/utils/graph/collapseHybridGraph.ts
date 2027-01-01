import type { GraphDocNode, GraphEdge, GraphEntityNode, GraphGhostNode } from '../../types/graph'
import { normalizeLinkTarget } from './extractDocLinks'
import { stripEntitySuffixes } from './entityResolution'

/** Normalize a title/entity name ignoring hyphens, underscores, and punctuation (e.g. `mettler-toledo` -> `mettler toledo`). */
function looseNorm(raw: string): string {
  return normalizeLinkTarget(raw.replace(/[-_/]+/g, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' '))
}

function buildDocLookup(docs: readonly GraphDocNode[]) {
  const byExact = new Map<string, string>()
  const byLoose = new Map<string, string>()
  const byRoot = new Map<string, string>()
  for (const d of docs) {
    const exact = normalizeLinkTarget(d.title)
    const loose = looseNorm(d.title)
    const root = stripEntitySuffixes(d.title)
    if (exact && !byExact.has(exact)) byExact.set(exact, d.id)
    if (loose && !byLoose.has(loose)) byLoose.set(loose, d.id)
    if (root.length >= 3 && !byRoot.has(root)) byRoot.set(root, d.id)
  }
  return { byExact, byLoose, byRoot }
}

function matchEntityToDoc(
  entity: GraphEntityNode,
  docIds: ReadonlySet<string>,
  lookup: ReturnType<typeof buildDocLookup>
): string | null {
  if (entity.canonicalDocId && docIds.has(entity.canonicalDocId)) {
    return entity.canonicalDocId
  }
  const names = [entity.canonicalName, ...entity.aliases]
  for (const n of names) {
    const exact = lookup.byExact.get(normalizeLinkTarget(n))
    if (exact) return exact
  }
  for (const n of names) {
    const loose = lookup.byLoose.get(looseNorm(n))
    if (loose) return loose
  }
  for (const n of names) {
    const root = stripEntitySuffixes(n)
    if (root.length >= 3) {
      const hit = lookup.byRoot.get(root)
      if (hit) return hit
    }
  }
  return null
}

function buildEntityLookup(entities: readonly GraphEntityNode[], remap: ReadonlyMap<string, string>) {
  const byExact = new Map<string, string>()
  const byLoose = new Map<string, string>()
  const byRoot = new Map<string, string>()
  for (const e of entities) {
    const targetId = remap.get(e.id) ?? e.id
    for (const n of [e.canonicalName, ...e.aliases]) {
      const exact = normalizeLinkTarget(n)
      const loose = looseNorm(n)
      const root = stripEntitySuffixes(n)
      if (exact && !byExact.has(exact)) byExact.set(exact, targetId)
      if (loose && !byLoose.has(loose)) byLoose.set(loose, targetId)
      if (root.length >= 3 && !byRoot.has(root)) byRoot.set(root, targetId)
    }
  }
  return { byExact, byLoose, byRoot }
}

function matchGhostTarget(
  ghost: GraphGhostNode,
  entityLookup: ReturnType<typeof buildEntityLookup>,
  docLookup: ReturnType<typeof buildDocLookup>
): string | null {
  const exact = normalizeLinkTarget(ghost.title)
  const loose = looseNorm(ghost.title)
  const root = stripEntitySuffixes(ghost.title)
  return entityLookup.byExact.get(exact)
    ?? docLookup.byExact.get(exact)
    ?? entityLookup.byLoose.get(loose)
    ?? docLookup.byLoose.get(loose)
    ?? (root.length >= 3 ? (entityLookup.byRoot.get(root) ?? docLookup.byRoot.get(root)) : undefined)
    ?? null
}

export interface CollapsedGraph {
  nodes: GraphDocNode[]
  ghostNodes: GraphGhostNode[]
  entities: GraphEntityNode[]
  edges: GraphEdge[]
}

/**
 * Deduplicate nodes in the combined Knowledge Map view so a single real-world
 * topic never appears simultaneously as a document circle, an entity diamond,
 * and an unresolved [[wikilink]] dashed circle:
 *   1. Entities matching a document collapse into that document node.
 *   2. Unresolved [[wikilink]] ghosts matching an entity or document collapse into it.
 *   3. Edges are rewritten to the surviving node ids, dropping self-loops and duplicates.
 */
export function collapseHybridGraph(input: {
  nodes: readonly GraphDocNode[]
  ghostNodes: readonly GraphGhostNode[]
  entities: readonly GraphEntityNode[]
  edges: readonly GraphEdge[]
}): CollapsedGraph {
  const docIds = new Set(input.nodes.map(n => n.id))
  const docLookup = buildDocLookup(input.nodes)
  const remap = new Map<string, string>()

  // 1. Collapse entities that correspond to an existing document.
  const keptEntities: GraphEntityNode[] = []
  for (const ent of input.entities) {
    const targetDocId = matchEntityToDoc(ent, docIds, docLookup)
    if (targetDocId) {
      remap.set(ent.id, targetDocId)
    } else {
      keptEntities.push(ent)
    }
  }

  // 2. Collapse ghosts that match any entity (kept or collapsed into a doc) or doc.
  const entityLookup = buildEntityLookup(input.entities, remap)
  const keptGhosts: GraphGhostNode[] = []
  for (const ghost of input.ghostNodes) {
    const targetId = matchGhostTarget(ghost, entityLookup, docLookup)
    if (targetId) {
      remap.set(ghost.id, targetId)
    } else {
      keptGhosts.push(ghost)
    }
  }

  // 3. Rewrite and deduplicate edges.
  const visibleIds = new Set<string>([
    ...input.nodes.map(n => n.id),
    ...keptGhosts.map(g => g.id),
    ...keptEntities.map(e => e.id)
  ])
  const seen = new Set<string>()
  const edges: GraphEdge[] = []

  for (const e of input.edges) {
    const source = remap.get(e.source) ?? e.source
    const target = remap.get(e.target) ?? e.target
    if (source === target || !visibleIds.has(source) || !visibleIds.has(target)) continue
    const key = `${source}->${target}`
    if (seen.has(key)) continue
    seen.add(key)
    edges.push({
      ...e,
      source,
      target,
      isGhost: target.startsWith('ghost:')
    })
  }

  return {
    nodes: [...input.nodes],
    ghostNodes: keptGhosts,
    entities: keptEntities,
    edges
  }
}

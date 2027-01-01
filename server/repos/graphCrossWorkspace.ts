import { normalizeLinkTarget } from '~~/shared/utils/graph/extractDocLinks'
import { areTypesCompatible, isAcronymMatch, stripEntitySuffixes } from '~~/shared/utils/graph/entityResolution'
import type {
  CrossWorkspaceBridgeEdge,
  CrossWorkspaceGraphResponse,
  CrossWorkspaceSubgraph,
  GraphEntityNode
} from '~~/shared/types/graph'
import { getWorkspace } from './workspaces'
import { getWorkspaceGraph } from './graph'
import type { UserScope, WorkspaceAccess } from './proofs'

interface EntityIndexEntry {
  workspaceId: string
  entity: GraphEntityNode
  canonNorm: string
  allNorms: Set<string>
  roots: Set<string>
}

function indexSubgraphEntities(subgraphs: readonly CrossWorkspaceSubgraph[]): EntityIndexEntry[] {
  const entries: EntityIndexEntry[] = []
  for (const sub of subgraphs) {
    for (const entity of sub.entities) {
      const canonNorm = normalizeLinkTarget(entity.canonicalName)
      const allNames = [entity.canonicalName, ...entity.aliases]
      const allNorms = new Set(allNames.map(normalizeLinkTarget).filter(Boolean))
      const roots = new Set(allNames.map(stripEntitySuffixes).filter(r => r.length >= 3))
      entries.push({ workspaceId: sub.workspaceId, entity, canonNorm, allNorms, roots })
    }
  }
  return entries
}

function matchCrossWorkspacePair(a: EntityIndexEntry, b: EntityIndexEntry): { reason: CrossWorkspaceBridgeEdge['reason'], score: number } | null {
  if (a.canonNorm && a.canonNorm === b.canonNorm) {
    return { reason: 'exact', score: 1 }
  }
  for (const n of a.allNorms) {
    if (b.allNorms.has(n)) return { reason: 'alias', score: 0.98 }
  }
  if (!areTypesCompatible(a.entity.entityType, b.entity.entityType)) return null

  const namesA = [a.entity.canonicalName, ...a.entity.aliases]
  const namesB = [b.entity.canonicalName, ...b.entity.aliases]
  if (namesA.some(na => namesB.some(nb => isAcronymMatch(na, nb)))) {
    return { reason: 'acronym', score: 0.94 }
  }
  for (const r of a.roots) {
    if (b.roots.has(r)) return { reason: 'suffix', score: 0.93 }
  }
  return null
}

/**
 * Pure query-time federation across the workspaces the caller is a member of.
 * Zero cross-tenant DB writes: revoking membership immediately removes that
 * workspace's subgraph and bridge edges from subsequent reads.
 */
export async function getCrossWorkspaceGraph(
  _self: UserScope,
  workspaceProofs: readonly WorkspaceAccess<'member'>[]
): Promise<CrossWorkspaceGraphResponse> {
  const subgraphs = await Promise.all(
    workspaceProofs.map(async (ws): Promise<CrossWorkspaceSubgraph | null> => {
      const [row, graph] = await Promise.all([
        getWorkspace(ws),
        getWorkspaceGraph(ws, { includeOrphans: true, includeGhosts: true })
      ])
      if (!row) return null
      return {
        workspaceId: ws.workspaceId,
        workspaceName: row.name,
        nodes: graph.nodes,
        ghostNodes: graph.ghostNodes,
        entities: graph.entities,
        edges: graph.edges,
        stats: graph.stats
      }
    })
  )

  const valid = subgraphs.filter((s): s is CrossWorkspaceSubgraph => s !== null)
  const indexed = indexSubgraphEntities(valid)
  const bridges: CrossWorkspaceBridgeEdge[] = []
  const seen = new Set<string>()

  for (let i = 0; i < indexed.length; i++) {
    const a = indexed[i]
    if (!a) continue
    for (let j = i + 1; j < indexed.length; j++) {
      const b = indexed[j]
      if (!b || a.workspaceId === b.workspaceId) continue
      const match = matchCrossWorkspacePair(a, b)
      if (!match) continue
      const key = `${a.entity.entityId}<->${b.entity.entityId}`
      if (seen.has(key)) continue
      seen.add(key)
      bridges.push({
        sourceWorkspaceId: a.workspaceId,
        targetWorkspaceId: b.workspaceId,
        sourceEntityId: a.entity.entityId,
        targetEntityId: b.entity.entityId,
        sourceName: a.entity.canonicalName,
        targetName: b.entity.canonicalName,
        reason: match.reason,
        score: match.score
      })
    }
  }

  return {
    workspaces: valid,
    bridges,
    stats: {
      workspaceCount: valid.length,
      docCount: valid.reduce((sum, w) => sum + w.stats.docCount, 0),
      entityCount: valid.reduce((sum, w) => sum + w.stats.entityCount, 0),
      bridgeCount: bridges.length
    }
  }
}

import type {
  GraphGapClusterItem,
  GraphGapEntityItem,
  GraphGapGhostItem,
  GraphGapOrphanItem,
  WorkspaceGraphGapsResponse,
  WorkspaceGraphResponse
} from '~~/shared/types/graph'
import { getWorkspaceGraph } from './graph'
import type { WorkspaceAccess } from './proofs'

function buildDocAdjacency(graph: WorkspaceGraphResponse, validDocIds: Set<string>): Map<string, Set<string>> {
  const adj = new Map<string, Set<string>>()
  for (const id of validDocIds) adj.set(id, new Set())

  const connect = (a: string, b: string) => {
    if (a === b || !validDocIds.has(a) || !validDocIds.has(b)) return
    adj.get(a)?.add(b)
    adj.get(b)?.add(a)
  }

  for (const e of graph.edges) {
    if (!e.isGhost) connect(e.source, e.target)
  }
  for (const ent of graph.entities) {
    const docs = ent.sourceDocIds.filter(id => validDocIds.has(id))
    for (let i = 1; i < docs.length; i++) {
      connect(docs[i - 1] ?? '', docs[i] ?? '')
    }
  }
  return adj
}

function collectCluster(startId: string, adj: Map<string, Set<string>>, visited: Set<string>): string[] {
  const queue = [startId]
  visited.add(startId)
  const comp: string[] = []
  while (queue.length > 0) {
    const cur = queue.shift()
    if (!cur) continue
    comp.push(cur)
    for (const next of adj.get(cur) ?? []) {
      if (visited.has(next)) continue
      visited.add(next)
      queue.push(next)
    }
  }
  return comp
}

function computeDocClusters(graph: WorkspaceGraphResponse): GraphGapClusterItem[] {
  const docById = new Map(graph.nodes.map(n => [n.docId, n]))
  const adj = buildDocAdjacency(graph, new Set(docById.keys()))
  const visited = new Set<string>()
  const rawClusters: string[][] = []

  for (const n of graph.nodes) {
    if (!visited.has(n.docId)) {
      rawClusters.push(collectCluster(n.docId, adj, visited))
    }
  }

  rawClusters.sort((a, b) => b.length - a.length)
  return rawClusters.map((docIds, idx) => ({
    index: idx + 1,
    size: docIds.length,
    docIds,
    sampleTitles: docIds.slice(0, 4).map(id => docById.get(id)?.title ?? id)
  }))
}

/**
 * Compute structural knowledge gaps in a workspace:
 *   - unresolved [[wikilink]] ghost targets (missing pages)
 *   - canonical entities without a dedicated canonical page
 *   - orphan documents with zero incoming/outgoing links
 *   - disconnected document clusters
 */
export async function findWorkspaceGraphGaps(ws: WorkspaceAccess<'member'>): Promise<WorkspaceGraphGapsResponse> {
  const graph = await getWorkspaceGraph(ws, { includeOrphans: true, includeGhosts: true })

  const missingPages: GraphGapGhostItem[] = [...graph.ghostNodes]
    .sort((a, b) => b.mentionCount - a.mentionCount || a.title.localeCompare(b.title))
    .map(g => ({
      id: g.id,
      title: g.title,
      titleNorm: g.titleNorm,
      mentionCount: g.mentionCount,
      sourceDocIds: g.sourceDocIds
    }))

  const unmaterializedEntities: GraphGapEntityItem[] = graph.entities
    .filter(e => !e.canonicalDocId)
    .sort((a, b) => b.mentionCount - a.mentionCount || a.canonicalName.localeCompare(b.canonicalName))
    .map(e => ({
      entityId: e.entityId,
      canonicalName: e.canonicalName,
      entityType: e.entityType,
      aliases: e.aliases,
      summary: e.summary,
      mentionCount: e.mentionCount,
      sourceDocIds: e.sourceDocIds
    }))

  const orphanDocs: GraphGapOrphanItem[] = graph.nodes
    .filter(n => n.isOrphan)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map(n => ({
      docId: n.docId,
      title: n.title,
      folderId: n.folderId,
      wordCount: n.wordCount,
      updatedAt: n.updatedAt
    }))

  const clusters = computeDocClusters(graph)

  return {
    workspaceId: ws.workspaceId,
    missingPages,
    unmaterializedEntities,
    orphanDocs,
    clusters,
    stats: {
      missingPageCount: missingPages.length,
      unmaterializedEntityCount: unmaterializedEntities.length,
      orphanCount: orphanDocs.length,
      clusterCount: clusters.length
    }
  }
}

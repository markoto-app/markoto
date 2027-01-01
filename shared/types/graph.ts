/**
 * Shared types for the workspace knowledge graph (API responses, client UI,
 * MCP tools, and AI loop handlers).
 */

export type GraphEdgeKind = 'wikilink' | 'doc_url' | 'context_link'

export interface GraphDocNode {
  id: string
  docId: string
  title: string
  folderId: string | null
  wordCount: number
  updatedAt: string
  /** Number of outgoing explicit links (resolved + ghost) + context links. */
  outgoingCount: number
  /** Number of incoming explicit links + context links from other workspace docs. */
  incomingCount: number
  isOrphan: boolean
}

export interface GraphGhostNode {
  /** Synthetic node id: `ghost:<targetTitleNorm>`. */
  id: string
  /** Original display title (from first-seen link). */
  title: string
  /** Normalized title key (lowercase, single spaces). */
  titleNorm: string
  /** Number of distinct workspace documents linking to this missing page. */
  mentionCount: number
  /** Document ids that reference this unresolved title. */
  sourceDocIds: string[]
}

export interface GraphEdge {
  source: string
  target: string
  kind: GraphEdgeKind
  /** True when target is a `ghost:<titleNorm>` node rather than an existing document. */
  isGhost: boolean
}

export interface GraphFolderSummary {
  folderId: string
  name: string
  parentId: string | null
}

export interface WorkspaceGraphStats {
  docCount: number
  linkCount: number
  contextLinkCount: number
  orphanCount: number
  ghostCount: number
}

export interface WorkspaceGraphResponse {
  workspaceId: string
  nodes: GraphDocNode[]
  ghostNodes: GraphGhostNode[]
  edges: GraphEdge[]
  folders: GraphFolderSummary[]
  stats: WorkspaceGraphStats
}

export interface DocumentGraphLinkItem {
  docId: string
  title: string
  folderId: string | null
  kind: GraphEdgeKind
}

export interface DocumentGraphGhostItem {
  id: string
  title: string
  titleNorm: string
}

export interface DocumentGraphResponse {
  docId: string
  workspaceId: string | null
  depth: 1 | 2
  nodes: GraphDocNode[]
  ghostNodes: GraphGhostNode[]
  edges: GraphEdge[]
  outgoingLinks: DocumentGraphLinkItem[]
  backlinks: DocumentGraphLinkItem[]
  contextLinks: DocumentGraphLinkItem[]
  unresolvedLinks: DocumentGraphGhostItem[]
}

export interface WikilinkTarget {
  docId: string
  title: string
  folderId: string | null
  folderName: string | null
}

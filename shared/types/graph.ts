/**
 * Shared types for the workspace knowledge graph (API responses, client UI,
 * MCP tools, and AI loop handlers).
 */

export type GraphEdgeKind = 'wikilink' | 'doc_url' | 'context_link' | 'entity_mention' | 'entity_relation'

export const GRAPH_ENTITY_TYPES = [
  'organization',
  'person',
  'project',
  'technology',
  'concept',
  'location'
] as const

export type GraphEntityType = typeof GRAPH_ENTITY_TYPES[number]

export type GraphStatus = 'inferred' | 'confirmed' | 'dismissed'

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
  /** Top entity canonical names mentioned in this document (auto-tags). */
  autoTags?: string[]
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

export interface GraphEntityNode {
  /** Synthetic node id: `entity:<entityId>`. */
  id: string
  entityId: string
  canonicalName: string
  entityType: GraphEntityType
  /** Optional custom hex/token color; null uses the default palette for `entityType`. */
  color: string | null
  aliases: string[]
  summary: string
  canonicalDocId: string | null
  mentionCount: number
  sourceDocIds: string[]
  isPinned: boolean
}

export interface GraphEdge {
  source: string
  target: string
  kind: GraphEdgeKind
  /** True when target is a `ghost:<titleNorm>` node rather than an existing document. */
  isGhost: boolean
  /** Optional typed relation label (e.g. "supplies", "leads") for `entity_relation` edges. */
  label?: string | null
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
  entityCount: number
}

export interface WorkspaceGraphResponse {
  workspaceId: string
  nodes: GraphDocNode[]
  ghostNodes: GraphGhostNode[]
  entities: GraphEntityNode[]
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

export interface DocumentEntityMentionItem {
  entityId: string
  canonicalName: string
  entityType: GraphEntityType
  aliases: string[]
  summary: string
  canonicalDocId: string | null
  surfaceForms: string[]
  mentionCount: number
  docCount: number
  isPinned: boolean
}

export interface DocumentGraphResponse {
  docId: string
  workspaceId: string | null
  depth: 1 | 2
  nodes: GraphDocNode[]
  ghostNodes: GraphGhostNode[]
  entities: GraphEntityNode[]
  edges: GraphEdge[]
  outgoingLinks: DocumentGraphLinkItem[]
  backlinks: DocumentGraphLinkItem[]
  contextLinks: DocumentGraphLinkItem[]
  unresolvedLinks: DocumentGraphGhostItem[]
  mentionedEntities: DocumentEntityMentionItem[]
}

export interface EntityMentionExcerpt {
  docId: string
  docTitle: string
  surfaceForm: string
  contextSnippet: string
  status: GraphStatus
}

export interface EntityRelationSummary {
  direction: 'outgoing' | 'incoming'
  relationLabel: string
  otherEntityId: string
  otherCanonicalName: string
  otherEntityType: GraphEntityType
}

export interface EntityDossierResponse {
  entity: GraphEntityNode
  mentions: EntityMentionExcerpt[]
  relations: EntityRelationSummary[]
}

export interface WikilinkTarget {
  docId: string
  title: string
  folderId: string | null
  folderName: string | null
  /** Optional entity aliases matched by `[[` autocomplete. */
  aliases?: string[]
  entityType?: GraphEntityType | null
}

export interface GraphGapGhostItem {
  id: string
  title: string
  titleNorm: string
  mentionCount: number
  sourceDocIds: string[]
}

export interface GraphGapEntityItem {
  entityId: string
  canonicalName: string
  entityType: GraphEntityType
  aliases: string[]
  summary: string
  mentionCount: number
  sourceDocIds: string[]
}

export interface GraphGapOrphanItem {
  docId: string
  title: string
  folderId: string | null
  wordCount: number
  updatedAt: string
}

export interface GraphGapClusterItem {
  index: number
  size: number
  docIds: string[]
  sampleTitles: string[]
}

export interface WorkspaceGraphGapsResponse {
  workspaceId: string
  missingPages: GraphGapGhostItem[]
  unmaterializedEntities: GraphGapEntityItem[]
  orphanDocs: GraphGapOrphanItem[]
  clusters: GraphGapClusterItem[]
  stats: {
    missingPageCount: number
    unmaterializedEntityCount: number
    orphanCount: number
    clusterCount: number
  }
}

export interface DraftEntityPageResponse {
  docId: string
  url: string
  title: string
  entityId: string | null
  draftedWithAi: boolean
}

export interface CrossWorkspaceBridgeEdge {
  sourceWorkspaceId: string
  targetWorkspaceId: string
  sourceEntityId: string
  targetEntityId: string
  sourceName: string
  targetName: string
  reason: 'exact' | 'alias' | 'acronym' | 'suffix'
  score: number
}

export interface CrossWorkspaceSubgraph {
  workspaceId: string
  workspaceName: string
  nodes: GraphDocNode[]
  ghostNodes: GraphGhostNode[]
  entities: GraphEntityNode[]
  edges: GraphEdge[]
  stats: WorkspaceGraphStats
}

export interface CrossWorkspaceGraphResponse {
  workspaces: CrossWorkspaceSubgraph[]
  bridges: CrossWorkspaceBridgeEdge[]
  stats: {
    workspaceCount: number
    docCount: number
    entityCount: number
    bridgeCount: number
  }
}

import { and, eq, inArray, sql } from 'drizzle-orm'
import { useDatabase } from '../db/client'
import { documents, documentShares } from '../db/schema/documents'
import { folders } from '../db/schema/folders'
import { documentLinks, graphEntities } from '../db/schema/graph'
import { fetchWorkspaceEntityLayer } from './graphEntityLayer'
import { workspaceMembers } from '../db/schema/workspaces'
import { extractDocLinks, normalizeLinkTarget } from '~~/shared/utils/graph/extractDocLinks'
import type {
  DocumentEntityMentionItem,
  DocumentGraphGhostItem,
  DocumentGraphLinkItem,
  DocumentGraphResponse,
  GraphDocNode,
  GraphEdge,
  GraphEntityNode,
  GraphFolderSummary,
  GraphGhostNode,
  WikilinkTarget,
  WorkspaceGraphResponse
} from '~~/shared/types/graph'
import { proofUserId, type DocAccess, type SystemActor, type WorkspaceAccess } from './proofs'

const GHOST_PREFIX = 'ghost:'

function ghostNodeId(titleNorm: string): string {
  return `${GHOST_PREFIX}${titleNorm}`
}

interface RawLinkRow {
  sourceDocId: string
  targetTitle: string
  targetTitleNorm: string
  targetDocId: string | null
  linkType: 'wikilink' | 'doc_url'
}

interface RawDocRow {
  docId: string
  title: string
  folderId: string | null
  wordCount: number | null
  updatedAt: Date
}

/**
 * Replace outgoing explicit links for one workspace document and reconcile
 * incoming wikilink targets for its title. No-op for personal / anonymous docs.
 */
export async function syncDocumentLinks(
  doc: DocAccess<'write'>,
  input: { title?: string, body: string, yjsId: number | null }
): Promise<void> {
  const db = useDatabase()
  const row = (await db.select({
    workspaceId: documents.workspaceId,
    title: documents.title
  }).from(documents).where(eq(documents.docId, doc.docId)).limit(1))[0]

  if (!row?.workspaceId) return
  const workspaceId = row.workspaceId

  if (input.yjsId !== null) {
    const existing = await db.execute<{ max_yjs_id: string | null }>(sql`
      SELECT MAX(yjs_id)::text AS max_yjs_id
      FROM document_links
      WHERE source_doc_id = ${doc.docId}
    `)
    const maxYjsId = existing.rows[0]?.max_yjs_id
    if (maxYjsId !== null && maxYjsId !== undefined && Number(maxYjsId) > input.yjsId) {
      return
    }
  }

  const links = extractDocLinks(input.body)
  await db.delete(documentLinks).where(eq(documentLinks.sourceDocId, doc.docId))

  if (links.length > 0) {
    const values = sql.join(
      links.map(l => sql`(${l.target}::text, ${l.targetNorm}::text, ${l.linkType}::text)`),
      sql`, `
    )
    await db.execute(sql`
      INSERT INTO document_links (workspace_id, source_doc_id, target_title, target_title_norm, target_doc_id, link_type, yjs_id, updated_at)
      SELECT
        ${workspaceId}::text,
        ${doc.docId}::text,
        u.target_title,
        u.target_title_norm,
        CASE
          WHEN u.link_type = 'doc_url' THEN (
            SELECT d.doc_id FROM documents d
            WHERE d.workspace_id = ${workspaceId} AND d.doc_id = u.target_title AND d.doc_id <> ${doc.docId}
            LIMIT 1
          )
          ELSE (
            SELECT d.doc_id FROM documents d
            WHERE d.workspace_id = ${workspaceId}
              AND lower(regexp_replace(btrim(d.title), '\s+', ' ', 'g')) = u.target_title_norm
              AND d.doc_id <> ${doc.docId}
            ORDER BY d.updated_at DESC, d.id ASC
            LIMIT 1
          )
        END,
        u.link_type,
        ${input.yjsId}::bigint,
        now()
      FROM (VALUES ${values}) AS u(target_title, target_title_norm, link_type)
    `)
  }

  await reconcileIncomingLinksForDoc(doc, workspaceId, (input.title ?? row.title).trim())
}

/**
 * Re-resolve incoming wikilinks in the document's workspace after a create or
 * rename: links whose `target_title_norm` now matches this document become
 * resolved, and links pointing here under an old title re-resolve or turn back
 * into ghost links.
 */
export async function reconcileWorkspaceLinksForDoc(doc: DocAccess<'write'>, newTitle?: string): Promise<void> {
  const db = useDatabase()
  const row = (await db.select({
    workspaceId: documents.workspaceId,
    title: documents.title
  }).from(documents).where(eq(documents.docId, doc.docId)).limit(1))[0]
  if (!row?.workspaceId) return
  await reconcileIncomingLinksForDoc(doc, row.workspaceId, (newTitle ?? row.title).trim())
}

async function reconcileIncomingLinksForDoc(doc: DocAccess<'write'>, workspaceId: string, title: string): Promise<void> {
  if (!title) return
  const db = useDatabase()
  const titleNorm = normalizeLinkTarget(title)
  await db.execute(sql`
    UPDATE document_links
    SET target_doc_id = ${doc.docId}, updated_at = now()
    WHERE workspace_id = ${workspaceId}
      AND link_type = 'wikilink'
      AND target_doc_id IS NULL
      AND target_title_norm = ${titleNorm}
      AND source_doc_id <> ${doc.docId}
  `)
  await db.execute(sql`
    UPDATE document_links
    SET target_doc_id = (
      SELECT d.doc_id FROM documents d
      WHERE d.workspace_id = ${workspaceId}
        AND lower(regexp_replace(btrim(d.title), '\s+', ' ', 'g')) = document_links.target_title_norm
        AND d.doc_id <> document_links.source_doc_id
      ORDER BY d.updated_at DESC, d.id ASC
      LIMIT 1
    ), updated_at = now()
    WHERE workspace_id = ${workspaceId}
      AND link_type = 'wikilink'
      AND target_doc_id = ${doc.docId}
      AND target_title_norm <> ${titleNorm}
  `)
}

/**
 * Manually resolve an unresolved ghost wikilink title (e.g. `[[LatentSpace]]`)
 * to an existing workspace document (e.g. `LatentSpace Labs`), updating all
 * matching `document_links` rows in that workspace.
 */
export async function resolveGhostLinkToDoc(
  ws: WorkspaceAccess<'editor'>,
  targetTitleNorm: string,
  targetDocId: string
): Promise<{ updatedLinks: number }> {
  const db = useDatabase()
  const doc = (await db.select({ docId: documents.docId })
    .from(documents)
    .where(and(eq(documents.workspaceId, ws.workspaceId), eq(documents.docId, targetDocId)))
    .limit(1))[0]
  if (!doc) return { updatedLinks: 0 }

  const res = await db.execute(sql`
    UPDATE document_links
    SET target_doc_id = ${targetDocId}, updated_at = now()
    WHERE workspace_id = ${ws.workspaceId}
      AND link_type = 'wikilink'
      AND target_title_norm = ${normalizeLinkTarget(targetTitleNorm)}
      AND source_doc_id <> ${targetDocId}
  `)
  return { updatedLinks: res.rowCount ?? 0 }
}

/**
 * Find workspace documents in `document_search` whose `document_links` are
 * missing or behind `document_search.yjs_id`. Used by the backfill sweeper so
 * links stay current even if a sync-server store missed a write.
 */
export async function listUnindexedLinkDocs(_by: SystemActor, limit: number): Promise<Array<{ docId: string, title: string, body: string, yjsId: number | null }>> {
  const result = await useDatabase().execute<{ doc_id: string, title: string, body: string, yjs_id: string | null }>(sql`
    SELECT d.doc_id, s.title, s.body, s.yjs_id::text AS yjs_id
    FROM documents d
    JOIN document_search s ON s.doc_id = d.doc_id
    WHERE d.workspace_id IS NOT NULL
      AND (s.body LIKE '%[[%' OR s.body LIKE '%(/d/%' OR EXISTS (SELECT 1 FROM document_links dl WHERE dl.source_doc_id = d.doc_id))
      AND (
        NOT EXISTS (SELECT 1 FROM document_links dl WHERE dl.source_doc_id = d.doc_id)
        OR (s.yjs_id IS NOT NULL AND COALESCE((SELECT MAX(dl.yjs_id) FROM document_links dl WHERE dl.source_doc_id = d.doc_id), -1) < s.yjs_id)
      )
    ORDER BY d.id
    LIMIT ${limit}
  `)
  return result.rows.map(r => ({
    docId: r.doc_id,
    title: r.title,
    body: r.body,
    yjsId: r.yjs_id !== null ? Number(r.yjs_id) : null
  }))
}

/** Lightweight list of workspace documents (+ entity aliases) for `[[` autocomplete. */
export async function listWikilinkTargets(ws: WorkspaceAccess<'member'>): Promise<WikilinkTarget[]> {
  const db = useDatabase()
  const [docRows, folderRows, entityRows] = await Promise.all([
    db.select({ docId: documents.docId, title: documents.title, folderId: documents.folderId })
      .from(documents)
      .where(eq(documents.workspaceId, ws.workspaceId)),
    db.select({ folderId: folders.folderId, name: folders.name })
      .from(folders)
      .where(eq(folders.workspaceId, ws.workspaceId)),
    db.select({
      canonicalDocId: graphEntities.canonicalDocId,
      aliases: graphEntities.aliases,
      entityType: graphEntities.entityType
    }).from(graphEntities).where(eq(graphEntities.workspaceId, ws.workspaceId))
  ])

  const folderNameById = new Map(folderRows.map(f => [f.folderId, f.name]))
  const entityByDocId = new Map<string, { aliases: string[], entityType: GraphEntityNode['entityType'] }>()
  for (const e of entityRows) {
    if (e.canonicalDocId) entityByDocId.set(e.canonicalDocId, { aliases: e.aliases, entityType: e.entityType })
  }

  return docRows
    .map((d): WikilinkTarget => {
      const ent = entityByDocId.get(d.docId)
      return {
        docId: d.docId,
        title: d.title,
        folderId: d.folderId,
        folderName: d.folderId ? (folderNameById.get(d.folderId) ?? null) : null,
        ...(ent ? { aliases: ent.aliases, entityType: ent.entityType } : {})
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title))
}

export interface WorkspaceGraphOptions {
  folderId?: string | null
  includeOrphans?: boolean
  includeGhosts?: boolean
}

function collectSubtreeFolderIds(allFolders: GraphFolderSummary[], rootFolderId: string): Set<string> {
  const childrenByParent = new Map<string, string[]>()
  for (const f of allFolders) {
    if (!f.parentId) continue
    const list = childrenByParent.get(f.parentId) ?? []
    list.push(f.folderId)
    childrenByParent.set(f.parentId, list)
  }
  const visited = new Set<string>([rootFolderId])
  const queue = [rootFolderId]
  while (queue.length > 0) {
    const cur = queue.shift()
    if (!cur) continue
    for (const child of childrenByParent.get(cur) ?? []) {
      if (!visited.has(child)) {
        visited.add(child)
        queue.push(child)
      }
    }
  }
  return visited
}

function toGraphDocNodes(rows: RawDocRow[], outgoing: Map<string, number>, incoming: Map<string, number>): GraphDocNode[] {
  return rows.map((d) => {
    const out = outgoing.get(d.docId) ?? 0
    const inc = incoming.get(d.docId) ?? 0
    return {
      id: d.docId,
      docId: d.docId,
      title: d.title,
      folderId: d.folderId,
      wordCount: d.wordCount ?? 0,
      updatedAt: d.updatedAt.toISOString(),
      outgoingCount: out,
      incomingCount: inc,
      isOrphan: out === 0 && inc === 0
    }
  })
}

function recordGhostEntry(
  ghostMap: Map<string, { title: string, titleNorm: string, sourceDocIds: Set<string> }>,
  l: RawLinkRow
): string {
  const g = ghostMap.get(l.targetTitleNorm) ?? { title: l.targetTitle, titleNorm: l.targetTitleNorm, sourceDocIds: new Set<string>() }
  g.sourceDocIds.add(l.sourceDocId)
  ghostMap.set(l.targetTitleNorm, g)
  return ghostNodeId(l.targetTitleNorm)
}

function makeEdgeAccumulator() {
  const outgoingCount = new Map<string, number>()
  const incomingCount = new Map<string, number>()
  const edgeDedup = new Set<string>()
  const edges: GraphEdge[] = []

  const push = (source: string, target: string, kind: GraphEdge['kind'], isGhost: boolean): boolean => {
    const key = `${source}->${target}:${kind}`
    if (edgeDedup.has(key)) return false
    edgeDedup.add(key)
    edges.push({ source, target, kind, isGhost })
    outgoingCount.set(source, (outgoingCount.get(source) ?? 0) + 1)
    if (!isGhost) incomingCount.set(target, (incomingCount.get(target) ?? 0) + 1)
    return true
  }

  return { outgoingCount, incomingCount, edges, push }
}

function applyLinkRow(
  l: RawLinkRow,
  allowedDocIds: Set<string>,
  includeGhosts: boolean,
  acc: ReturnType<typeof makeEdgeAccumulator>,
  ghostMap: Map<string, { title: string, titleNorm: string, sourceDocIds: Set<string> }>
): number {
  if (!allowedDocIds.has(l.sourceDocId)) return 0
  if (l.targetDocId) {
    if (!allowedDocIds.has(l.targetDocId) || l.targetDocId === l.sourceDocId) return 0
    return acc.push(l.sourceDocId, l.targetDocId, l.linkType, false) ? 1 : 0
  }
  if (includeGhosts && l.linkType === 'wikilink') {
    acc.push(l.sourceDocId, recordGhostEntry(ghostMap, l), 'wikilink', true)
  }
  return 0
}

function buildWorkspaceEdgesAndGhosts(
  allowedDocIds: Set<string>,
  linkRows: RawLinkRow[],
  ctxRows: Array<{ doc_id: string, context_doc_id: string }>,
  includeGhosts: boolean
) {
  const acc = makeEdgeAccumulator()
  const ghostMap = new Map<string, { title: string, titleNorm: string, sourceDocIds: Set<string> }>()
  let linkCount = 0
  let contextLinkCount = 0

  for (const l of linkRows) {
    linkCount += applyLinkRow(l, allowedDocIds, includeGhosts, acc, ghostMap)
  }

  for (const c of ctxRows) {
    if (allowedDocIds.has(c.doc_id) && allowedDocIds.has(c.context_doc_id) && acc.push(c.doc_id, c.context_doc_id, 'context_link', false)) {
      contextLinkCount++
    }
  }

  const ghostNodes: GraphGhostNode[] = [...ghostMap.values()]
    .map(g => ({
      id: ghostNodeId(g.titleNorm),
      title: g.title,
      titleNorm: g.titleNorm,
      mentionCount: g.sourceDocIds.size,
      sourceDocIds: [...g.sourceDocIds]
    }))
    .sort((a, b) => b.mentionCount - a.mentionCount || a.title.localeCompare(b.title))

  return {
    edges: acc.edges,
    ghostNodes,
    outgoingCount: acc.outgoingCount,
    incomingCount: acc.incomingCount,
    linkCount,
    contextLinkCount
  }
}

async function fetchWorkspaceContextLinks(workspaceId: string): Promise<Array<{ doc_id: string, context_doc_id: string }>> {
  const res = await useDatabase().execute<{ doc_id: string, context_doc_id: string }>(sql`
    SELECT l.doc_id, l.context_doc_id
    FROM document_context_links l
    JOIN documents d1 ON d1.doc_id = l.doc_id
    JOIN documents d2 ON d2.doc_id = l.context_doc_id
    WHERE d1.workspace_id = ${workspaceId}
      AND d2.workspace_id = ${workspaceId}
      AND l.doc_id <> l.context_doc_id
  `)
  return res.rows
}

/**
 * Full workspace graph: documents, folders, resolved links, project-context
 * links, unresolved ghost nodes, and extracted entities + relations.
 */
export async function getWorkspaceGraph(
  ws: WorkspaceAccess<'member'>,
  opts: WorkspaceGraphOptions = {}
): Promise<WorkspaceGraphResponse> {
  const db = useDatabase()
  const includeOrphans = opts.includeOrphans ?? true
  const includeGhosts = opts.includeGhosts ?? true

  const [docRows, folderRows, linkRows, ctxRows] = await Promise.all([
    db.select({
      docId: documents.docId,
      title: documents.title,
      folderId: documents.folderId,
      wordCount: documents.wordCount,
      updatedAt: documents.updatedAt
    }).from(documents).where(eq(documents.workspaceId, ws.workspaceId)),
    db.select({
      folderId: folders.folderId,
      name: folders.name,
      parentId: folders.parentId
    }).from(folders).where(eq(folders.workspaceId, ws.workspaceId)),
    db.select({
      sourceDocId: documentLinks.sourceDocId,
      targetTitle: documentLinks.targetTitle,
      targetTitleNorm: documentLinks.targetTitleNorm,
      targetDocId: documentLinks.targetDocId,
      linkType: documentLinks.linkType
    }).from(documentLinks).where(eq(documentLinks.workspaceId, ws.workspaceId)),
    fetchWorkspaceContextLinks(ws.workspaceId)
  ])

  const folderSummaries: GraphFolderSummary[] = folderRows.map(f => ({
    folderId: f.folderId,
    name: f.name,
    parentId: f.parentId
  }))

  const allowedFolders = opts.folderId ? collectSubtreeFolderIds(folderSummaries, opts.folderId) : null
  const filteredDocs = allowedFolders
    ? docRows.filter(d => d.folderId !== null && allowedFolders.has(d.folderId))
    : docRows

  const allowedDocIds = new Set(filteredDocs.map(d => d.docId))
  const [built, entityLayer] = await Promise.all([
    Promise.resolve(buildWorkspaceEdgesAndGhosts(allowedDocIds, linkRows, ctxRows, includeGhosts)),
    fetchWorkspaceEntityLayer(ws, ws.workspaceId, allowedDocIds)
  ])
  const allNodes = toGraphDocNodes(filteredDocs, built.outgoingCount, built.incomingCount).map(n => ({
    ...n,
    autoTags: entityLayer.tagsByDoc.get(n.docId) ?? []
  }))
  const orphanCount = allNodes.filter(n => n.isOrphan).length

  return {
    workspaceId: ws.workspaceId,
    nodes: includeOrphans ? allNodes : allNodes.filter(n => !n.isOrphan),
    ghostNodes: built.ghostNodes,
    entities: entityLayer.entities,
    edges: [...built.edges, ...entityLayer.edges],
    folders: folderSummaries,
    stats: {
      docCount: allNodes.length,
      linkCount: built.linkCount,
      contextLinkCount: built.contextLinkCount,
      orphanCount,
      ghostCount: built.ghostNodes.length,
      entityCount: entityLayer.entities.length
    }
  }
}

/**
 * Determine which workspace document ids the caller may see in a local graph.
 * Returns `null` when all workspace docs are allowed, a `Set` for guests, or
 * `'denied'` for non-members / anonymous visitors.
 */
async function resolveCallerWorkspaceDocScope(doc: DocAccess<'view'>, workspaceId: string): Promise<Set<string> | null | 'denied'> {
  if (doc.actor.kind === 'system' || doc.actor.kind === 'admin') return null
  const userId = proofUserId(doc)
  if (userId === null) return 'denied'

  const db = useDatabase()
  const member = (await db.select({ role: workspaceMembers.role })
    .from(workspaceMembers)
    .where(and(eq(workspaceMembers.workspaceId, workspaceId), eq(workspaceMembers.userId, userId)))
    .limit(1))[0]
  if (!member) return 'denied'
  if (member.role !== 'guest') return null

  const shares = await db.select({ docId: documentShares.docId })
    .from(documentShares)
    .where(eq(documentShares.userId, userId))
  return new Set([doc.docId, ...shares.map(s => s.docId)])
}

function bfsNeighborhoodDocIds(
  rootDocId: string,
  depth: 1 | 2,
  linkRows: RawLinkRow[],
  ctxRows: Array<{ doc_id: string, context_doc_id: string }>,
  allowedDocIds: Set<string> | null
): Set<string> {
  const canSee = (id: string) => allowedDocIds === null || allowedDocIds.has(id)
  const adj = new Map<string, Set<string>>()
  const connect = (a: string, b: string) => {
    if (a === b || !canSee(a) || !canSee(b)) return
    const sa = adj.get(a) ?? new Set<string>()
    sa.add(b)
    adj.set(a, sa)
    const sb = adj.get(b) ?? new Set<string>()
    sb.add(a)
    adj.set(b, sb)
  }

  for (const l of linkRows) {
    if (l.targetDocId) connect(l.sourceDocId, l.targetDocId)
  }
  for (const c of ctxRows) connect(c.doc_id, c.context_doc_id)

  const visited = new Set<string>([rootDocId])
  let frontier = [rootDocId]
  for (let step = 0; step < depth; step++) {
    const next: string[] = []
    for (const cur of frontier) {
      for (const nb of adj.get(cur) ?? []) {
        if (!visited.has(nb)) {
          visited.add(nb)
          next.push(nb)
        }
      }
    }
    frontier = next
  }
  return visited
}

function toLinkItem(row: RawDocRow | undefined, kind: GraphEdge['kind']): DocumentGraphLinkItem | null {
  if (!row) return null
  return { docId: row.docId, title: row.title, folderId: row.folderId, kind }
}

function classifyLocalEdges(
  rootDocId: string,
  edges: GraphEdge[],
  docById: Map<string, RawDocRow>
) {
  const nonGhost = edges.filter(e => !e.isGhost)
  const outgoingLinks = nonGhost
    .filter(e => e.source === rootDocId && e.kind !== 'context_link')
    .map(e => toLinkItem(docById.get(e.target), e.kind))
    .filter((i): i is DocumentGraphLinkItem => i !== null)
  const contextLinks = nonGhost
    .filter(e => e.source === rootDocId && e.kind === 'context_link')
    .map(e => toLinkItem(docById.get(e.target), e.kind))
    .filter((i): i is DocumentGraphLinkItem => i !== null)
  const backlinks = nonGhost
    .filter(e => e.target === rootDocId)
    .map(e => toLinkItem(docById.get(e.source), e.kind))
    .filter((i): i is DocumentGraphLinkItem => i !== null)

  return { outgoingLinks, backlinks, contextLinks }
}

/**
 * 1-hop or 2-hop local neighborhood around a single document.
 * Strictly respects workspace membership and guest `document_shares` isolation.
 */
export async function getDocumentNeighborhood(
  doc: DocAccess<'view'>,
  opts: { depth?: 1 | 2 } = {}
): Promise<DocumentGraphResponse> {
  const depth: 1 | 2 = opts.depth === 2 ? 2 : 1
  const db = useDatabase()

  const empty: DocumentGraphResponse = {
    docId: doc.docId,
    workspaceId: null,
    depth,
    nodes: [],
    ghostNodes: [],
    entities: [],
    edges: [],
    outgoingLinks: [],
    backlinks: [],
    contextLinks: [],
    unresolvedLinks: [],
    mentionedEntities: []
  }

  const rootRow = (await db.select({ workspaceId: documents.workspaceId })
    .from(documents)
    .where(eq(documents.docId, doc.docId))
    .limit(1))[0]
  if (!rootRow?.workspaceId) return empty

  const workspaceId = rootRow.workspaceId
  const scope = await resolveCallerWorkspaceDocScope(doc, workspaceId)
  if (scope === 'denied') return empty

  const [linkRows, ctxRows] = await Promise.all([
    db.select({
      sourceDocId: documentLinks.sourceDocId,
      targetTitle: documentLinks.targetTitle,
      targetTitleNorm: documentLinks.targetTitleNorm,
      targetDocId: documentLinks.targetDocId,
      linkType: documentLinks.linkType
    }).from(documentLinks).where(eq(documentLinks.workspaceId, workspaceId)),
    fetchWorkspaceContextLinks(workspaceId)
  ])

  const visited = bfsNeighborhoodDocIds(doc.docId, depth, linkRows, ctxRows, scope)
  const docRows = await db.select({
    docId: documents.docId,
    title: documents.title,
    folderId: documents.folderId,
    wordCount: documents.wordCount,
    updatedAt: documents.updatedAt
  }).from(documents).where(and(eq(documents.workspaceId, workspaceId), inArray(documents.docId, [...visited])))

  const docById = new Map(docRows.map(d => [d.docId, d]))
  const localLinkRows = linkRows.filter(l => l.targetDocId !== null || l.sourceDocId === doc.docId)
  const built = buildWorkspaceEdgesAndGhosts(visited, localLinkRows, ctxRows, true)
  const classified = classifyLocalEdges(doc.docId, built.edges, docById)
  const unresolvedLinks: DocumentGraphGhostItem[] = built.ghostNodes.map(g => ({
    id: g.id,
    title: g.title,
    titleNorm: g.titleNorm
  }))

  const entityLayer = await fetchWorkspaceEntityLayer(doc, workspaceId, visited)
  const activeEntities = entityLayer.entities.filter(e => e.sourceDocIds.includes(doc.docId))
  const activeEntityNodeIds = new Set(activeEntities.map(e => e.id))
  const localEntityEdges = entityLayer.edges.filter(
    e => (e.kind === 'entity_mention' && e.source === doc.docId && activeEntityNodeIds.has(e.target))
      || (e.kind === 'entity_relation' && activeEntityNodeIds.has(e.source) && activeEntityNodeIds.has(e.target))
  )

  const mentionedEntities: DocumentEntityMentionItem[] = activeEntities.map(e => ({
    entityId: e.entityId,
    canonicalName: e.canonicalName,
    entityType: e.entityType,
    aliases: e.aliases,
    summary: e.summary,
    canonicalDocId: e.canonicalDocId,
    surfaceForms: [...(entityLayer.surfaceByDocEntity.get(`${doc.docId}:${e.entityId}`) ?? [])],
    mentionCount: e.mentionCount,
    docCount: e.sourceDocIds.length,
    isPinned: e.isPinned
  }))

  return {
    docId: doc.docId,
    workspaceId,
    depth,
    nodes: toGraphDocNodes(docRows, built.outgoingCount, built.incomingCount),
    ghostNodes: built.ghostNodes,
    entities: activeEntities,
    edges: [...built.edges, ...localEntityEdges],
    ...classified,
    unresolvedLinks,
    mentionedEntities
  }
}

import { and, eq, sql } from 'drizzle-orm'
import { useDatabase } from '../db/client'
import { graphEntities, graphMentions, graphRelations } from '../db/schema/graph'
import type { GraphEdge, GraphEntityNode } from '~~/shared/types/graph'
import type { DocAccess, WorkspaceAccess } from './proofs'

const ENTITY_PREFIX = 'entity:'

function entityNodeId(entityId: string): string {
  return `${ENTITY_PREFIX}${entityId}`
}

function buildEntityMentionIndex(
  mentionRows: Array<{ entityId: string, docId: string, surfaceForm: string }>,
  allowedDocIds: Set<string>,
  entityNameById: Map<string, string>
) {
  const docsByEntity = new Map<string, Set<string>>()
  const surfaceByDocEntity = new Map<string, Set<string>>()
  const tagsByDoc = new Map<string, string[]>()
  const edges: GraphEdge[] = []
  const edgeDedup = new Set<string>()

  for (const m of mentionRows) {
    if (!allowedDocIds.has(m.docId)) continue
    const dSet = docsByEntity.get(m.entityId) ?? new Set<string>()
    dSet.add(m.docId)
    docsByEntity.set(m.entityId, dSet)

    const key = `${m.docId}:${m.entityId}`
    const sf = surfaceByDocEntity.get(key) ?? new Set<string>()
    sf.add(m.surfaceForm)
    surfaceByDocEntity.set(key, sf)

    const edgeKey = `${m.docId}->${entityNodeId(m.entityId)}:entity_mention`
    if (edgeDedup.has(edgeKey)) continue
    edgeDedup.add(edgeKey)
    edges.push({ source: m.docId, target: entityNodeId(m.entityId), kind: 'entity_mention', isGhost: false })

    const name = entityNameById.get(m.entityId)
    const tags = tagsByDoc.get(m.docId) ?? []
    if (name && tags.length < 5 && !tags.includes(name)) {
      tags.push(name)
      tagsByDoc.set(m.docId, tags)
    }
  }
  return { docsByEntity, surfaceByDocEntity, tagsByDoc, edges, edgeDedup }
}

/** Build entity nodes, mention edges, relation edges, and per-doc auto-tags for accessible docs. */
export async function fetchWorkspaceEntityLayer(
  _proof: WorkspaceAccess<'member'> | DocAccess<'view'>,
  workspaceId: string,
  allowedDocIds: Set<string>
) {
  const db = useDatabase()
  const [entityRows, mentionRows, relRows] = await Promise.all([
    db.select({
      entityId: graphEntities.entityId,
      canonicalName: graphEntities.canonicalName,
      entityType: graphEntities.entityType,
      color: graphEntities.color,
      aliases: graphEntities.aliases,
      summary: graphEntities.summary,
      canonicalDocId: graphEntities.canonicalDocId,
      isPinned: graphEntities.isPinned
    }).from(graphEntities).where(eq(graphEntities.workspaceId, workspaceId)),
    db.select({
      entityId: graphMentions.entityId,
      docId: graphMentions.docId,
      surfaceForm: graphMentions.surfaceForm
    }).from(graphMentions).where(and(
      eq(graphMentions.workspaceId, workspaceId),
      sql`${graphMentions.status} <> 'dismissed'`
    )),
    db.select({
      sourceEntityId: graphRelations.sourceEntityId,
      targetEntityId: graphRelations.targetEntityId,
      relationLabel: graphRelations.relationLabel
    }).from(graphRelations).where(and(
      eq(graphRelations.workspaceId, workspaceId),
      sql`${graphRelations.status} <> 'dismissed'`
    ))
  ])

  const entityNameById = new Map(entityRows.map(e => [e.entityId, e.canonicalName]))
  const idx = buildEntityMentionIndex(mentionRows, allowedDocIds, entityNameById)

  const visibleEntityIds = new Set<string>()
  const entities: GraphEntityNode[] = []
  for (const e of entityRows) {
    const docIds = [...(idx.docsByEntity.get(e.entityId) ?? [])]
    if (docIds.length === 0 && !e.isPinned) continue
    visibleEntityIds.add(e.entityId)
    entities.push({
      id: entityNodeId(e.entityId),
      entityId: e.entityId,
      canonicalName: e.canonicalName,
      entityType: e.entityType,
      color: e.color,
      aliases: e.aliases,
      summary: e.summary,
      canonicalDocId: e.canonicalDocId && allowedDocIds.has(e.canonicalDocId) ? e.canonicalDocId : null,
      mentionCount: docIds.length,
      sourceDocIds: docIds,
      isPinned: e.isPinned
    })
  }

  for (const r of relRows) {
    if (!visibleEntityIds.has(r.sourceEntityId) || !visibleEntityIds.has(r.targetEntityId)) continue
    const key = `${entityNodeId(r.sourceEntityId)}->${entityNodeId(r.targetEntityId)}:${r.relationLabel}`
    if (idx.edgeDedup.has(key)) continue
    idx.edgeDedup.add(key)
    idx.edges.push({
      source: entityNodeId(r.sourceEntityId),
      target: entityNodeId(r.targetEntityId),
      kind: 'entity_relation',
      isGhost: false,
      label: r.relationLabel
    })
  }

  return { entities, edges: idx.edges, tagsByDoc: idx.tagsByDoc, surfaceByDocEntity: idx.surfaceByDocEntity }
}

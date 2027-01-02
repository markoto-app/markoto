import { randomUUID } from 'node:crypto'
import { and, eq, ilike, inArray, or, sql } from 'drizzle-orm'
import { useDatabase } from '../db/client'
import { documents } from '../db/schema/documents'
import { graphEntities, graphIndexState, graphMentions, graphNegativePairs, graphRelations } from '../db/schema/graph'
import { normalizeLinkTarget } from '~~/shared/utils/graph/extractDocLinks'
import type {
  EntityDossierResponse,
  EntityMentionExcerpt,
  EntityRelationSummary,
  GraphEntityNode,
  GraphEntityType
} from '~~/shared/types/graph'
import type { ExistingEntityCandidate } from '~~/shared/utils/graph/entityResolution'
import { NotFoundError } from './errors'
import type { SystemActor, WorkspaceAccess } from './proofs'

const ENTITY_PREFIX = 'entity:'

function entityNodeId(entityId: string): string {
  return `${ENTITY_PREFIX}${entityId}`
}

function dedupeAliases(canonicalName: string, aliases: readonly string[]): string[] {
  const canonNorm = normalizeLinkTarget(canonicalName)
  const seen = new Set<string>([canonNorm])
  const out: string[] = []
  for (const raw of aliases) {
    const clean = raw.trim().replace(/\s+/g, ' ')
    const norm = normalizeLinkTarget(clean)
    if (!clean || !norm || seen.has(norm)) continue
    seen.add(norm)
    out.push(clean)
  }
  return out
}

export interface UpsertEntityInput {
  entityId?: string
  canonicalName: string
  entityType?: GraphEntityType
  color?: string | null
  aliases?: string[]
  summary?: string
  canonicalDocId?: string | null
  embedding?: number[] | null
  isPinned?: boolean
}

/** List all workspace entities with their mention counts and source doc ids. */
async function listWorkspaceEntities(ws: WorkspaceAccess<'member'>): Promise<GraphEntityNode[]> {
  const db = useDatabase()
  const [entities, mentions] = await Promise.all([
    db.select({
      entityId: graphEntities.entityId,
      canonicalName: graphEntities.canonicalName,
      entityType: graphEntities.entityType,
      color: graphEntities.color,
      aliases: graphEntities.aliases,
      summary: graphEntities.summary,
      canonicalDocId: graphEntities.canonicalDocId,
      isPinned: graphEntities.isPinned
    }).from(graphEntities).where(eq(graphEntities.workspaceId, ws.workspaceId)),
    db.select({
      entityId: graphMentions.entityId,
      docId: graphMentions.docId,
      status: graphMentions.status
    }).from(graphMentions).where(and(
      eq(graphMentions.workspaceId, ws.workspaceId),
      sql`${graphMentions.status} <> 'dismissed'`
    ))
  ])

  const docsByEntity = new Map<string, Set<string>>()
  for (const m of mentions) {
    const set = docsByEntity.get(m.entityId) ?? new Set<string>()
    set.add(m.docId)
    docsByEntity.set(m.entityId, set)
  }

  return entities
    .map((e): GraphEntityNode => {
      const docIds = [...(docsByEntity.get(e.entityId) ?? [])]
      return {
        id: entityNodeId(e.entityId),
        entityId: e.entityId,
        canonicalName: e.canonicalName,
        entityType: e.entityType,
        color: e.color,
        aliases: e.aliases,
        summary: e.summary,
        canonicalDocId: e.canonicalDocId,
        mentionCount: docIds.length,
        sourceDocIds: docIds,
        isPinned: e.isPinned
      }
    })
    .sort((a, b) => b.mentionCount - a.mentionCount || a.canonicalName.localeCompare(b.canonicalName))
}

/** Search canonical entities and their aliases in a workspace. */
export async function searchWorkspaceEntities(
  ws: WorkspaceAccess<'member'>,
  query: string,
  entityType?: GraphEntityType | null
): Promise<GraphEntityNode[]> {
  const all = await listWorkspaceEntities(ws)
  const q = normalizeLinkTarget(query)
  return all.filter((e) => {
    if (entityType && e.entityType !== entityType) return false
    if (!q) return true
    if (normalizeLinkTarget(e.canonicalName).includes(q)) return true
    return e.aliases.some(a => normalizeLinkTarget(a).includes(q))
  })
}

/** Full dossier for one entity: metadata, all non-dismissed cross-document mentions, and relations. */
export async function getEntityDossier(
  ws: WorkspaceAccess<'member'>,
  entityId: string
): Promise<EntityDossierResponse> {
  const db = useDatabase()
  const row = (await db.select({
    entityId: graphEntities.entityId,
    canonicalName: graphEntities.canonicalName,
    entityType: graphEntities.entityType,
    color: graphEntities.color,
    aliases: graphEntities.aliases,
    summary: graphEntities.summary,
    canonicalDocId: graphEntities.canonicalDocId,
    isPinned: graphEntities.isPinned
  }).from(graphEntities).where(and(
    eq(graphEntities.workspaceId, ws.workspaceId),
    eq(graphEntities.entityId, entityId)
  )).limit(1))[0]

  if (!row) throw new NotFoundError(`Entity not found: ${entityId}`)

  const [mentionRows, relRows] = await Promise.all([
    db.select({
      docId: graphMentions.docId,
      docTitle: documents.title,
      surfaceForm: graphMentions.surfaceForm,
      contextSnippet: graphMentions.contextSnippet,
      status: graphMentions.status
    })
      .from(graphMentions)
      .innerJoin(documents, eq(documents.docId, graphMentions.docId))
      .where(and(
        eq(graphMentions.workspaceId, ws.workspaceId),
        eq(graphMentions.entityId, entityId),
        sql`${graphMentions.status} <> 'dismissed'`
      )),
    db.select({
      sourceEntityId: graphRelations.sourceEntityId,
      targetEntityId: graphRelations.targetEntityId,
      relationLabel: graphRelations.relationLabel
    })
      .from(graphRelations)
      .where(and(
        eq(graphRelations.workspaceId, ws.workspaceId),
        sql`${graphRelations.status} <> 'dismissed'`,
        or(eq(graphRelations.sourceEntityId, entityId), eq(graphRelations.targetEntityId, entityId))
      ))
  ])

  const otherIds = [...new Set(relRows.map(r => (r.sourceEntityId === entityId ? r.targetEntityId : r.sourceEntityId)))]
  const otherRows = otherIds.length > 0
    ? await db.select({
        entityId: graphEntities.entityId,
        canonicalName: graphEntities.canonicalName,
        entityType: graphEntities.entityType
      }).from(graphEntities).where(and(
        eq(graphEntities.workspaceId, ws.workspaceId),
        inArray(graphEntities.entityId, otherIds)
      ))
    : []
  const otherById = new Map(otherRows.map(o => [o.entityId, o]))

  const mentions: EntityMentionExcerpt[] = mentionRows.map(m => ({
    docId: m.docId,
    docTitle: m.docTitle,
    surfaceForm: m.surfaceForm,
    contextSnippet: m.contextSnippet,
    status: m.status
  }))

  const relations: EntityRelationSummary[] = relRows
    .map((r): EntityRelationSummary | null => {
      const outgoing = r.sourceEntityId === entityId
      const otherId = outgoing ? r.targetEntityId : r.sourceEntityId
      const other = otherById.get(otherId)
      if (!other) return null
      return {
        direction: outgoing ? 'outgoing' : 'incoming',
        relationLabel: r.relationLabel,
        otherEntityId: other.entityId,
        otherCanonicalName: other.canonicalName,
        otherEntityType: other.entityType
      }
    })
    .filter((r): r is EntityRelationSummary => r !== null)

  const uniqueDocIds = [...new Set(mentions.map(m => m.docId))]
  return {
    entity: {
      id: entityNodeId(row.entityId),
      entityId: row.entityId,
      canonicalName: row.canonicalName,
      entityType: row.entityType,
      color: row.color,
      aliases: row.aliases,
      summary: row.summary,
      canonicalDocId: row.canonicalDocId,
      mentionCount: uniqueDocIds.length,
      sourceDocIds: uniqueDocIds,
      isPinned: row.isPinned
    },
    mentions,
    relations
  }
}

type EntityRow = typeof graphEntities.$inferSelect

async function updateExistingEntity(
  ws: WorkspaceAccess<'editor'>,
  existing: EntityRow,
  cleanName: string,
  input: UpsertEntityInput
): Promise<GraphEntityNode> {
  const respectPin = existing.isPinned && !input.isPinned
  const nextName = respectPin ? existing.canonicalName : cleanName
  const nextType = respectPin ? existing.entityType : (input.entityType ?? existing.entityType)
  const mergedAliases = dedupeAliases(nextName, [...existing.aliases, ...(input.aliases ?? [])])
  const nextColor = input.color !== undefined ? input.color : existing.color
  const nextSummary = input.summary?.trim() ? input.summary.trim() : existing.summary
  const nextDocId = input.canonicalDocId !== undefined ? input.canonicalDocId : existing.canonicalDocId
  const nextPin = input.isPinned ?? existing.isPinned

  await useDatabase().update(graphEntities)
    .set({
      canonicalName: nextName,
      canonicalNameNorm: normalizeLinkTarget(nextName),
      entityType: nextType,
      color: nextColor,
      aliases: mergedAliases,
      summary: nextSummary,
      canonicalDocId: nextDocId,
      embedding: input.embedding !== undefined ? input.embedding : existing.embedding,
      isPinned: nextPin,
      updatedAt: new Date()
    })
    .where(and(eq(graphEntities.workspaceId, ws.workspaceId), eq(graphEntities.entityId, existing.entityId)))

  return {
    id: entityNodeId(existing.entityId),
    entityId: existing.entityId,
    canonicalName: nextName,
    entityType: nextType,
    color: nextColor,
    aliases: mergedAliases,
    summary: nextSummary,
    canonicalDocId: nextDocId,
    mentionCount: 0,
    sourceDocIds: [],
    isPinned: nextPin
  }
}

/** Create or update an entity in a workspace (editor/admin or background extraction). */
export async function upsertWorkspaceEntity(
  ws: WorkspaceAccess<'editor'>,
  input: UpsertEntityInput
): Promise<GraphEntityNode> {
  const db = useDatabase()
  const cleanName = input.canonicalName.trim().replace(/\s+/g, ' ')
  const nameNorm = normalizeLinkTarget(cleanName)

  const matchCond = input.entityId
    ? eq(graphEntities.entityId, input.entityId)
    : eq(graphEntities.canonicalNameNorm, nameNorm)
  const existing = (await db.select().from(graphEntities).where(and(
    eq(graphEntities.workspaceId, ws.workspaceId),
    matchCond
  )).limit(1))[0]

  if (existing) return updateExistingEntity(ws, existing, cleanName, input)

  const entityId = `ent_${randomUUID().replace(/-/g, '').slice(0, 12)}`
  const aliases = dedupeAliases(cleanName, input.aliases ?? [])
  const entityType = input.entityType ?? 'concept'
  const summary = (input.summary ?? '').trim()

  let canonicalDocId = input.canonicalDocId ?? null
  if (!canonicalDocId) {
    const docMatch = (await db.select({ docId: documents.docId })
      .from(documents)
      .where(and(eq(documents.workspaceId, ws.workspaceId), ilike(documents.title, cleanName)))
      .limit(1))[0]
    canonicalDocId = docMatch?.docId ?? null
  }

  await db.insert(graphEntities).values({
    entityId,
    workspaceId: ws.workspaceId,
    canonicalName: cleanName,
    canonicalNameNorm: nameNorm,
    entityType,
    color: input.color ?? null,
    aliases,
    summary,
    canonicalDocId,
    embedding: input.embedding ?? null,
    isPinned: input.isPinned ?? false
  })

  return {
    id: entityNodeId(entityId),
    entityId,
    canonicalName: cleanName,
    entityType,
    color: input.color ?? null,
    aliases,
    summary,
    canonicalDocId,
    mentionCount: 0,
    sourceDocIds: [],
    isPinned: input.isPinned ?? false
  }
}

/**
 * Merge `sourceEntityId` into `targetEntityId`: folds source's canonical name
 * and aliases onto target, repoints all mentions and relations, and deletes source.
 */
export async function mergeWorkspaceEntities(
  ws: WorkspaceAccess<'editor'>,
  sourceEntityId: string,
  targetEntityId: string
): Promise<GraphEntityNode> {
  if (sourceEntityId === targetEntityId) {
    const dossier = await getEntityDossier(ws, targetEntityId)
    return dossier.entity
  }
  const db = useDatabase()
  const rows = await db.select().from(graphEntities).where(and(
    eq(graphEntities.workspaceId, ws.workspaceId),
    inArray(graphEntities.entityId, [sourceEntityId, targetEntityId])
  ))
  const source = rows.find(r => r.entityId === sourceEntityId)
  const target = rows.find(r => r.entityId === targetEntityId)
  if (!source) throw new NotFoundError(`Entity not found: ${sourceEntityId}`)
  if (!target) throw new NotFoundError(`Entity not found: ${targetEntityId}`)

  const mergedAliases = dedupeAliases(target.canonicalName, [
    ...target.aliases,
    source.canonicalName,
    ...source.aliases
  ])

  await db.update(graphMentions)
    .set({ entityId: targetEntityId, updatedAt: new Date() })
    .where(and(eq(graphMentions.workspaceId, ws.workspaceId), eq(graphMentions.entityId, sourceEntityId)))

  await db.update(graphRelations)
    .set({ sourceEntityId: targetEntityId, updatedAt: new Date() })
    .where(and(eq(graphRelations.workspaceId, ws.workspaceId), eq(graphRelations.sourceEntityId, sourceEntityId)))

  await db.update(graphRelations)
    .set({ targetEntityId: targetEntityId, updatedAt: new Date() })
    .where(and(eq(graphRelations.workspaceId, ws.workspaceId), eq(graphRelations.targetEntityId, sourceEntityId)))

  // Remove any self-loop relations created by the merge.
  await db.delete(graphRelations).where(and(
    eq(graphRelations.workspaceId, ws.workspaceId),
    eq(graphRelations.sourceEntityId, targetEntityId),
    eq(graphRelations.targetEntityId, targetEntityId)
  ))

  await db.update(graphEntities)
    .set({
      aliases: mergedAliases,
      summary: target.summary || source.summary,
      canonicalDocId: target.canonicalDocId ?? source.canonicalDocId,
      updatedAt: new Date()
    })
    .where(and(eq(graphEntities.workspaceId, ws.workspaceId), eq(graphEntities.entityId, targetEntityId)))

  await db.delete(graphEntities).where(and(
    eq(graphEntities.workspaceId, ws.workspaceId),
    eq(graphEntities.entityId, sourceEntityId)
  ))

  return (await getEntityDossier(ws, targetEntityId)).entity
}

/**
 * Split an alias off an entity: removes it from `aliases`, records a negative
 * pair so future extractions never auto-merge it back, and creates a standalone
 * entity if `createStandalone` is true.
 */
export async function splitEntityAlias(
  ws: WorkspaceAccess<'editor'>,
  entityId: string,
  alias: string,
  createStandalone = true
): Promise<{ entity: GraphEntityNode, createdEntity: GraphEntityNode | null }> {
  const db = useDatabase()
  const row = (await db.select().from(graphEntities).where(and(
    eq(graphEntities.workspaceId, ws.workspaceId),
    eq(graphEntities.entityId, entityId)
  )).limit(1))[0]
  if (!row) throw new NotFoundError(`Entity not found: ${entityId}`)

  const aliasNorm = normalizeLinkTarget(alias)
  const remaining = row.aliases.filter(a => normalizeLinkTarget(a) !== aliasNorm)

  await db.update(graphEntities)
    .set({ aliases: remaining, updatedAt: new Date() })
    .where(and(eq(graphEntities.workspaceId, ws.workspaceId), eq(graphEntities.entityId, entityId)))

  await db.insert(graphNegativePairs).values({
    workspaceId: ws.workspaceId,
    entityId,
    rejectedAliasNorm: aliasNorm
  }).onConflictDoNothing()

  let createdEntity: GraphEntityNode | null = null
  if (createStandalone && aliasNorm) {
    createdEntity = await upsertWorkspaceEntity(ws, {
      canonicalName: alias.trim(),
      entityType: row.entityType,
      isPinned: true
    })
    // Move mentions whose surface form matches the split alias to the new entity.
    await db.execute(sql`
      UPDATE graph_mentions
      SET entity_id = ${createdEntity.entityId}, updated_at = now()
      WHERE workspace_id = ${ws.workspaceId}
        AND entity_id = ${entityId}
        AND lower(regexp_replace(btrim(surface_form), '\s+', ' ', 'g')) = ${aliasNorm}
    `)
  }

  return {
    entity: (await getEntityDossier(ws, entityId)).entity,
    createdEntity
  }
}

/** Load resolution inputs (existing entities + negative pairs) for a workspace. */
export async function loadResolutionContext(ws: WorkspaceAccess<'editor'>): Promise<{
  existing: ExistingEntityCandidate[]
  negativePairs: Set<string>
}> {
  const db = useDatabase()
  const [entities, negatives] = await Promise.all([
    db.select({
      entityId: graphEntities.entityId,
      canonicalName: graphEntities.canonicalName,
      canonicalNameNorm: graphEntities.canonicalNameNorm,
      entityType: graphEntities.entityType,
      aliases: graphEntities.aliases,
      embedding: graphEntities.embedding
    }).from(graphEntities).where(eq(graphEntities.workspaceId, ws.workspaceId)),
    db.select({
      entityId: graphNegativePairs.entityId,
      rejectedAliasNorm: graphNegativePairs.rejectedAliasNorm
    }).from(graphNegativePairs).where(eq(graphNegativePairs.workspaceId, ws.workspaceId))
  ])

  return {
    existing: entities,
    negativePairs: new Set(negatives.map(n => `${n.entityId}:${n.rejectedAliasNorm}`))
  }
}

/** Replace inferred mentions & relations for one document and update its `graph_index_state`. */
export async function replaceDocumentEntityMentions(
  ws: WorkspaceAccess<'editor'>,
  input: {
    docId: string
    yjsId: number | null
    sectionHashes: Record<string, string>
    mentions: Array<{ entityId: string, surfaceForm: string, contextSnippet: string, confidence: number }>
    relations: Array<{ sourceEntityId: string, targetEntityId: string, relationLabel: string }>
  }
): Promise<void> {
  const db = useDatabase()
  await db.delete(graphMentions).where(and(
    eq(graphMentions.workspaceId, ws.workspaceId),
    eq(graphMentions.docId, input.docId),
    eq(graphMentions.status, 'inferred')
  ))
  await db.delete(graphRelations).where(and(
    eq(graphRelations.workspaceId, ws.workspaceId),
    eq(graphRelations.docId, input.docId),
    eq(graphRelations.status, 'inferred')
  ))

  if (input.mentions.length > 0) {
    await db.insert(graphMentions).values(input.mentions.map(m => ({
      workspaceId: ws.workspaceId,
      entityId: m.entityId,
      docId: input.docId,
      surfaceForm: m.surfaceForm,
      contextSnippet: m.contextSnippet,
      confidence: m.confidence,
      status: 'inferred' as const,
      yjsId: input.yjsId
    })))
  }

  if (input.relations.length > 0) {
    await db.insert(graphRelations).values(input.relations.map(r => ({
      workspaceId: ws.workspaceId,
      sourceEntityId: r.sourceEntityId,
      targetEntityId: r.targetEntityId,
      relationLabel: r.relationLabel,
      docId: input.docId,
      weight: 1,
      status: 'inferred' as const
    })))
  }

  await db.insert(graphIndexState)
    .values({
      docId: input.docId,
      workspaceId: ws.workspaceId,
      indexedYjsId: input.yjsId,
      sectionHashes: input.sectionHashes,
      status: 'ready',
      errorMessage: null,
      updatedAt: new Date()
    })
    .onConflictDoUpdate({
      target: graphIndexState.docId,
      set: {
        indexedYjsId: input.yjsId,
        sectionHashes: input.sectionHashes,
        status: 'ready',
        errorMessage: null,
        updatedAt: new Date()
      }
    })
}

/** Read a workspace's documents with their indexed plain text for entity extraction. */
export async function listWorkspaceDocsForExtraction(
  ws: WorkspaceAccess<'editor'>,
  docIds?: readonly string[]
): Promise<Array<{ docId: string, title: string, body: string, yjsId: number | null, prevHashes: Record<string, string> }>> {
  const db = useDatabase()
  const filterSql = docIds && docIds.length > 0
    ? sql` AND d.doc_id IN (${sql.join(docIds.map(id => sql`${id}`), sql`, `)})`
    : sql``
  const res = await db.execute<{
    doc_id: string
    title: string
    body: string
    yjs_id: string | null
    section_hashes: Record<string, string> | null
  }>(sql`
    SELECT d.doc_id, COALESCE(NULLIF(s.title, ''), d.title) AS title, COALESCE(s.body, '') AS body,
           s.yjs_id::text AS yjs_id, st.section_hashes
    FROM documents d
    LEFT JOIN document_search s ON s.doc_id = d.doc_id
    LEFT JOIN graph_index_state st ON st.doc_id = d.doc_id
    WHERE d.workspace_id = ${ws.workspaceId}
      ${filterSql}
    ORDER BY d.updated_at DESC
    LIMIT 100
  `)
  return res.rows.map(r => ({
    docId: r.doc_id,
    title: r.title,
    body: r.body,
    yjsId: r.yjs_id !== null ? Number(r.yjs_id) : null,
    prevHashes: r.section_hashes ?? {}
  }))
}

/** List workspace docs whose text changed and settled > 60s ago (for background extraction). */
export async function listStaleEntityDocs(_by: SystemActor, limit: number): Promise<Array<{ docId: string, workspaceId: string }>> {
  const res = await useDatabase().execute<{ doc_id: string, workspace_id: string }>(sql`
    SELECT d.doc_id, d.workspace_id
    FROM documents d
    JOIN document_search s ON s.doc_id = d.doc_id
    LEFT JOIN graph_index_state st ON st.doc_id = d.doc_id
    WHERE d.workspace_id IS NOT NULL
      AND length(s.body) >= 40
      AND s.updated_at < now() - interval '60 seconds'
      AND (st.doc_id IS NULL OR st.indexed_yjs_id IS NULL OR (s.yjs_id IS NOT NULL AND st.indexed_yjs_id < s.yjs_id))
    ORDER BY s.updated_at ASC
    LIMIT ${limit}
  `)
  return res.rows.map(r => ({ docId: r.doc_id, workspaceId: r.workspace_id }))
}

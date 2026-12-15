import { and, desc, eq, gte, inArray, lt, lte, sql } from 'drizzle-orm'
import { activityLog, users, aiJobs, aiSessions, mcpSessions } from '../db/schema'
import { useDatabase } from '../db/client'
import type { ActivityAction, ActivityMetadata } from '~~/shared/contracts/activity'
import type { DocAccess } from './proofs'

// Activity-log repository. Append-mostly; each doc is capped to its most
// recent 500 rows. Every function takes the document's proof and queries
// its id: an activity row of another document is never reached.

// The action list and the per-action metadata shapes are the activity
// contract shared with the sync server and the client feed.
export type { ActivityAction, ActivityMetadata } from '~~/shared/contracts/activity'

export interface ActivityEntry {
  id: number
  docId: string
  userId: number | null
  userName: string | null
  action: ActivityAction
  wordCount: number | null
  linesAdded: number | null
  linesRemoved: number | null
  metadata: ActivityMetadata | null
  /**
   * Boundary `yjs_updates.id` values around the store event; the diff
   * endpoint replays both to compute a textual diff. Null for action types not
   * tied to a store event.
   */
  yjsDocIdBefore: number | null
  yjsDocIdAfter: number | null
  /**
   * Raw synthetic-principal label on the row; null for human edits. Read by
   * `enrichActivityAgentFields` to resolve the `agent*` fields.
   */
  actorPrincipal: string | null
  /**
   * Anonymous rows only: the random per-tab avatar token from the editor's
   * presence broadcast, so the feed shows the same face.
   */
  actorAvatarSeed: string | null
  /**
   * Agent kind derived from the `actorPrincipal` prefix; null for human edits
   * and older AI rows (the UI shows those as "AI Assistant" via a `userName`
   * fallback).
   */
  agentKind: 'ai' | 'mcp' | null
  /**
   * Human who initiated the agent action, resolved via
   * ai_sessions.initiator_user_id or mcp_sessions.user_id. Null for non-agent
   * rows or when the session row has been swept.
   */
  agentInitiatorUserId: number | null
  agentInitiatorName: string | null
  /**
   * MCP only: `mcp_sessions.client_name` ("Claude Desktop", "Cursor"), falling
   * back to the UA string.
   */
  agentClientName: string | null
  createdAt: Date
}

export interface AppendInput {
  // Omitted and explicit `null` are equivalent: both mean no value for this nullable column.
  userId?: number | null
  userName: string | null
  /**
   * Synthetic-principal label for agent-driven rows (`'ai:assistant:{aiSessionId}'`,
   * `'mcp:{mcpSessionId}'`), taken from the JWT userId when non-numeric. NULL
   * for human and anonymous edits. See `activity_log.actor_principal` in
   * `server/db/schema/collab.ts` for the join chain.
   */
  actorPrincipal?: string | null
  /** Anonymous rows only: the editor's awareness avatar token. */
  actorAvatarSeed?: string | null
  action: ActivityAction
  wordCount?: number | null
  linesAdded?: number | null
  linesRemoved?: number | null
  metadata?: ActivityMetadata | null
  yjsDocIdBefore?: number | null
  yjsDocIdAfter?: number | null
}

const MAX_ENTRIES_PER_DOC = 500

/**
 * Result of `appendActivity`. `inserted=false` means the partial unique index
 * `uq_activity_doc_yjsafter` swallowed the row (the cross-instance flush race);
 * most callers ignore it.
 */
export interface AppendActivityResult {
  inserted: boolean
  rowId: number | null
}

/** The column values of one row, normalised the same way for every writer. */
function activityValues(input: AppendInput) {
  return {
    userId: input.userId ?? null,
    userName: input.userName,
    actorPrincipal: input.actorPrincipal ?? null,
    actorAvatarSeed: input.actorAvatarSeed ?? null,
    action: input.action,
    wordCount: typeof input.wordCount === 'number' ? Math.round(input.wordCount) : null,
    linesAdded: typeof input.linesAdded === 'number' ? Math.max(0, Math.round(input.linesAdded)) : null,
    linesRemoved: typeof input.linesRemoved === 'number' ? Math.max(0, Math.round(input.linesRemoved)) : null,
    metadata: input.metadata ? JSON.stringify(input.metadata) : null,
    yjsDocIdBefore: typeof input.yjsDocIdBefore === 'number' ? input.yjsDocIdBefore : null,
    yjsDocIdAfter: typeof input.yjsDocIdAfter === 'number' ? input.yjsDocIdAfter : null
  }
}

export async function appendActivity(doc: DocAccess<'write'>, input: AppendInput): Promise<AppendActivityResult> {
  const db = useDatabase()
  // The conflict target only matches the partial index for rows inside it
  // (non-null `yjsDocIdAfter`, actions 'edit' / 'title.changed' /
  // 'theme.changed'); other rows insert unconditionally.
  const { metadata: _json, ...values } = activityValues(input)
  const result = await db.insert(activityLog).values({
    docId: doc.docId,
    ...values,
    metadata: input.metadata ?? null
  })
    // `where` is the index_predicate Postgres needs to infer the partial unique
    // index `uq_activity_doc_yjsafter` as arbiter; without it ON CONFLICT
    // errors because no full unique index exists.
    .onConflictDoNothing({
      target: [activityLog.docId, activityLog.yjsDocIdAfter, activityLog.action],
      where: sql`yjs_doc_id_after IS NOT NULL AND action IN ('edit', 'title.changed', 'theme.changed')`
    })
    .returning({ id: activityLog.id })

  return { inserted: result.length > 0, rowId: result[0]?.id ?? null }
}

export type RecordActivityResult = 'inserted' | 'deduped' | 'no-doc'

/** Seconds a bumped `documents.last_active` stays good enough for its readers (inactive-doc sweep, recent lists). */
const LAST_ACTIVE_RESOLUTION_S = 60

/**
 * The sync server's per-store write (`POST /api/internal/activity`), in ONE
 * statement instead of four round trips (existence check, insert, the
 * `last_active` bump, the cap). That endpoint runs once per stored change of
 * every open document, which made it the app's busiest write under load.
 * Same outcome as `appendActivity` + `bumpLastActive` + `pruneActivity`:
 *   - nothing is written for a document without a row (`no-doc`), and a
 *     row the partial unique index swallows (`deduped`) changes nothing else;
 *   - `bumpLastActive`: `last_active = now()`, skipped while it is less than
 *     a minute old (an UPDATE that matches no row writes no new tuple);
 *   - the cap: the sub-statements of one statement share a snapshot, so the
 *     DELETE does not see the new row: it keeps the newest
 *     MAX_ENTRIES_PER_DOC - 1 existing rows, and the new one makes the cap.
 */
export async function recordActivity(doc: DocAccess<'write'>, input: AppendInput, opts: { bumpLastActive: boolean }): Promise<RecordActivityResult> {
  const docId = doc.docId
  const v = activityValues(input)
  const db = useDatabase()
  const result = await db.execute<{ found: boolean, inserted: boolean }>(sql`
    WITH doc AS (
      SELECT doc_id FROM documents WHERE doc_id = ${docId}
    ), ins AS (
      INSERT INTO activity_log (
        doc_id, user_id, user_name, actor_principal, actor_avatar_seed, action,
        word_count, lines_added, lines_removed, metadata, yjs_doc_id_before, yjs_doc_id_after
      )
      SELECT doc_id, ${v.userId}::integer, ${v.userName}::text, ${v.actorPrincipal}::text, ${v.actorAvatarSeed}::text, ${v.action}::text,
        ${v.wordCount}::integer, ${v.linesAdded}::integer, ${v.linesRemoved}::integer, ${v.metadata}::jsonb,
        ${v.yjsDocIdBefore}::bigint, ${v.yjsDocIdAfter}::bigint
      FROM doc
      ON CONFLICT (doc_id, yjs_doc_id_after, action)
        WHERE yjs_doc_id_after IS NOT NULL AND action IN ('edit', 'title.changed', 'theme.changed')
        DO NOTHING
      RETURNING id
    ), capped AS (
      DELETE FROM activity_log
      WHERE doc_id = ${docId}
        AND EXISTS (SELECT 1 FROM ins)
        AND id < (
          SELECT MIN(id) FROM (
            SELECT id FROM activity_log WHERE doc_id = ${docId} ORDER BY id DESC LIMIT ${MAX_ENTRIES_PER_DOC - 1}
          ) keep
        )
    ), bumped AS (
      UPDATE documents SET last_active = now()
      WHERE doc_id = ${docId}
        AND ${opts.bumpLastActive}::boolean
        AND EXISTS (SELECT 1 FROM ins)
        AND last_active < now() - make_interval(secs => ${LAST_ACTIVE_RESOLUTION_S})
    )
    SELECT EXISTS (SELECT 1 FROM doc) AS found, EXISTS (SELECT 1 FROM ins) AS inserted
  `)
  const row = result.rows[0]
  if (!row?.found) return 'no-doc'
  return row.inserted ? 'inserted' : 'deduped'
}

/**
 * Cap the log at MAX_ENTRIES_PER_DOC per document; runs after every append. A
 * single-value subquery (lowest id among the newest N) stays an index lookup;
 * OFFSET and NOT IN variants were slow on hot docs.
 */
export async function pruneActivity(doc: DocAccess<'write'>): Promise<void> {
  const docId = doc.docId
  const db = useDatabase()
  await db.execute(sql`
    DELETE FROM ${activityLog}
    WHERE ${activityLog.docId} = ${docId}
      AND ${activityLog.id} < (
        SELECT MIN(id) FROM (
          SELECT ${activityLog.id} AS id FROM ${activityLog}
          WHERE ${activityLog.docId} = ${docId}
          ORDER BY ${activityLog.id} DESC
          LIMIT ${MAX_ENTRIES_PER_DOC}
        ) keep
      )
  `)
}

export async function listRecentActivity(doc: DocAccess<'view'>, limit = 50, since: Date | null = null): Promise<ActivityEntry[]> {
  const db = useDatabase()
  // Agent enrichment is a separate batch step so this SQL stays simple and
  // can be skipped for pages without agent rows.
  const rows = await db
    .select({
      id: activityLog.id,
      docId: activityLog.docId,
      userId: activityLog.userId,
      userName: activityLog.userName,
      action: activityLog.action,
      wordCount: activityLog.wordCount,
      linesAdded: activityLog.linesAdded,
      linesRemoved: activityLog.linesRemoved,
      metadata: activityLog.metadata,
      yjsDocIdBefore: activityLog.yjsDocIdBefore,
      yjsDocIdAfter: activityLog.yjsDocIdAfter,
      actorPrincipal: activityLog.actorPrincipal,
      actorAvatarSeed: activityLog.actorAvatarSeed,
      createdAt: activityLog.createdAt
    })
    .from(activityLog)
    .where(since
      ? and(eq(activityLog.docId, doc.docId), gte(activityLog.createdAt, since))
      : eq(activityLog.docId, doc.docId))
    .orderBy(desc(activityLog.createdAt))
    .limit(limit)
  return enrichActivityAgentFields(rows)
}

/**
 * Whether the doc has activity rows older than `before`, lets the
 * activity endpoint tell the UI that a plan's history window hides some.
 */
export async function hasActivityBefore(doc: DocAccess<'view'>, before: Date): Promise<boolean> {
  const db = useDatabase()
  const rows = await db
    .select({ id: activityLog.id })
    .from(activityLog)
    .where(and(eq(activityLog.docId, doc.docId), lt(activityLog.createdAt, before)))
    .limit(1)
  return rows.length > 0
}

/** Principal prefix of a delegated AI job's edits (`aiJobClientUserId`). */
const AI_JOB_PREFIX = 'ai-job:'

/** Raw activity row before agent enrichment: `ActivityEntry` minus the `agent*` fields. */
type RawActivityRow = Omit<
  ActivityEntry,
  'agentKind' | 'agentInitiatorUserId' | 'agentInitiatorName' | 'agentClientName'
>

/** The session / job ids named by the rows' agent principals, per kind. */
function agentPrincipalIds(rows: readonly RawActivityRow[]): { aiSessionIds: Set<string>, mcpSessionIds: Set<string>, aiJobIds: Set<string> } {
  const out = { aiSessionIds: new Set<string>(), mcpSessionIds: new Set<string>(), aiJobIds: new Set<string>() }
  const kinds: Array<[string, Set<string>]> = [['ai:assistant:', out.aiSessionIds], ['mcp:', out.mcpSessionIds], [AI_JOB_PREFIX, out.aiJobIds]]
  for (const r of rows) {
    const hit = r.actorPrincipal ? kinds.find(([prefix]) => r.actorPrincipal?.startsWith(prefix)) : undefined
    if (hit && r.actorPrincipal) hit[1].add(r.actorPrincipal.slice(hit[0].length))
  }
  return out
}

/**
 * Resolve the human initiator and (MCP) client name for
 * `actor_principal`-tagged rows in three batched queries (ai_sessions,
 * mcp_sessions, users). No-op without agent rows; tolerates swept session rows
 * (`agentInitiatorName=null`, the UI falls back to `userName`).
 */
async function enrichActivityAgentFields(rows: RawActivityRow[]): Promise<ActivityEntry[]> {
  const { aiSessionIds, mcpSessionIds, aiJobIds } = agentPrincipalIds(rows)
  if (aiSessionIds.size === 0 && mcpSessionIds.size === 0 && aiJobIds.size === 0) {
    // No agent rows: return rows with the agent fields nulled.
    return rows.map(r => ({
      ...r,
      agentKind: null,
      agentInitiatorUserId: null,
      agentInitiatorName: null,
      agentClientName: null
    }))
  }

  const db = useDatabase()

  const aiRows = aiSessionIds.size === 0
    ? []
    : await db.select({
        sessionId: aiSessions.sessionId,
        initiatorUserId: aiSessions.initiatorUserId
      }).from(aiSessions).where(inArray(aiSessions.sessionId, Array.from(aiSessionIds)))
  const mcpRows = mcpSessionIds.size === 0
    ? []
    : await db.select({
        mcpSessionId: mcpSessions.mcpSessionId,
        userId: mcpSessions.userId,
        clientName: mcpSessions.clientName,
        userAgent: mcpSessions.userAgent
      }).from(mcpSessions).where(inArray(mcpSessions.mcpSessionId, Array.from(mcpSessionIds)))

  const jobRows = aiJobIds.size === 0
    ? []
    : await db.select({
        id: aiJobs.id,
        initiatorUserId: aiJobs.initiatorUserId
      }).from(aiJobs).where(inArray(aiJobs.id, Array.from(aiJobIds)))

  const aiBySid = new Map(aiRows.map(r => [r.sessionId, r]))
  const jobById = new Map(jobRows.map(r => [r.id, r]))
  const mcpBySid = new Map(mcpRows.map(r => [r.mcpSessionId, r]))

  const initiatorIds = new Set<number>()
  for (const r of aiRows) initiatorIds.add(r.initiatorUserId)
  for (const r of mcpRows) initiatorIds.add(r.userId)
  for (const r of jobRows) initiatorIds.add(r.initiatorUserId)

  const userRows = initiatorIds.size === 0
    ? []
    : await db.select({
        id: users.id,
        name: users.name
      }).from(users).where(inArray(users.id, Array.from(initiatorIds)))
  const userById = new Map(userRows.map(r => [r.id, r]))

  return rows.map((r): ActivityEntry => {
    if (!r.actorPrincipal) {
      return {
        ...r,
        agentKind: null,
        agentInitiatorUserId: null,
        agentInitiatorName: null,
        agentClientName: null
      }
    }
    if (r.actorPrincipal.startsWith('ai:assistant:')) {
      const sid = r.actorPrincipal.slice('ai:assistant:'.length)
      const aiRow = aiBySid.get(sid)
      const initiator = aiRow ? userById.get(aiRow.initiatorUserId) : undefined
      return {
        ...r,
        agentKind: 'ai',
        agentInitiatorUserId: aiRow?.initiatorUserId ?? null,
        agentInitiatorName: initiator?.name ?? null,
        agentClientName: null
      }
    }
    if (r.actorPrincipal.startsWith(AI_JOB_PREFIX)) {
      const job = jobById.get(r.actorPrincipal.slice(AI_JOB_PREFIX.length))
      const initiator = job ? userById.get(job.initiatorUserId) : undefined
      return {
        ...r,
        agentKind: 'ai',
        agentInitiatorUserId: job?.initiatorUserId ?? null,
        agentInitiatorName: initiator?.name ?? null,
        agentClientName: null
      }
    }
    if (r.actorPrincipal.startsWith('mcp:')) {
      const sid = r.actorPrincipal.slice('mcp:'.length)
      const mcpRow = mcpBySid.get(sid)
      const initiator = mcpRow ? userById.get(mcpRow.userId) : undefined
      // client_name, else user_agent, else null; the UI renders
      // "{initiatorName} via {clientName ?? userAgent ?? 'MCP'}".
      const clientLabel = mcpRow?.clientName ?? mcpRow?.userAgent ?? null
      return {
        ...r,
        agentKind: 'mcp',
        agentInitiatorUserId: mcpRow?.userId ?? null,
        agentInitiatorName: initiator?.name ?? null,
        agentClientName: clientLabel
      }
    }
    // Unknown synthetic prefix: keep the row visible as a generic agent row
    // (agentKind null) instead of falling through to user-edit display.
    return {
      ...r,
      agentKind: null,
      agentInitiatorUserId: null,
      agentInitiatorName: null,
      agentClientName: null
    }
  })
}

/**
 * Fetch one activity row by id for the diff endpoint. Null when missing or not
 * on the requested doc (both are 404).
 */
export async function getActivityById(doc: DocAccess<'view'>, activityId: number): Promise<ActivityEntry | null> {
  const db = useDatabase()
  const rows = await db
    .select({
      id: activityLog.id,
      docId: activityLog.docId,
      userId: activityLog.userId,
      userName: activityLog.userName,
      action: activityLog.action,
      wordCount: activityLog.wordCount,
      linesAdded: activityLog.linesAdded,
      linesRemoved: activityLog.linesRemoved,
      metadata: activityLog.metadata,
      yjsDocIdBefore: activityLog.yjsDocIdBefore,
      yjsDocIdAfter: activityLog.yjsDocIdAfter,
      actorPrincipal: activityLog.actorPrincipal,
      actorAvatarSeed: activityLog.actorAvatarSeed,
      createdAt: activityLog.createdAt
    })
    .from(activityLog)
    .where(and(eq(activityLog.id, activityId), eq(activityLog.docId, doc.docId)))
    .limit(1)
  if (rows.length === 0) return null
  const enriched = await enrichActivityAgentFields(rows)
  return enriched[0] ?? null
}

/**
 * Filtered activity-log search, mainly for the AI's `search_activity_log` tool
 * ("revert X from yesterday" beyond the in-prompt history window). Filters
 * combine with AND: `actions`, `query` (case-insensitive substring of
 * metadata::text + user_name), `since`/`before` (UTC), `limit` (default 20,
 * max 50). Newest first. Always scoped to a single docId.
 */
export interface SearchActivityOpts {
  actions?: ActivityAction[]
  query?: string
  since?: Date
  before?: Date
  limit?: number
}

export async function searchActivity(
  doc: DocAccess<'view'>,
  opts: SearchActivityOpts = {}
): Promise<ActivityEntry[]> {
  const db = useDatabase()
  const limit = Math.max(1, Math.min(opts.limit ?? 20, 50))

  const filters = [eq(activityLog.docId, doc.docId)]
  if (opts.actions && opts.actions.length > 0) {
    filters.push(inArray(activityLog.action, opts.actions))
  }
  if (opts.since) filters.push(gte(activityLog.createdAt, opts.since))
  if (opts.before) filters.push(lte(activityLog.createdAt, opts.before))
  if (opts.query && opts.query.trim().length > 0) {
    // ILIKE on metadata::text covers every embedded field without a dedicated
    // index; the per-doc filter plus the 500-row prune cap keeps the scan
    // small. `%` / `_` are deliberately not escaped; odd input only hurts
    // recall.
    const q = `%${opts.query.trim()}%`
    filters.push(
      sql`(${activityLog.metadata}::text ILIKE ${q} OR coalesce(${activityLog.userName}, '') ILIKE ${q})`
    )
  }

  const rows = await db
    .select({
      id: activityLog.id,
      docId: activityLog.docId,
      userId: activityLog.userId,
      userName: activityLog.userName,
      action: activityLog.action,
      wordCount: activityLog.wordCount,
      linesAdded: activityLog.linesAdded,
      linesRemoved: activityLog.linesRemoved,
      metadata: activityLog.metadata,
      yjsDocIdBefore: activityLog.yjsDocIdBefore,
      yjsDocIdAfter: activityLog.yjsDocIdAfter,
      actorPrincipal: activityLog.actorPrincipal,
      actorAvatarSeed: activityLog.actorAvatarSeed,
      createdAt: activityLog.createdAt
    })
    .from(activityLog)
    .where(and(...filters))
    .orderBy(desc(activityLog.createdAt))
    .limit(limit)
  return enrichActivityAgentFields(rows)
}

export async function deleteActivityForDoc(doc: DocAccess<'delete'>): Promise<void> {
  const docId = doc.docId
  const db = useDatabase()
  await db.delete(activityLog).where(eq(activityLog.docId, docId))
}

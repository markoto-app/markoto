import { extractDocLinks, normalizeLinkTarget } from '@markoto/shared/utils/graph/extractDocLinks'
import type { Queryable } from './yjs-store'

// Workspace document-link index (`document_links`, schema in
// server/db/schema/graph.ts), written right after each store alongside
// `document_search`. Only workspace documents are indexed; personal and
// anonymous documents are skipped.
//
// Out-of-order stores cannot put older links back: if `document_links`
// already holds a row for this `source_doc_id` with a newer `yjs_id`, the
// write is skipped. Best effort: caller logs and swallows errors so sync
// is never blocked.

export interface LinkIndexInput {
  docId: string
  title: string
  body: string
  yjsId: number
}

interface DocMetaRow {
  workspace_id: string | null
  title: string
}

interface MaxYjsRow {
  max_yjs_id: string | null
}

/** Replace outgoing explicit links for one stored workspace document and resolve targets. */
export async function indexStoredDocumentLinks(db: Queryable, input: LinkIndexInput): Promise<void> {
  const metaRes = await db.query<DocMetaRow>(
    'SELECT workspace_id, title FROM documents WHERE doc_id = $1 LIMIT 1',
    [input.docId]
  )
  const doc = metaRes.rows[0]
  if (!doc || !doc.workspace_id) return
  const workspaceId = doc.workspace_id

  const existingRes = await db.query<MaxYjsRow>(
    'SELECT MAX(yjs_id)::text AS max_yjs_id FROM document_links WHERE source_doc_id = $1',
    [input.docId]
  )
  const maxYjsId = existingRes.rows[0]?.max_yjs_id
  if (maxYjsId !== null && maxYjsId !== undefined && Number(maxYjsId) > input.yjsId) {
    return
  }

  const links = extractDocLinks(input.body)
  await db.query('DELETE FROM document_links WHERE source_doc_id = $1', [input.docId])

  if (links.length > 0) {
    const targetTitles = links.map(l => l.target)
    const targetNorms = links.map(l => l.targetNorm)
    const linkTypes = links.map(l => l.linkType)

    await db.query(
      `INSERT INTO document_links (workspace_id, source_doc_id, target_title, target_title_norm, target_doc_id, link_type, yjs_id, updated_at)
       SELECT
         $1::text,
         $2::text,
         u.target_title,
         u.target_title_norm,
         CASE
           WHEN u.link_type = 'doc_url' THEN (
             SELECT d.doc_id FROM documents d
             WHERE d.workspace_id = $1 AND d.doc_id = u.target_title AND d.doc_id <> $2
             LIMIT 1
           )
           ELSE (
             SELECT d.doc_id FROM documents d
             WHERE d.workspace_id = $1
               AND lower(regexp_replace(btrim(d.title), '\\s+', ' ', 'g')) = u.target_title_norm
               AND d.doc_id <> $2
             ORDER BY d.updated_at DESC, d.id ASC
             LIMIT 1
           )
         END,
         u.link_type,
         $3::bigint,
         now()
       FROM unnest($4::text[], $5::text[], $6::text[]) AS u(target_title, target_title_norm, link_type)`,
      [workspaceId, input.docId, input.yjsId, targetTitles, targetNorms, linkTypes]
    )
  }

  // Reconcile incoming wikilinks in the same workspace when this document's
  // title matches previously unresolved links (or moved away from its old title).
  const effectiveTitle = (input.title || doc.title || '').trim()
  if (effectiveTitle) {
    const titleNorm = normalizeLinkTarget(effectiveTitle)
    await db.query(
      `UPDATE document_links
       SET target_doc_id = $2, updated_at = now()
       WHERE workspace_id = $1
         AND link_type = 'wikilink'
         AND target_doc_id IS NULL
         AND target_title_norm = $3
         AND source_doc_id <> $2`,
      [workspaceId, input.docId, titleNorm]
    )
    await db.query(
      `UPDATE document_links
       SET target_doc_id = (
         SELECT d.doc_id FROM documents d
         WHERE d.workspace_id = $1
           AND lower(regexp_replace(btrim(d.title), '\\s+', ' ', 'g')) = document_links.target_title_norm
           AND d.doc_id <> document_links.source_doc_id
         ORDER BY d.updated_at DESC, d.id ASC
         LIMIT 1
       ), updated_at = now()
       WHERE workspace_id = $1
         AND link_type = 'wikilink'
         AND target_doc_id = $2
         AND target_title_norm <> $3`,
      [workspaceId, input.docId, titleNorm]
    )
  }
}

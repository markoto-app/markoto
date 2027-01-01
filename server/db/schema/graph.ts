// Workspace knowledge graph: explicit document links extracted from Markdown
// (`[[Target]]`, `[[Target|Label]]`, and internal `/d/<docId>` links).
// Written by the sync server on every store (`sync-server/src/link-index.ts`)
// and by the app's content writers (`server/repos/graph.ts`).

import { pgTable, serial, bigint, text, timestamp, index } from 'drizzle-orm/pg-core'
import { documents } from './documents'
import { workspaces } from './workspaces'

export const documentLinks = pgTable('document_links', {
  id: serial('id').primaryKey(),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.workspaceId, { onDelete: 'cascade' }),
  sourceDocId: text('source_doc_id').notNull().references(() => documents.docId, { onDelete: 'cascade' }),
  // Raw target title (for `wikilink`) or target `docId` (for `doc_url`).
  targetTitle: text('target_title').notNull(),
  // Normalized target key (lowercase, collapsed whitespace) for case-insensitive
  // matching against `documents.title` within the same workspace.
  targetTitleNorm: text('target_title_norm').notNull(),
  // Resolved target document in the same workspace, or NULL when the link
  // points to a missing page (an unresolved / ghost node).
  targetDocId: text('target_doc_id').references(() => documents.docId, { onDelete: 'set null' }),
  linkType: text('link_type', { enum: ['wikilink', 'doc_url'] }).notNull().default('wikilink'),
  // `yjs_updates` row id this link set reflects, so out-of-order stores cannot
  // overwrite newer links with stale ones.
  yjsId: bigint('yjs_id', { mode: 'number' }),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
}, table => [
  index('idx_document_links_ws_source').on(table.workspaceId, table.sourceDocId),
  index('idx_document_links_ws_target').on(table.workspaceId, table.targetDocId),
  index('idx_document_links_ws_norm').on(table.workspaceId, table.targetTitleNorm)
])

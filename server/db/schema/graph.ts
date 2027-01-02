// Workspace knowledge graph:
//   - `document_links`: explicit document links extracted from Markdown
//     (`[[Target]]`, `[[Target|Label]]`, `/d/<docId>`).
//   - `graph_entities`, `graph_mentions`, `graph_relations`, `graph_index_state`,
//     `graph_negative_pairs`: intelligent entity layer extracted via LiteLLM
//     structured output and resolved across aliases (e.g. BESI <-> BE Semiconductor Industries).

import { pgTable, serial, bigint, text, timestamp, index, uniqueIndex, jsonb, boolean, real } from 'drizzle-orm/pg-core'
import { documents } from './documents'
import { workspaces } from './workspaces'
import { GRAPH_ENTITY_TYPES } from '~~/shared/types/graph'

export const documentLinks = pgTable('document_links', {
  id: serial('id').primaryKey(),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.workspaceId, { onDelete: 'cascade' }),
  sourceDocId: text('source_doc_id').notNull().references(() => documents.docId, { onDelete: 'cascade' }),
  targetTitle: text('target_title').notNull(),
  targetTitleNorm: text('target_title_norm').notNull(),
  targetDocId: text('target_doc_id').references(() => documents.docId, { onDelete: 'set null' }),
  linkType: text('link_type', { enum: ['wikilink', 'doc_url'] }).notNull().default('wikilink'),
  yjsId: bigint('yjs_id', { mode: 'number' }),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
}, table => [
  index('idx_document_links_ws_source').on(table.workspaceId, table.sourceDocId),
  index('idx_document_links_ws_target').on(table.workspaceId, table.targetDocId),
  index('idx_document_links_ws_norm').on(table.workspaceId, table.targetTitleNorm)
])

export const graphEntities = pgTable('graph_entities', {
  id: serial('id').primaryKey(),
  entityId: text('entity_id').notNull().unique(),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.workspaceId, { onDelete: 'cascade' }),
  canonicalName: text('canonical_name').notNull(),
  canonicalNameNorm: text('canonical_name_norm').notNull(),
  entityType: text('entity_type', { enum: [...GRAPH_ENTITY_TYPES] }).notNull().default('concept'),
  color: text('color'),
  aliases: jsonb('aliases').$type<string[]>().notNull().default([]),
  summary: text('summary').notNull().default(''),
  canonicalDocId: text('canonical_doc_id').references(() => documents.docId, { onDelete: 'set null' }),
  // Contextual embedding vector stored as JSON float array so any configured
  // embedding dimension (768, 1024, 1536, ...) works without column retyping.
  embedding: jsonb('embedding').$type<number[] | null>(),
  // When true, background extraction respects the user's manual type/name/color.
  isPinned: boolean('is_pinned').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
}, table => [
  index('idx_graph_entities_ws').on(table.workspaceId),
  uniqueIndex('unq_graph_entities_ws_norm').on(table.workspaceId, table.canonicalNameNorm),
  index('idx_graph_entities_canonical_doc').on(table.canonicalDocId)
])

export const graphMentions = pgTable('graph_mentions', {
  id: serial('id').primaryKey(),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.workspaceId, { onDelete: 'cascade' }),
  entityId: text('entity_id').notNull().references(() => graphEntities.entityId, { onDelete: 'cascade' }),
  docId: text('doc_id').notNull().references(() => documents.docId, { onDelete: 'cascade' }),
  surfaceForm: text('surface_form').notNull(),
  contextSnippet: text('context_snippet').notNull().default(''),
  confidence: real('confidence').notNull().default(0.8),
  status: text('status', { enum: ['inferred', 'confirmed', 'dismissed'] }).notNull().default('inferred'),
  yjsId: bigint('yjs_id', { mode: 'number' }),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
}, table => [
  index('idx_graph_mentions_ws_doc').on(table.workspaceId, table.docId),
  index('idx_graph_mentions_ws_entity').on(table.workspaceId, table.entityId)
])

export const graphRelations = pgTable('graph_relations', {
  id: serial('id').primaryKey(),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.workspaceId, { onDelete: 'cascade' }),
  sourceEntityId: text('source_entity_id').notNull().references(() => graphEntities.entityId, { onDelete: 'cascade' }),
  targetEntityId: text('target_entity_id').notNull().references(() => graphEntities.entityId, { onDelete: 'cascade' }),
  relationLabel: text('relation_label').notNull(),
  docId: text('doc_id').references(() => documents.docId, { onDelete: 'cascade' }),
  weight: real('weight').notNull().default(1),
  status: text('status', { enum: ['inferred', 'confirmed', 'dismissed'] }).notNull().default('inferred'),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
}, table => [
  index('idx_graph_relations_ws').on(table.workspaceId),
  index('idx_graph_relations_source').on(table.sourceEntityId),
  index('idx_graph_relations_target').on(table.targetEntityId)
])

export const graphIndexState = pgTable('graph_index_state', {
  docId: text('doc_id').primaryKey().references(() => documents.docId, { onDelete: 'cascade' }),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.workspaceId, { onDelete: 'cascade' }),
  indexedYjsId: bigint('indexed_yjs_id', { mode: 'number' }),
  sectionHashes: jsonb('section_hashes').$type<Record<string, string>>().notNull().default({}),
  status: text('status', { enum: ['pending', 'ready', 'failed'] }).notNull().default('pending'),
  errorMessage: text('error_message'),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
}, table => [
  index('idx_graph_index_state_ws').on(table.workspaceId)
])

export const graphNegativePairs = pgTable('graph_negative_pairs', {
  id: serial('id').primaryKey(),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.workspaceId, { onDelete: 'cascade' }),
  entityId: text('entity_id').notNull().references(() => graphEntities.entityId, { onDelete: 'cascade' }),
  rejectedAliasNorm: text('rejected_alias_norm').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, table => [
  uniqueIndex('unq_graph_negative_pairs').on(table.workspaceId, table.entityId, table.rejectedAliasNorm)
])

-- One sync-server flush posts an `edit`, a `title.changed` and a `theme.changed` row with the same
-- boundary ids; keyed without `action`, whichever committed first swallowed the others. activity_log is
-- capped per document (MAX_ENTRIES_PER_DOC in server/repos/activity.ts), so rebuilding the index inside
-- the boot migration's transaction holds the write lock only briefly.
DROP INDEX "uq_activity_doc_yjsafter";--> statement-breakpoint
CREATE UNIQUE INDEX "uq_activity_doc_yjsafter" ON "activity_log" USING btree ("doc_id","yjs_doc_id_after","action") WHERE yjs_doc_id_after IS NOT NULL AND action IN ('edit', 'title.changed', 'theme.changed');
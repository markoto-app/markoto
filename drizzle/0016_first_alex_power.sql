CREATE TABLE "document_links" (
	"id" serial PRIMARY KEY NOT NULL,
	"workspace_id" text NOT NULL,
	"source_doc_id" text NOT NULL,
	"target_title" text NOT NULL,
	"target_title_norm" text NOT NULL,
	"target_doc_id" text,
	"link_type" text DEFAULT 'wikilink' NOT NULL,
	"yjs_id" bigint,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "document_links" ADD CONSTRAINT "document_links_workspace_id_workspaces_workspace_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."workspaces"("workspace_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_links" ADD CONSTRAINT "document_links_source_doc_id_documents_doc_id_fk" FOREIGN KEY ("source_doc_id") REFERENCES "public"."documents"("doc_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_links" ADD CONSTRAINT "document_links_target_doc_id_documents_doc_id_fk" FOREIGN KEY ("target_doc_id") REFERENCES "public"."documents"("doc_id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_document_links_ws_source" ON "document_links" USING btree ("workspace_id","source_doc_id");--> statement-breakpoint
CREATE INDEX "idx_document_links_ws_target" ON "document_links" USING btree ("workspace_id","target_doc_id");--> statement-breakpoint
CREATE INDEX "idx_document_links_ws_norm" ON "document_links" USING btree ("workspace_id","target_title_norm");
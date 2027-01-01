CREATE TABLE "graph_entities" (
	"id" serial PRIMARY KEY NOT NULL,
	"entity_id" text NOT NULL,
	"workspace_id" text NOT NULL,
	"canonical_name" text NOT NULL,
	"canonical_name_norm" text NOT NULL,
	"entity_type" text DEFAULT 'concept' NOT NULL,
	"color" text,
	"aliases" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"summary" text DEFAULT '' NOT NULL,
	"canonical_doc_id" text,
	"embedding" jsonb,
	"is_pinned" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "graph_entities_entity_id_unique" UNIQUE("entity_id")
);
--> statement-breakpoint
CREATE TABLE "graph_index_state" (
	"doc_id" text PRIMARY KEY NOT NULL,
	"workspace_id" text NOT NULL,
	"indexed_yjs_id" bigint,
	"section_hashes" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"error_message" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "graph_mentions" (
	"id" serial PRIMARY KEY NOT NULL,
	"workspace_id" text NOT NULL,
	"entity_id" text NOT NULL,
	"doc_id" text NOT NULL,
	"surface_form" text NOT NULL,
	"context_snippet" text DEFAULT '' NOT NULL,
	"confidence" real DEFAULT 0.8 NOT NULL,
	"status" text DEFAULT 'inferred' NOT NULL,
	"yjs_id" bigint,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "graph_negative_pairs" (
	"id" serial PRIMARY KEY NOT NULL,
	"workspace_id" text NOT NULL,
	"entity_id" text NOT NULL,
	"rejected_alias_norm" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "graph_relations" (
	"id" serial PRIMARY KEY NOT NULL,
	"workspace_id" text NOT NULL,
	"source_entity_id" text NOT NULL,
	"target_entity_id" text NOT NULL,
	"relation_label" text NOT NULL,
	"doc_id" text,
	"weight" real DEFAULT 1 NOT NULL,
	"status" text DEFAULT 'inferred' NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "graph_entities" ADD CONSTRAINT "graph_entities_workspace_id_workspaces_workspace_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."workspaces"("workspace_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_entities" ADD CONSTRAINT "graph_entities_canonical_doc_id_documents_doc_id_fk" FOREIGN KEY ("canonical_doc_id") REFERENCES "public"."documents"("doc_id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_index_state" ADD CONSTRAINT "graph_index_state_doc_id_documents_doc_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."documents"("doc_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_index_state" ADD CONSTRAINT "graph_index_state_workspace_id_workspaces_workspace_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."workspaces"("workspace_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_mentions" ADD CONSTRAINT "graph_mentions_workspace_id_workspaces_workspace_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."workspaces"("workspace_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_mentions" ADD CONSTRAINT "graph_mentions_entity_id_graph_entities_entity_id_fk" FOREIGN KEY ("entity_id") REFERENCES "public"."graph_entities"("entity_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_mentions" ADD CONSTRAINT "graph_mentions_doc_id_documents_doc_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."documents"("doc_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_negative_pairs" ADD CONSTRAINT "graph_negative_pairs_workspace_id_workspaces_workspace_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."workspaces"("workspace_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_negative_pairs" ADD CONSTRAINT "graph_negative_pairs_entity_id_graph_entities_entity_id_fk" FOREIGN KEY ("entity_id") REFERENCES "public"."graph_entities"("entity_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_relations" ADD CONSTRAINT "graph_relations_workspace_id_workspaces_workspace_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."workspaces"("workspace_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_relations" ADD CONSTRAINT "graph_relations_source_entity_id_graph_entities_entity_id_fk" FOREIGN KEY ("source_entity_id") REFERENCES "public"."graph_entities"("entity_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_relations" ADD CONSTRAINT "graph_relations_target_entity_id_graph_entities_entity_id_fk" FOREIGN KEY ("target_entity_id") REFERENCES "public"."graph_entities"("entity_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_relations" ADD CONSTRAINT "graph_relations_doc_id_documents_doc_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."documents"("doc_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_graph_entities_ws" ON "graph_entities" USING btree ("workspace_id");--> statement-breakpoint
CREATE UNIQUE INDEX "unq_graph_entities_ws_norm" ON "graph_entities" USING btree ("workspace_id","canonical_name_norm");--> statement-breakpoint
CREATE INDEX "idx_graph_entities_canonical_doc" ON "graph_entities" USING btree ("canonical_doc_id");--> statement-breakpoint
CREATE INDEX "idx_graph_index_state_ws" ON "graph_index_state" USING btree ("workspace_id");--> statement-breakpoint
CREATE INDEX "idx_graph_mentions_ws_doc" ON "graph_mentions" USING btree ("workspace_id","doc_id");--> statement-breakpoint
CREATE INDEX "idx_graph_mentions_ws_entity" ON "graph_mentions" USING btree ("workspace_id","entity_id");--> statement-breakpoint
CREATE UNIQUE INDEX "unq_graph_negative_pairs" ON "graph_negative_pairs" USING btree ("workspace_id","entity_id","rejected_alias_norm");--> statement-breakpoint
CREATE INDEX "idx_graph_relations_ws" ON "graph_relations" USING btree ("workspace_id");--> statement-breakpoint
CREATE INDEX "idx_graph_relations_source" ON "graph_relations" USING btree ("source_entity_id");--> statement-breakpoint
CREATE INDEX "idx_graph_relations_target" ON "graph_relations" USING btree ("target_entity_id");
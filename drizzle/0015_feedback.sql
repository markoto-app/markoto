CREATE TABLE "feedback" (
	"id" serial PRIMARY KEY NOT NULL,
	"feedback_id" text NOT NULL,
	"user_id" integer NOT NULL,
	"sentiment" text,
	"category" text NOT NULL,
	"message" text NOT NULL,
	"page_path" text,
	"error_code" text,
	"contact_ok" boolean DEFAULT false NOT NULL,
	"locale" text,
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"handled_at" timestamp with time zone,
	CONSTRAINT "feedback_feedback_id_unique" UNIQUE("feedback_id")
);
--> statement-breakpoint
ALTER TABLE "feedback" ADD CONSTRAINT "feedback_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_feedback_status" ON "feedback" USING btree ("status","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "idx_feedback_user" ON "feedback" USING btree ("user_id");
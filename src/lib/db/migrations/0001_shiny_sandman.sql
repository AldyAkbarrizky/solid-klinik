CREATE TABLE IF NOT EXISTS "sk_audit_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid,
	"branch_id" uuid,
	"actor_name" text DEFAULT 'System' NOT NULL,
	"actor_role" text DEFAULT 'system' NOT NULL,
	"action" text NOT NULL,
	"entity_type" text NOT NULL,
	"entity_id" text,
	"metadata" text DEFAULT '{}' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_audit_logs" ADD CONSTRAINT "sk_audit_logs_tenant_id_sk_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sk_tenants"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_audit_logs" ADD CONSTRAINT "sk_audit_logs_branch_id_sk_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."sk_branches"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_audit_logs_tenant_idx" ON "sk_audit_logs" USING btree ("tenant_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_audit_logs_entity_idx" ON "sk_audit_logs" USING btree ("entity_type","entity_id");

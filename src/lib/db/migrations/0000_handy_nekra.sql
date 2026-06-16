CREATE EXTENSION IF NOT EXISTS "pgcrypto";
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "sk_tenants" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "slug" text NOT NULL,
  "status" text DEFAULT 'active' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "sk_branches" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tenant_id" uuid NOT NULL,
  "name" text NOT NULL,
  "address" text DEFAULT '' NOT NULL,
  "phone" text DEFAULT '' NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "sk_users" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tenant_id" uuid,
  "name" text NOT NULL,
  "email" text NOT NULL,
  "password_hash" text NOT NULL,
  "role" text NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "sk_services" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tenant_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "name" text NOT NULL,
  "code_prefix" text NOT NULL,
  "room_name" text NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "sk_doctors" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tenant_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "service_id" uuid NOT NULL,
  "name" text NOT NULL,
  "phone" text DEFAULT '' NOT NULL,
  "license_number" text DEFAULT '' NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "sk_queue_tickets" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tenant_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "service_id" uuid NOT NULL,
  "ticket_number" text NOT NULL,
  "sequence_number" integer NOT NULL,
  "queue_date" date NOT NULL,
  "status" text DEFAULT 'waiting' NOT NULL,
  "called_at" timestamp with time zone,
  "serving_at" timestamp with time zone,
  "done_at" timestamp with time zone,
  "skipped_at" timestamp with time zone,
  "cancelled_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "sk_queue_events" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tenant_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "queue_ticket_id" uuid NOT NULL,
  "action" text NOT NULL,
  "event_type" text DEFAULT 'QUEUE_CREATED' NOT NULL,
  "from_status" text,
  "to_status" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "sk_queue_events" ADD COLUMN IF NOT EXISTS "event_type" text;
--> statement-breakpoint
UPDATE "sk_queue_events"
SET "event_type" = CASE
  WHEN "action" = 'created' THEN 'QUEUE_CREATED'
  WHEN "action" = 'call' THEN 'QUEUE_CALLED'
  WHEN "action" = 'recall' THEN 'QUEUE_RECALLED'
  WHEN "action" = 'serve' THEN 'QUEUE_SERVING'
  WHEN "action" = 'done' THEN 'QUEUE_DONE'
  WHEN "action" = 'skip' THEN 'QUEUE_SKIPPED'
  WHEN "action" = 'cancel' THEN 'QUEUE_CANCELLED'
  ELSE 'QUEUE_CREATED'
END
WHERE "event_type" IS NULL;
--> statement-breakpoint
ALTER TABLE "sk_queue_events" ALTER COLUMN "event_type" SET DEFAULT 'QUEUE_CREATED';
--> statement-breakpoint
ALTER TABLE "sk_queue_events" ALTER COLUMN "event_type" SET NOT NULL;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_branches" ADD CONSTRAINT "sk_branches_tenant_id_sk_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sk_tenants"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_users" ADD CONSTRAINT "sk_users_tenant_id_sk_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sk_tenants"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_services" ADD CONSTRAINT "sk_services_tenant_id_sk_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sk_tenants"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_services" ADD CONSTRAINT "sk_services_branch_id_sk_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."sk_branches"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_doctors" ADD CONSTRAINT "sk_doctors_tenant_id_sk_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sk_tenants"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_doctors" ADD CONSTRAINT "sk_doctors_branch_id_sk_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."sk_branches"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_doctors" ADD CONSTRAINT "sk_doctors_service_id_sk_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."sk_services"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_queue_tickets" ADD CONSTRAINT "sk_queue_tickets_tenant_id_sk_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sk_tenants"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_queue_tickets" ADD CONSTRAINT "sk_queue_tickets_branch_id_sk_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."sk_branches"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_queue_tickets" ADD CONSTRAINT "sk_queue_tickets_service_id_sk_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."sk_services"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_queue_events" ADD CONSTRAINT "sk_queue_events_tenant_id_sk_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sk_tenants"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_queue_events" ADD CONSTRAINT "sk_queue_events_branch_id_sk_branches_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."sk_branches"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "sk_queue_events" ADD CONSTRAINT "sk_queue_events_queue_ticket_id_sk_queue_tickets_id_fk" FOREIGN KEY ("queue_ticket_id") REFERENCES "public"."sk_queue_tickets"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "sk_tenants_slug_uidx" ON "sk_tenants" USING btree ("slug");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_branches_tenant_idx" ON "sk_branches" USING btree ("tenant_id");
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "sk_users_email_uidx" ON "sk_users" USING btree ("email");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_users_tenant_idx" ON "sk_users" USING btree ("tenant_id");
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "sk_services_branch_prefix_uidx" ON "sk_services" USING btree ("branch_id","code_prefix");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_services_tenant_branch_idx" ON "sk_services" USING btree ("tenant_id","branch_id");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_doctors_service_idx" ON "sk_doctors" USING btree ("tenant_id","branch_id","service_id");
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "sk_queue_daily_sequence_uidx" ON "sk_queue_tickets" USING btree ("branch_id","service_id","queue_date","sequence_number");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_queue_tickets_today_idx" ON "sk_queue_tickets" USING btree ("branch_id","queue_date","status");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "sk_queue_events_ticket_idx" ON "sk_queue_events" USING btree ("queue_ticket_id");

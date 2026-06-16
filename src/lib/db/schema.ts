import {
  boolean,
  date,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

export const tenants = pgTable(
  "sk_tenants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    status: text("status").notNull().default("active"),
    ...timestamps,
  },
  (table) => [uniqueIndex("sk_tenants_slug_uidx").on(table.slug)],
);

export const branches = pgTable(
  "sk_branches",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    name: text("name").notNull(),
    address: text("address").notNull().default(""),
    phone: text("phone").notNull().default(""),
    isActive: boolean("is_active").notNull().default(true),
    ...timestamps,
  },
  (table) => [index("sk_branches_tenant_idx").on(table.tenantId)],
);

export const users = pgTable(
  "sk_users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").references(() => tenants.id),
    name: text("name").notNull(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    role: text("role").notNull(),
    isActive: boolean("is_active").notNull().default(true),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("sk_users_email_uidx").on(table.email),
    index("sk_users_tenant_idx").on(table.tenantId),
  ],
);

export const services = pgTable(
  "sk_services",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    branchId: uuid("branch_id")
      .notNull()
      .references(() => branches.id),
    name: text("name").notNull(),
    codePrefix: text("code_prefix").notNull(),
    roomName: text("room_name").notNull(),
    isActive: boolean("is_active").notNull().default(true),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("sk_services_branch_prefix_uidx").on(table.branchId, table.codePrefix),
    index("sk_services_tenant_branch_idx").on(table.tenantId, table.branchId),
  ],
);

export const doctors = pgTable(
  "sk_doctors",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    branchId: uuid("branch_id")
      .notNull()
      .references(() => branches.id),
    serviceId: uuid("service_id")
      .notNull()
      .references(() => services.id),
    name: text("name").notNull(),
    phone: text("phone").notNull().default(""),
    licenseNumber: text("license_number").notNull().default(""),
    isActive: boolean("is_active").notNull().default(true),
    ...timestamps,
  },
  (table) => [index("sk_doctors_service_idx").on(table.tenantId, table.branchId, table.serviceId)],
);

export const queueTickets = pgTable(
  "sk_queue_tickets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    branchId: uuid("branch_id")
      .notNull()
      .references(() => branches.id),
    serviceId: uuid("service_id")
      .notNull()
      .references(() => services.id),
    ticketNumber: text("ticket_number").notNull(),
    sequenceNumber: integer("sequence_number").notNull(),
    queueDate: date("queue_date").notNull(),
    status: text("status").notNull().default("waiting"),
    calledAt: timestamp("called_at", { withTimezone: true }),
    servingAt: timestamp("serving_at", { withTimezone: true }),
    doneAt: timestamp("done_at", { withTimezone: true }),
    skippedAt: timestamp("skipped_at", { withTimezone: true }),
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("sk_queue_daily_sequence_uidx").on(
      table.branchId,
      table.serviceId,
      table.queueDate,
      table.sequenceNumber,
    ),
    index("sk_queue_tickets_today_idx").on(table.branchId, table.queueDate, table.status),
  ],
);

export const queueEvents = pgTable(
  "sk_queue_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id),
    branchId: uuid("branch_id")
      .notNull()
      .references(() => branches.id),
    queueTicketId: uuid("queue_ticket_id")
      .notNull()
      .references(() => queueTickets.id),
    action: text("action").notNull(),
    eventType: text("event_type").notNull(),
    fromStatus: text("from_status"),
    toStatus: text("to_status").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("sk_queue_events_ticket_idx").on(table.queueTicketId)],
);

export const auditLogs = pgTable(
  "sk_audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id").references(() => tenants.id),
    branchId: uuid("branch_id").references(() => branches.id),
    actorName: text("actor_name").notNull().default("System"),
    actorRole: text("actor_role").notNull().default("system"),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id"),
    metadata: text("metadata").notNull().default("{}"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("sk_audit_logs_tenant_idx").on(table.tenantId),
    index("sk_audit_logs_entity_idx").on(table.entityType, table.entityId),
  ],
);

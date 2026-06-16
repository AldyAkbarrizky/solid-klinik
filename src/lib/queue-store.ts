import { and, asc, eq, max } from "drizzle-orm";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import {
  branches,
  queueEvents,
  queueTickets,
  services,
  tenants,
} from "@/lib/db/schema";
import {
  publishQueueEvent,
  type QueueEventType,
} from "@/lib/realtime/queue-events";
import { writeAuditLog } from "@/lib/audit-log";

export type QueueStatus =
  | "waiting"
  | "called"
  | "serving"
  | "done"
  | "skipped"
  | "cancelled";

export type QueueAction =
  | "call"
  | "recall"
  | "serve"
  | "done"
  | "skip"
  | "cancel";

export type Service = {
  id: string;
  name: string;
  codePrefix: string;
  roomName: string;
  isActive: boolean;
};

export type QueueTicket = {
  id: string;
  serviceId: string;
  serviceName: string;
  codePrefix: string;
  roomName: string;
  ticketNumber: string;
  sequenceNumber: number;
  queueDate: string;
  status: QueueStatus;
  createdAt: string;
  calledAt: string | null;
  servingAt: string | null;
  doneAt: string | null;
  skippedAt: string | null;
  cancelledAt: string | null;
};

export type QueueSummary = {
  clinicName: string;
  branchName: string;
  date: string;
  services: Service[];
  current: QueueTicket | null;
  next: QueueTicket[];
  tickets: QueueTicket[];
  counts: Record<QueueStatus, number>;
};

type JoinedTicket = {
  ticket: typeof queueTickets.$inferSelect;
  service: typeof services.$inferSelect;
};

type QueueContext = {
  tenantId: string;
  branchId: string;
};

type MemoryStore = {
  services: Service[];
  tickets: QueueTicket[];
  events: Array<{
    id: string;
    ticketId: string;
    action: string;
    createdAt: string;
  }>;
};

const DEFAULT_TENANT_SLUG = "solid-klinik-demo";
const DEFAULT_BRANCH_NAME = "Klinik Utama";
const CLINIC_NAME = process.env.NEXT_PUBLIC_CLINIC_NAME || "Solid Klinik";
const BRANCH_NAME = process.env.NEXT_PUBLIC_BRANCH_NAME || DEFAULT_BRANCH_NAME;
const DEFAULT_SERVICES = [
  { name: "Poli Umum", codePrefix: "A", roomName: "Ruang 1" },
  { name: "Poli Gigi", codePrefix: "G", roomName: "Ruang 2" },
  { name: "Farmasi", codePrefix: "F", roomName: "Farmasi" },
];

const statusAfterAction: Record<QueueAction, QueueStatus> = {
  call: "called",
  recall: "called",
  serve: "serving",
  done: "done",
  skip: "skipped",
  cancel: "cancelled",
};

const eventAfterAction: Record<QueueAction | "created", QueueEventType> = {
  created: "QUEUE_CREATED",
  call: "QUEUE_CALLED",
  recall: "QUEUE_RECALLED",
  serve: "QUEUE_SERVING",
  done: "QUEUE_DONE",
  skip: "QUEUE_SKIPPED",
  cancel: "QUEUE_CANCELLED",
};

const allowedTransitions: Record<QueueStatus, QueueAction[]> = {
  waiting: ["call", "cancel"],
  called: ["recall", "serve", "skip", "cancel"],
  serving: ["recall", "done", "skip", "cancel"],
  skipped: ["call", "recall", "cancel"],
  done: [],
  cancelled: [],
};

const timestampColumn: Partial<Record<QueueAction, keyof QueueTicket>> = {
  call: "calledAt",
  recall: "calledAt",
  serve: "servingAt",
  done: "doneAt",
  skip: "skippedAt",
  cancel: "cancelledAt",
};

declare global {
  var solidKlinikMemoryStore: MemoryStore | undefined;
}

function todayInJakarta() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function toIso(value: Date | string | null) {
  if (!value) return null;
  return value instanceof Date
    ? value.toISOString()
    : new Date(value).toISOString();
}

function mapService(row: typeof services.$inferSelect): Service {
  return {
    id: row.id,
    name: row.name,
    codePrefix: row.codePrefix,
    roomName: row.roomName,
    isActive: row.isActive,
  };
}

function mapTicket(row: JoinedTicket): QueueTicket {
  return {
    id: row.ticket.id,
    serviceId: row.ticket.serviceId,
    serviceName: row.service.name,
    codePrefix: row.service.codePrefix,
    roomName: row.service.roomName,
    ticketNumber: row.ticket.ticketNumber,
    sequenceNumber: row.ticket.sequenceNumber,
    queueDate: row.ticket.queueDate,
    status: row.ticket.status as QueueStatus,
    createdAt: toIso(row.ticket.createdAt) || new Date().toISOString(),
    calledAt: toIso(row.ticket.calledAt),
    servingAt: toIso(row.ticket.servingAt),
    doneAt: toIso(row.ticket.doneAt),
    skippedAt: toIso(row.ticket.skippedAt),
    cancelledAt: toIso(row.ticket.cancelledAt),
  };
}

function memoryStore() {
  if (!globalThis.solidKlinikMemoryStore) {
    globalThis.solidKlinikMemoryStore = {
      services: DEFAULT_SERVICES.map((service) => ({
        id: crypto.randomUUID(),
        ...service,
        isActive: true,
      })),
      tickets: [],
      events: [],
    };
  }
  return globalThis.solidKlinikMemoryStore;
}

function sortTickets(tickets: QueueTicket[]) {
  return [...tickets].sort((a, b) => {
    const serviceOrder = a.codePrefix.localeCompare(b.codePrefix);
    return serviceOrder || a.sequenceNumber - b.sequenceNumber;
  });
}

async function ensureDemoContext(): Promise<QueueContext | null> {
  if (!hasDatabaseUrl()) return null;

  const db = getDb();
  const [tenant] = await db
    .insert(tenants)
    .values({
      name: CLINIC_NAME,
      slug: DEFAULT_TENANT_SLUG,
      status: "active",
    })
    .onConflictDoUpdate({
      target: tenants.slug,
      set: {
        name: CLINIC_NAME,
        status: "active",
        updatedAt: new Date(),
      },
    })
    .returning();

  const existingBranch = await db
    .select()
    .from(branches)
    .where(
      and(eq(branches.tenantId, tenant.id), eq(branches.name, BRANCH_NAME)),
    )
    .limit(1);

  const [branch] = existingBranch.length
    ? existingBranch
    : await db
        .insert(branches)
        .values({
          tenantId: tenant.id,
          name: BRANCH_NAME,
          isActive: true,
        })
        .returning();

  for (const service of DEFAULT_SERVICES) {
    await db
      .insert(services)
      .values({
        tenantId: tenant.id,
        branchId: branch.id,
        name: service.name,
        codePrefix: service.codePrefix,
        roomName: service.roomName,
        isActive: true,
      })
      .onConflictDoUpdate({
        target: [services.branchId, services.codePrefix],
        set: {
          name: service.name,
          roomName: service.roomName,
          isActive: true,
          updatedAt: new Date(),
        },
      });
  }

  return {
    tenantId: tenant.id,
    branchId: branch.id,
  };
}

function assertTransition(fromStatus: QueueStatus, action: QueueAction) {
  if (!allowedTransitions[fromStatus].includes(action)) {
    throw new Error(`Aksi ${action} tidak valid untuk status ${fromStatus}.`);
  }
}

function emitQueueEvent(
  type: QueueEventType,
  branchId: string,
  ticket: QueueTicket,
  occurredAt = new Date().toISOString(),
) {
  publishQueueEvent({
    type,
    branchId,
    serviceId: ticket.serviceId,
    ticketId: ticket.id,
    ticketNumber: ticket.ticketNumber,
    serviceName: ticket.serviceName,
    roomName: ticket.roomName,
    status: ticket.status,
    occurredAt,
  });
}

export async function listServices() {
  const context = await ensureDemoContext();
  if (!context) return memoryStore().services;

  const db = getDb();
  const rows = await db
    .select()
    .from(services)
    .where(eq(services.branchId, context.branchId))
    .orderBy(asc(services.codePrefix));

  return rows.map(mapService);
}

export async function listTickets(filters?: {
  status?: QueueStatus;
  serviceId?: string;
}) {
  const date = todayInJakarta();
  const context = await ensureDemoContext();

  if (!context) {
    const tickets = memoryStore().tickets.filter((ticket) => {
      if (ticket.queueDate !== date) return false;
      if (filters?.status && ticket.status !== filters.status) return false;
      if (filters?.serviceId && ticket.serviceId !== filters.serviceId)
        return false;
      return true;
    });
    return sortTickets(tickets);
  }

  const conditions = [
    eq(queueTickets.branchId, context.branchId),
    eq(queueTickets.queueDate, date),
  ];
  if (filters?.status) conditions.push(eq(queueTickets.status, filters.status));
  if (filters?.serviceId)
    conditions.push(eq(queueTickets.serviceId, filters.serviceId));

  const rows = await getDb()
    .select({ ticket: queueTickets, service: services })
    .from(queueTickets)
    .innerJoin(services, eq(services.id, queueTickets.serviceId))
    .where(and(...conditions))
    .orderBy(asc(services.codePrefix), asc(queueTickets.sequenceNumber));

  return rows.map(mapTicket);
}

export async function createTicket(serviceId: string) {
  const date = todayInJakarta();
  const context = await ensureDemoContext();

  if (!context) {
    const store = memoryStore();
    const service = store.services.find(
      (item) => item.id === serviceId && item.isActive,
    );
    if (!service) throw new Error("Layanan tidak ditemukan.");
    const sequenceNumber =
      Math.max(
        0,
        ...store.tickets
          .filter(
            (ticket) =>
              ticket.queueDate === date && ticket.serviceId === service.id,
          )
          .map((ticket) => ticket.sequenceNumber),
      ) + 1;
    const now = new Date().toISOString();
    const ticket: QueueTicket = {
      id: crypto.randomUUID(),
      serviceId: service.id,
      serviceName: service.name,
      codePrefix: service.codePrefix,
      roomName: service.roomName,
      ticketNumber: `${service.codePrefix}${String(sequenceNumber).padStart(3, "0")}`,
      sequenceNumber,
      queueDate: date,
      status: "waiting",
      createdAt: now,
      calledAt: null,
      servingAt: null,
      doneAt: null,
      skippedAt: null,
      cancelledAt: null,
    };
    store.tickets.push(ticket);
    store.events.push({
      id: crypto.randomUUID(),
      ticketId: ticket.id,
      action: "created",
      createdAt: now,
    });
    emitQueueEvent("QUEUE_CREATED", "memory-branch", ticket, now);
    return ticket;
  }

  const db = getDb();
  const [service] = await db
    .select()
    .from(services)
    .where(
      and(
        eq(services.id, serviceId),
        eq(services.branchId, context.branchId),
        eq(services.isActive, true),
      ),
    )
    .limit(1);

  if (!service) throw new Error("Layanan tidak ditemukan.");

  const [sequence] = await db
    .select({ nextSequence: max(queueTickets.sequenceNumber) })
    .from(queueTickets)
    .where(
      and(
        eq(queueTickets.branchId, context.branchId),
        eq(queueTickets.serviceId, serviceId),
        eq(queueTickets.queueDate, date),
      ),
    );
  const sequenceNumber = Number(sequence.nextSequence || 0) + 1;
  const ticketNumber = `${service.codePrefix}${String(sequenceNumber).padStart(3, "0")}`;
  const [createdTicket] = await db
    .insert(queueTickets)
    .values({
      tenantId: context.tenantId,
      branchId: context.branchId,
      serviceId,
      ticketNumber,
      sequenceNumber,
      queueDate: date,
      status: "waiting",
    })
    .returning();

  const ticket = mapTicket({ ticket: createdTicket, service });

  await db.insert(queueEvents).values({
    tenantId: context.tenantId,
    branchId: context.branchId,
    queueTicketId: ticket.id,
    action: "created",
    eventType: eventAfterAction.created,
    toStatus: "waiting",
  });

  await writeAuditLog({
    tenantId: context.tenantId,
    branchId: context.branchId,
    action: "CREATE_TICKET",
    entityType: "queue_ticket",
    entityId: ticket.id,
    metadata: { ticketNumber: ticket.ticketNumber, serviceName: service.name },
  });

  emitQueueEvent("QUEUE_CREATED", context.branchId, ticket);
  return ticket;
}

export async function updateTicketStatus(id: string, action: QueueAction) {
  const nextStatus = statusAfterAction[action];
  const now = new Date();
  const nowIso = now.toISOString();
  const context = await ensureDemoContext();

  if (!context) {
    const store = memoryStore();
    const ticket = store.tickets.find((item) => item.id === id);
    if (!ticket) throw new Error("Antrean tidak ditemukan.");
    assertTransition(ticket.status, action);
    const fromStatus = ticket.status;
    ticket.status = nextStatus;
    const column = timestampColumn[action];
    if (column) {
      (ticket[column] as string | null) = nowIso;
    }
    store.events.push({
      id: crypto.randomUUID(),
      ticketId: ticket.id,
      action,
      createdAt: nowIso,
    });
    emitQueueEvent(eventAfterAction[action], "memory-branch", ticket, nowIso);
    return { ...ticket, previousStatus: fromStatus };
  }

  const db = getDb();
  const [existing] = await db
    .select({ ticket: queueTickets, service: services })
    .from(queueTickets)
    .innerJoin(services, eq(services.id, queueTickets.serviceId))
    .where(
      and(eq(queueTickets.id, id), eq(queueTickets.branchId, context.branchId)),
    )
    .limit(1);

  if (!existing) throw new Error("Antrean tidak ditemukan.");

  const fromStatus = existing.ticket.status as QueueStatus;
  assertTransition(fromStatus, action);

  const [updatedTicket] = await db
    .update(queueTickets)
    .set({
      status: nextStatus,
      calledAt:
        action === "call" || action === "recall"
          ? now
          : existing.ticket.calledAt,
      servingAt: action === "serve" ? now : existing.ticket.servingAt,
      doneAt: action === "done" ? now : existing.ticket.doneAt,
      skippedAt: action === "skip" ? now : existing.ticket.skippedAt,
      cancelledAt: action === "cancel" ? now : existing.ticket.cancelledAt,
      updatedAt: now,
    })
    .where(
      and(eq(queueTickets.id, id), eq(queueTickets.branchId, context.branchId)),
    )
    .returning();

  await db.insert(queueEvents).values({
    tenantId: context.tenantId,
    branchId: context.branchId,
    queueTicketId: id,
    action,
    eventType: eventAfterAction[action],
    fromStatus,
    toStatus: nextStatus,
  });

  const ticket = mapTicket({
    ticket: updatedTicket,
    service: existing.service,
  });

  await writeAuditLog({
    tenantId: context.tenantId,
    branchId: context.branchId,
    action: `TICKET_${action.toUpperCase()}`,
    entityType: "queue_ticket",
    entityId: id,
    metadata: {
      ticketNumber: ticket.ticketNumber,
      fromStatus,
      toStatus: nextStatus,
    },
  });

  emitQueueEvent(eventAfterAction[action], context.branchId, ticket, nowIso);
  return { ...ticket, previousStatus: fromStatus };
}

export async function callNextTicket(serviceId?: string) {
  const tickets = await listTickets({ serviceId });
  const next = tickets.find((ticket) => ticket.status === "waiting");
  if (!next) throw new Error("Tidak ada antrean waiting untuk dipanggil.");
  return updateTicketStatus(next.id, "call");
}

export async function getQueueSummary(): Promise<QueueSummary> {
  const tickets = await listTickets();
  const availableServices = await listServices();
  const counts = {
    waiting: 0,
    called: 0,
    serving: 0,
    done: 0,
    skipped: 0,
    cancelled: 0,
  } satisfies Record<QueueStatus, number>;

  for (const ticket of tickets) {
    counts[ticket.status] += 1;
  }

  const current =
    [...tickets]
      .filter(
        (ticket) => ticket.status === "called" || ticket.status === "serving",
      )
      .sort((a, b) => {
        const left = a.calledAt || a.servingAt || a.createdAt;
        const right = b.calledAt || b.servingAt || b.createdAt;
        return new Date(right).getTime() - new Date(left).getTime();
      })[0] || null;

  return {
    clinicName: CLINIC_NAME,
    branchName: BRANCH_NAME,
    date: todayInJakarta(),
    services: availableServices,
    current,
    next: tickets.filter((ticket) => ticket.status === "waiting").slice(0, 8),
    tickets,
    counts,
  };
}

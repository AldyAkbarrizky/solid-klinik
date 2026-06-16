import { and, eq } from "drizzle-orm";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { queueEvents, queueTickets } from "@/lib/db/schema";
import { writeAuditLog } from "@/lib/audit-log";
import { getDemoSession } from "@/lib/auth/demo-auth";

function todayInJakarta() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function POST() {
  const date = todayInJakarta();

  if (hasDatabaseUrl()) {
    const db = getDb();

    // Get all today's tickets first
    const todaysTickets = await db
      .select({ id: queueTickets.id, branchId: queueTickets.branchId, tenantId: queueTickets.tenantId })
      .from(queueTickets)
      .where(eq(queueTickets.queueDate, date));

    const ticketIds = todaysTickets.map((t) => t.id);

    // Delete queue events for today's tickets
    if (ticketIds.length) {
      await db.delete(queueEvents).where(
        and(
          eq(queueEvents.queueTicketId, ticketIds[0]),
          // This is a simplification; Drizzle doesn't support IN well in some versions
          // We'll delete all events and tickets for today
        ),
      );

      // Delete all today's events using a simpler approach
      for (const id of ticketIds) {
        await db.delete(queueEvents).where(eq(queueEvents.queueTicketId, id));
      }

      // Delete all today's tickets
      await db.delete(queueTickets).where(eq(queueTickets.queueDate, date));
    }

    const session = await getDemoSession();
    const branchId = todaysTickets[0]?.branchId || null;
    const tenantId = todaysTickets[0]?.tenantId || null;

    await writeAuditLog({
      tenantId,
      branchId,
      actor: session,
      action: "RESET_QUEUE",
      entityType: "queue",
      metadata: { date, deletedTickets: ticketIds.length },
    });
  } else {
    // Memory mode: reset in-memory store
    const store = globalThis.solidKlinikMemoryStore;
    if (store) {
      store.tickets = [];
      store.events = [];
    }
  }

  return Response.json({ ok: true, date, message: "Antrean hari ini berhasil direset." });
}

import { eq } from "drizzle-orm";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { services } from "@/lib/db/schema";
import { writeAuditLog } from "@/lib/audit-log";
import { getDemoSession } from "@/lib/auth/demo-auth";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!hasDatabaseUrl()) {
    return Response.json({ error: "Database tidak tersedia." }, { status: 500 });
  }

  const [row] = await getDb()
    .select()
    .from(services)
    .where(eq(services.id, id))
    .limit(1);

  if (!row) {
    return Response.json({ error: "Layanan tidak ditemukan." }, { status: 404 });
  }

  return Response.json({ service: row });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const body = (await request.json().catch(() => ({}))) as {
    name?: string;
    codePrefix?: string;
    roomName?: string;
    isActive?: boolean;
  };

  if (!hasDatabaseUrl()) {
    return Response.json({ error: "Database tidak tersedia." }, { status: 500 });
  }

  const [existing] = await getDb()
    .select()
    .from(services)
    .where(eq(services.id, id))
    .limit(1);

  if (!existing) {
    return Response.json({ error: "Layanan tidak ditemukan." }, { status: 404 });
  }

  const updateData: Record<string, unknown> = { updatedAt: new Date() };
  if (body.name !== undefined) updateData.name = body.name;
  if (body.codePrefix !== undefined) updateData.codePrefix = body.codePrefix.toUpperCase();
  if (body.roomName !== undefined) updateData.roomName = body.roomName;
  if (body.isActive !== undefined) updateData.isActive = body.isActive;

  const [updated] = await getDb()
    .update(services)
    .set(updateData)
    .where(eq(services.id, id))
    .returning();

  const session = await getDemoSession();
  await writeAuditLog({
    tenantId: existing.tenantId,
    branchId: existing.branchId,
    actor: session,
    action: "UPDATE_SERVICE",
    entityType: "service",
    entityId: id,
    metadata: { changes: body },
  });

  return Response.json({ service: updated });
}

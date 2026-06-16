import { and, asc, eq } from "drizzle-orm";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { branches, services, tenants } from "@/lib/db/schema";
import { writeAuditLog } from "@/lib/audit-log";
import { getDemoSession } from "@/lib/auth/demo-auth";

const DEFAULT_TENANT_SLUG = "solid-klinik-demo";
const DEFAULT_BRANCH_NAME = "Klinik Utama";

async function getBranchContext() {
  if (!hasDatabaseUrl()) return null;
  const db = getDb();
  const [tenant] = await db
    .select()
    .from(tenants)
    .where(eq(tenants.slug, DEFAULT_TENANT_SLUG))
    .limit(1);
  if (!tenant) return null;
  const [branch] = await db
    .select()
    .from(branches)
    .where(and(eq(branches.tenantId, tenant.id), eq(branches.name, DEFAULT_BRANCH_NAME)))
    .limit(1);
  if (!branch) return null;
  return { tenantId: tenant.id, branchId: branch.id };
}

export async function GET() {
  const ctx = await getBranchContext();
  if (!ctx) {
    return Response.json({ services: [] });
  }

  const rows = await getDb()
    .select()
    .from(services)
    .where(eq(services.branchId, ctx.branchId))
    .orderBy(asc(services.codePrefix));

  return Response.json({ services: rows });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    name?: string;
    codePrefix?: string;
    roomName?: string;
  };

  if (!body.name || !body.codePrefix || !body.roomName) {
    return Response.json({ error: "Nama, kode prefix, dan ruangan wajib diisi." }, { status: 400 });
  }

  const ctx = await getBranchContext();
  if (!ctx) {
    return Response.json({ error: "Database tidak tersedia." }, { status: 500 });
  }

  try {
    const [created] = await getDb()
      .insert(services)
      .values({
        tenantId: ctx.tenantId,
        branchId: ctx.branchId,
        name: body.name,
        codePrefix: body.codePrefix.toUpperCase(),
        roomName: body.roomName,
        isActive: true,
      })
      .returning();

    const session = await getDemoSession();
    await writeAuditLog({
      tenantId: ctx.tenantId,
      branchId: ctx.branchId,
      actor: session,
      action: "CREATE_SERVICE",
      entityType: "service",
      entityId: created.id,
      metadata: { name: body.name, codePrefix: body.codePrefix },
    });

    return Response.json({ service: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal membuat layanan.";
    if (message.includes("unique") || message.includes("duplicate")) {
      return Response.json({ error: "Kode prefix sudah digunakan untuk cabang ini." }, { status: 409 });
    }
    return Response.json({ error: message }, { status: 400 });
  }
}

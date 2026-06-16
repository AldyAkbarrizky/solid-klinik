import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { auditLogs } from "@/lib/db/schema";
import type { DemoSession } from "@/lib/auth/demo-auth";

type AuditInput = {
  tenantId?: string | null;
  branchId?: string | null;
  actor?: DemoSession | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
};

export async function writeAuditLog(input: AuditInput) {
  if (!hasDatabaseUrl()) return;

  try {
    await getDb()
      .insert(auditLogs)
      .values({
        tenantId: input.tenantId || null,
        branchId: input.branchId || null,
        actorName: input.actor?.name || "System",
        actorRole: input.actor?.role || "system",
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId || null,
        metadata: JSON.stringify(input.metadata || {}),
      });
  } catch {
    // Audit log failure should never break the main operation.
    // Run `npm run db:migrate` if the sk_audit_logs table is missing.
  }
}

import "dotenv/config";
import { eq } from "drizzle-orm";
import { getDb } from "../src/lib/db/client";
import { branches, doctors, services, tenants, users } from "../src/lib/db/schema";

const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME || "Solid Klinik";
const branchName = process.env.NEXT_PUBLIC_BRANCH_NAME || "Klinik Utama";
const tenantSlug = "solid-klinik-demo";

const demoServices = [
  { name: "Poli Umum", codePrefix: "A", roomName: "Ruang 1", doctorName: "dr. Andini Pratama" },
  { name: "Poli Gigi", codePrefix: "G", roomName: "Ruang 2", doctorName: "drg. Bima Santoso" },
  { name: "Farmasi", codePrefix: "F", roomName: "Farmasi", doctorName: "Petugas Farmasi" },
];

async function main() {
  const db = getDb();

  const [tenant] = await db
    .insert(tenants)
    .values({
      name: clinicName,
      slug: tenantSlug,
      status: "active",
    })
    .onConflictDoUpdate({
      target: tenants.slug,
      set: {
        name: clinicName,
        status: "active",
        updatedAt: new Date(),
      },
    })
    .returning();

  const existingBranch = await db
    .select()
    .from(branches)
    .where(eq(branches.tenantId, tenant.id))
    .limit(1);

  const [activeBranch] = existingBranch.length
    ? existingBranch
    : await db
        .insert(branches)
        .values({
          tenantId: tenant.id,
          name: branchName,
          address: "Jl. Sehat No. 1",
          phone: "021-555-0101",
          isActive: true,
        })
        .returning();

  for (const item of demoServices) {
    const [service] = await db
      .insert(services)
      .values({
        tenantId: tenant.id,
        branchId: activeBranch.id,
        name: item.name,
        codePrefix: item.codePrefix,
        roomName: item.roomName,
        isActive: true,
      })
      .onConflictDoUpdate({
        target: [services.branchId, services.codePrefix],
        set: {
          name: item.name,
          roomName: item.roomName,
          isActive: true,
          updatedAt: new Date(),
        },
      })
      .returning();

    const existingDoctor = await db
      .select()
      .from(doctors)
      .where(eq(doctors.serviceId, service.id))
      .limit(1);

    if (!existingDoctor.length) {
      await db.insert(doctors).values({
        tenantId: tenant.id,
        branchId: activeBranch.id,
        serviceId: service.id,
        name: item.doctorName,
        isActive: true,
      });
    }
  }

  const demoUsers = [
    { name: "Admin Demo", email: "admin@solidklinik.test", role: "clinic_admin" },
    { name: "Resepsionis Demo", email: "receptionist@solidklinik.test", role: "receptionist" },
    { name: "Staff Poli Demo", email: "staff@solidklinik.test", role: "staff" },
    { name: "Display Demo", email: "display@solidklinik.test", role: "display" },
  ];

  for (const user of demoUsers) {
    await db
      .insert(users)
      .values({
        tenantId: tenant.id,
        name: user.name,
        email: user.email,
        role: user.role,
        passwordHash: "demo-password-hash-placeholder",
        isActive: true,
      })
      .onConflictDoUpdate({
        target: users.email,
        set: {
          name: user.name,
          role: user.role,
          isActive: true,
          updatedAt: new Date(),
        },
      });
  }

  console.log(`Seed complete: ${clinicName} / ${branchName}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

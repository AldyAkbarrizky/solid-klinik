import { cookies } from "next/headers";

export type DemoRole = "clinic_admin" | "receptionist" | "staff" | "owner" | "display";

export type DemoSession = {
  name: string;
  email: string;
  role: DemoRole;
};

export const demoUsers: Record<DemoRole, DemoSession> = {
  clinic_admin: {
    name: "Admin Demo",
    email: "admin@solidklinik.test",
    role: "clinic_admin",
  },
  receptionist: {
    name: "Resepsionis Demo",
    email: "receptionist@solidklinik.test",
    role: "receptionist",
  },
  staff: {
    name: "Staff Poli Demo",
    email: "staff@solidklinik.test",
    role: "staff",
  },
  owner: {
    name: "Owner Demo",
    email: "owner@solidklinik.test",
    role: "owner",
  },
  display: {
    name: "Display Demo",
    email: "display@solidklinik.test",
    role: "display",
  },
};

export const sessionCookieName = "solid_klinik_demo_session";

export function encodeSession(session: DemoSession) {
  return Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
}

export function decodeSession(value?: string | null): DemoSession | null {
  if (!value) return null;

  try {
    const session = JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as DemoSession;
    if (!session.role || !demoUsers[session.role]) return null;
    return session;
  } catch {
    return null;
  }
}

export async function getDemoSession() {
  const cookieStore = await cookies();
  return decodeSession(cookieStore.get(sessionCookieName)?.value);
}

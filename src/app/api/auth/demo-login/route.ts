import { cookies } from "next/headers";
import {
  demoUsers,
  encodeSession,
  sessionCookieName,
  type DemoRole,
} from "@/lib/auth/demo-auth";
import { writeAuditLog } from "@/lib/audit-log";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { role?: DemoRole };
  const session = body.role ? demoUsers[body.role] : null;

  if (!session) {
    return Response.json({ error: "Role demo tidak valid." }, { status: 400 });
  }

  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, encodeSession(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  await writeAuditLog({
    actor: session,
    action: "LOGIN",
    entityType: "auth",
    metadata: { role: session.role },
  });

  return Response.json({ user: session });
}

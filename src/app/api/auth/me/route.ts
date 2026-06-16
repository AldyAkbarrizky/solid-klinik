import { getDemoSession } from "@/lib/auth/demo-auth";

export async function GET() {
  return Response.json({ user: await getDemoSession() });
}

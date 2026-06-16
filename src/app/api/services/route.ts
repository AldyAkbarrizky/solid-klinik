import { listServices } from "@/lib/queue-store";

export async function GET() {
  return Response.json({ services: await listServices() });
}

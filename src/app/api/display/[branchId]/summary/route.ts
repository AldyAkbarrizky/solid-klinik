import { getQueueSummary } from "@/lib/queue-store";

export async function GET() {
  return Response.json({ summary: await getQueueSummary() });
}

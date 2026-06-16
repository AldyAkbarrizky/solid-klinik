import {
  callNextTicket,
  createTicket,
  listTickets,
  type QueueStatus,
} from "@/lib/queue-store";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const status = url.searchParams.get("status") as QueueStatus | null;
  const serviceId = url.searchParams.get("serviceId") || undefined;

  return Response.json({
    tickets: await listTickets({
      status: status || undefined,
      serviceId,
    }),
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    serviceId?: string;
    action?: "call-next";
  };

  try {
    const ticket =
      body.action === "call-next"
        ? await callNextTicket(body.serviceId)
        : await createTicket(String(body.serviceId || ""));

    return Response.json({ ticket });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Gagal memproses antrean." },
      { status: 400 },
    );
  }
}

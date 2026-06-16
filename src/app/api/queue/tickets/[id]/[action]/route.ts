import {
  updateTicketStatus,
  type QueueAction,
} from "@/lib/queue-store";

const allowedActions = new Set<QueueAction>([
  "call",
  "recall",
  "serve",
  "done",
  "skip",
  "cancel",
]);

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ id: string; action: string }> },
) {
  const { id, action } = await context.params;

  if (!allowedActions.has(action as QueueAction)) {
    return Response.json({ error: "Aksi antrean tidak valid." }, { status: 400 });
  }

  try {
    const ticket = await updateTicketStatus(id, action as QueueAction);
    return Response.json({ ticket });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Gagal memperbarui antrean." },
      { status: 400 },
    );
  }
}

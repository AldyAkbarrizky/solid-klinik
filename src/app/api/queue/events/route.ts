import { subscribeQueueEvents } from "@/lib/realtime/queue-events";

export const dynamic = "force-dynamic";

export async function GET() {
  const encoder = new TextEncoder();
  let heartbeat: ReturnType<typeof setInterval> | undefined;
  let unsubscribe: (() => void) | undefined;
  let isOpen = true;

  function cleanup() {
    isOpen = false;
    if (heartbeat) clearInterval(heartbeat);
    unsubscribe?.();
  }

  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode("event: connected\ndata: {\"ok\":true}\n\n"));

      heartbeat = setInterval(() => {
        if (!isOpen) return;
        try {
          controller.enqueue(encoder.encode("event: heartbeat\ndata: {}\n\n"));
        } catch {
          cleanup();
        }
      }, 15000);

      unsubscribe = subscribeQueueEvents((event) => {
        if (!isOpen) return;
        try {
          controller.enqueue(
            encoder.encode(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`),
          );
        } catch {
          cleanup();
        }
      });
    },
    cancel() {
      cleanup();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

import type { QueueStatus } from "@/lib/queue-store";

export type QueueEventType =
  | "QUEUE_CREATED"
  | "QUEUE_CALLED"
  | "QUEUE_RECALLED"
  | "QUEUE_SERVING"
  | "QUEUE_DONE"
  | "QUEUE_SKIPPED"
  | "QUEUE_CANCELLED";

export type QueueEventPayload = {
  type: QueueEventType;
  branchId: string;
  serviceId: string;
  ticketId: string;
  ticketNumber: string;
  serviceName: string;
  roomName: string;
  status: QueueStatus;
  occurredAt: string;
};

type QueueListener = (event: QueueEventPayload) => void;

declare global {
  var solidKlinikQueueListeners: Set<QueueListener> | undefined;
}

function listeners() {
  if (!globalThis.solidKlinikQueueListeners) {
    globalThis.solidKlinikQueueListeners = new Set();
  }

  return globalThis.solidKlinikQueueListeners;
}

export function subscribeQueueEvents(listener: QueueListener) {
  listeners().add(listener);

  return () => {
    listeners().delete(listener);
  };
}

export function publishQueueEvent(event: QueueEventPayload) {
  const activeListeners = listeners();
  for (const listener of activeListeners) {
    try {
      listener(event);
    } catch {
      activeListeners.delete(listener);
    }
  }
}

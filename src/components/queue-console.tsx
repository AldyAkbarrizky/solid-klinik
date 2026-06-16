"use client";

import {
  Activity,
  CheckCircle2,
  Clock3,
  DoorOpen,
  Maximize,
  Megaphone,
  Minimize,
  MonitorUp,
  PauseCircle,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  SkipForward,
  Stethoscope,
  Trash2,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { QueueStatus, QueueSummary, QueueTicket } from "@/lib/queue-store";
import type {
  QueueEventPayload,
  QueueEventType,
} from "@/lib/realtime/queue-events";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type QueueConsoleMode = "overview" | "receptionist" | "staff" | "display";

type QueueConsoleProps = {
  mode: QueueConsoleMode;
};

type ApiSummary = {
  summary: QueueSummary;
};

const statusLabel: Record<QueueStatus, string> = {
  waiting: "Menunggu",
  called: "Dipanggil",
  serving: "Dilayani",
  done: "Selesai",
  skipped: "Dilewati",
  cancelled: "Dibatalkan",
};

const statusClass: Record<QueueStatus, string> = {
  waiting: "status-waiting",
  called: "status-called",
  serving: "status-serving",
  done: "status-done",
  skipped: "status-skipped",
  cancelled: "status-cancelled",
};

const realtimeEventTypes: QueueEventType[] = [
  "QUEUE_CREATED",
  "QUEUE_CALLED",
  "QUEUE_RECALLED",
  "QUEUE_SERVING",
  "QUEUE_DONE",
  "QUEUE_SKIPPED",
  "QUEUE_CANCELLED",
];

function formatTime(value?: string | null) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

function useClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("id-ID", {
          weekday: "long",
          day: "2-digit",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Jakarta",
        }).format(new Date()),
      );
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

function spokenTicketNumber(ticketNumber: string) {
  const prefix = ticketNumber.match(/[A-Za-z]+/)?.[0] || "";
  const digits = ticketNumber.match(/\d+/)?.[0] || "";
  const digitText = digits.split("").join(" ");
  return `${prefix.split("").join(" ")} ${digitText}`.trim();
}

function speakQueueCall(event: QueueEventPayload) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(
    `Nomor antrean ${spokenTicketNumber(event.ticketNumber)}, silakan menuju ${event.serviceName}, ${event.roomName}.`,
  );
  utterance.lang = "id-ID";
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

export function QueueConsole({ mode }: QueueConsoleProps) {
  const [summary, setSummary] = useState<QueueSummary | null>(null);
  const [selectedService, setSelectedService] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<QueueStatus | "all">(
    "all",
  );
  const [notice, setNotice] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const [realtimeState, setRealtimeState] = useState<
    "connecting" | "live" | "fallback"
  >("connecting");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const spokenEventRef = useRef("");
  const selectedServiceRef = useRef(selectedService);
  selectedServiceRef.current = selectedService;
  const hasInitializedRef = useRef(false);
  const clock = useClock();

  async function loadSummary() {
    const response = await fetch("/api/display/main/summary", {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Gagal memuat ringkasan antrean.");
    const data = (await response.json()) as ApiSummary;
    setSummary(data.summary);
    // Only auto-select first service on initial load, never override user selection
    if (!hasInitializedRef.current && data.summary.services.length) {
      setSelectedService(data.summary.services[0].id);
      hasInitializedRef.current = true;
    }
  }

  useEffect(() => {
    const initialLoad = window.setTimeout(() => {
      loadSummary().catch((loadError) => setError(loadError.message));
    }, 0);
    const timer = window.setInterval(() => {
      loadSummary().catch((loadError) => setError(loadError.message));
    }, 3000);
    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(timer);
    };
    // selectedService is intentionally excluded so polling does not reset user filters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof EventSource === "undefined") {
      const fallbackTimer = window.setTimeout(
        () => setRealtimeState("fallback"),
        0,
      );
      return () => window.clearTimeout(fallbackTimer);
    }

    const source = new EventSource("/api/queue/events");
    source.addEventListener("connected", () => setRealtimeState("live"));
    source.addEventListener("heartbeat", () => setRealtimeState("live"));
    source.onerror = () => setRealtimeState("fallback");

    const handleQueueEvent = (message: MessageEvent<string>) => {
      setRealtimeState("live");
      const event = JSON.parse(message.data) as QueueEventPayload;
      if (
        (event.type === "QUEUE_CALLED" || event.type === "QUEUE_RECALLED") &&
        mode === "display"
      ) {
        const eventKey = `${event.type}:${event.ticketId}:${event.occurredAt}`;
        if (spokenEventRef.current !== eventKey) {
          spokenEventRef.current = eventKey;
          speakQueueCall(event);
        }
      }
      loadSummary().catch((loadError) => setError(loadError.message));
    };

    for (const eventType of realtimeEventTypes) {
      source.addEventListener(eventType, handleQueueEvent);
    }

    return () => {
      for (const eventType of realtimeEventTypes) {
        source.removeEventListener(eventType, handleQueueEvent);
      }
      source.close();
    };
    // loadSummary intentionally uses the latest closure state managed by polling and actions.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const filteredTickets = useMemo(() => {
    const tickets = summary?.tickets || [];
    return tickets.filter((ticket) => {
      if (
        selectedService &&
        ticket.serviceId !== selectedService &&
        mode === "staff"
      )
        return false;
      if (selectedStatus !== "all" && ticket.status !== selectedStatus)
        return false;
      return true;
    });
  }, [mode, selectedService, selectedStatus, summary?.tickets]);

  const selectedServiceData = summary?.services.find(
    (service) => service.id === selectedService,
  );
  const currentForStaff = filteredTickets.find(
    (ticket) => ticket.status === "called" || ticket.status === "serving",
  );
  const waitingForStaff = filteredTickets.filter(
    (ticket) => ticket.status === "waiting",
  );

  // Compute next ticket numbers per service
  const nextNumbers = useMemo(() => {
    const tickets = summary?.tickets || [];
    const services = summary?.services || [];
    return services.map((service) => {
      const serviceTickets = tickets.filter((t) => t.serviceId === service.id);
      const maxSeq = Math.max(
        0,
        ...serviceTickets.map((t) => t.sequenceNumber),
      );
      return {
        serviceId: service.id,
        codePrefix: service.codePrefix,
        nextNumber: `${service.codePrefix}${String(maxSeq + 1).padStart(3, "0")}`,
      };
    });
  }, [summary?.tickets, summary?.services]);

  function getNextNumber(serviceId: string) {
    return (
      nextNumbers.find((n) => n.serviceId === serviceId)?.nextNumber || "-"
    );
  }

  // Display-mode: filter tickets & current by selected service
  const displayTickets = useMemo(() => {
    const tickets = summary?.tickets || [];
    if (!selectedService) return tickets;
    return tickets.filter((t) => t.serviceId === selectedService);
  }, [summary?.tickets, selectedService]);

  const displayCurrent = useMemo(() => {
    const candidates = [...displayTickets].filter(
      (t) => t.status === "called" || t.status === "serving",
    );
    if (candidates.length) {
      candidates.sort((a, b) => {
        const left = a.calledAt || a.servingAt || a.createdAt;
        const right = b.calledAt || b.servingAt || b.createdAt;
        return new Date(right).getTime() - new Date(left).getTime();
      });
      return candidates[0];
    }
    if (!selectedService) return summary?.current || null;
    return null;
  }, [displayTickets, selectedService, summary?.current]);

  const displayNext = useMemo(() => {
    return displayTickets.filter((t) => t.status === "waiting").slice(0, 8);
  }, [displayTickets]);

  const displayServiceLabel = useMemo(() => {
    if (!selectedService) return "Semua Poli";
    const svc = summary?.services.find((s) => s.id === selectedService);
    return svc ? `${svc.name} (${svc.roomName})` : "Semua Poli";
  }, [selectedService, summary?.services]);

  async function runAction(label: string, request: () => Promise<Response>) {
    setIsBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await request();
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        ticket?: QueueTicket;
      };
      if (!response.ok) throw new Error(data.error || "Aksi antrean gagal.");
      if (data.ticket) {
        setNotice(`${label}: ${data.ticket.ticketNumber}`);
      }
      await loadSummary();
    } catch (actionError) {
      setError(
        actionError instanceof Error
          ? actionError.message
          : "Aksi antrean gagal.",
      );
    } finally {
      setIsBusy(false);
    }
  }

  function createQueueTicket(serviceId: string) {
    return runAction("Nomor dibuat", () =>
      fetch("/api/queue/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId }),
      }),
    );
  }

  function callNext() {
    return runAction("Dipanggil", () =>
      fetch("/api/queue/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "call-next",
          serviceId: selectedService || undefined,
        }),
      }),
    );
  }

  function updateTicket(ticket: QueueTicket, action: string, label: string) {
    return runAction(label, () =>
      fetch(`/api/queue/tickets/${ticket.id}/${action}`, {
        method: "PATCH",
      }),
    );
  }

  if (!summary) {
    return (
      <main className="app-shell loading-state">
        <RefreshCw className="spin" aria-hidden="true" />
        <p>Memuat panel antrean Solid Klinik...</p>
      </main>
    );
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  }

  function printTicket(ticket: QueueTicket) {
    const printWindow = window.open("", "_blank", "width=320,height=480");
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head><title>Tiket ${ticket.ticketNumber}</title></head>
        <body style="font-family: monospace; padding: 20px; text-align: center;">
          <h2 style="margin:0">${summary?.clinicName || "Solid Klinik"}</h2>
          <p style="margin:4px 0;color:#666">${summary?.branchName || ""}</p>
          <hr />
          <h1 style="font-size:48px;margin:12px 0">${ticket.ticketNumber}</h1>
          <p style="font-size:18px;margin:4px 0"><strong>${ticket.serviceName}</strong></p>
          <p style="margin:4px 0">${ticket.roomName}</p>
          <p style="margin:16px 0;color:#666">${new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          <hr />
          <p style="font-size:12px;color:#999">Harap tunggu panggilan</p>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  }

  async function resetQueue() {
    setIsBusy(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/queue/reset", { method: "POST" });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) throw new Error(data.error || "Gagal mereset antrean.");
      setNotice(data.message || "Antrean berhasil direset.");
      await loadSummary();
    } catch (resetError) {
      setError(
        resetError instanceof Error
          ? resetError.message
          : "Gagal mereset antrean.",
      );
    } finally {
      setIsBusy(false);
    }
  }

  if (mode === "display") {
    return (
      <main className="display-screen">
        <section className="display-topbar" aria-label="Informasi display">
          <div>
            <p>{summary.branchName}</p>
            <h1>{summary.clinicName}</h1>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              aria-label="Filter poli"
              style={{
                minHeight: 44,
                border: "1px solid rgba(236,254,255,0.3)",
                borderRadius: 8,
                padding: "0 12px",
                color: "#ecfeff",
                background: "rgba(255,255,255,0.1)",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              <option value="">Semua Poli</option>
              {summary.services
                .filter((s) => s.isActive)
                .map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.codePrefix} - {service.name}
                  </option>
                ))}
            </select>
            <time>{clock}</time>
            <button
              className="icon-button"
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Keluar fullscreen" : "Fullscreen"}
              style={{
                color: "#c9fbff",
                borderColor: "rgba(236,254,255,0.3)",
                background: "rgba(255,255,255,0.1)",
              }}
            >
              {isFullscreen ? <Minimize size={22} /> : <Maximize size={22} />}
            </button>
            <small className={`connection-badge ${realtimeState}`}>
              {realtimeState === "live" ? "Realtime" : "Polling"}
            </small>
          </div>
        </section>

        <section className="display-grid" aria-label="Antrean saat ini">
          <div className="display-current">
            <span>Nomor Dipanggil</span>
            <strong>{displayCurrent?.ticketNumber || "-"}</strong>
            <p>
              {displayCurrent?.serviceName || "Belum ada antrean dipanggil"}
            </p>
            <small>{displayCurrent?.roomName || displayServiceLabel}</small>
          </div>

          <div className="display-next">
            <h2>Antrean Berikutnya - {displayServiceLabel}</h2>
            <div className="display-next-list">
              {displayNext.length ? (
                displayNext.map((ticket) => (
                  <div key={ticket.id} className="display-next-row">
                    <strong>{ticket.ticketNumber}</strong>
                    <span>{ticket.serviceName}</span>
                    <small>{ticket.roomName}</small>
                  </div>
                ))
              ) : (
                <p className="muted">Belum ada antrean menunggu.</p>
              )}
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Tahap 1 - Antrean Klinik</p>
          <h1>Solid Klinik</h1>
          <span>
            {summary.branchName} - {clock}
          </span>
          <small className={`connection-badge ${realtimeState}`}>
            {realtimeState === "live" ? "Realtime aktif" : "Fallback polling"}
          </small>
        </div>
        <nav aria-label="Navigasi panel">
          <Link className={mode === "overview" ? "active" : ""} href="/">
            <Activity size={18} aria-hidden="true" />
            Ringkasan
          </Link>
          <Link
            className={mode === "receptionist" ? "active" : ""}
            href="/receptionist/queue"
          >
            <Plus size={18} aria-hidden="true" />
            Resepsionis
          </Link>
          <Link
            className={mode === "staff" ? "active" : ""}
            href="/staff/queue"
          >
            <Stethoscope size={18} aria-hidden="true" />
            Staff
          </Link>
          <Link href="/display/main" target="_blank">
            <MonitorUp size={18} aria-hidden="true" />
            Display
          </Link>
        </nav>
      </header>

      {(notice || error) && (
        <div className={error ? "notice error" : "notice"} role="status">
          {error || notice}
        </div>
      )}

      <section className="metric-grid" aria-label="Ringkasan antrean">
        <Metric
          icon={<Clock3 size={20} />}
          label="Menunggu"
          value={summary.counts.waiting}
        />
        <Metric
          icon={<Megaphone size={20} />}
          label="Dipanggil"
          value={summary.counts.called}
        />
        <Metric
          icon={<DoorOpen size={20} />}
          label="Dilayani"
          value={summary.counts.serving}
        />
        <Metric
          icon={<CheckCircle2 size={20} />}
          label="Selesai"
          value={summary.counts.done}
        />
      </section>

      {mode === "receptionist" && (
        <section className="workband" aria-label="Panel resepsionis">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Panel Resepsionis</p>
              <h2>Buat nomor antrean</h2>
            </div>
            <button
              className="icon-button"
              type="button"
              onClick={() => loadSummary()}
              aria-label="Muat ulang"
            >
              <RefreshCw size={18} aria-hidden="true" />
            </button>
          </div>
          <p
            style={{
              margin: "0 0 14px",
              color: "var(--muted)",
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            Klik tombol di bawah untuk membuat nomor antrean baru
          </p>
          <div className="service-actions">
            {summary.services.map((service) => (
              <Button
                key={service.id}
                variant="outline"
                className="service-button"
                onClick={() => createQueueTicket(service.id)}
                disabled={isBusy || !service.isActive}
              >
                <span>{service.name}</span>
                <strong>{getNextNumber(service.id)}</strong>
                <small>{service.roomName}</small>
              </Button>
            ))}
          </div>
          <div
            style={{
              marginTop: 22,
              paddingTop: 22,
              borderTop: "1px solid var(--border)",
              display: "flex",
              gap: 10,
            }}
          >
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" disabled={isBusy}>
                  <Trash2 size={18} />
                  Reset Antrean Hari Ini
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset Antrean Hari Ini?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Semua tiket antrean hari ini akan dihapus permanen. Aksi ini
                    tidak dapat dibatalkan.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Batal</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={resetQueue}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Ya, Reset
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </section>
      )}

      {mode === "staff" && (
        <section className="workband" aria-label="Panel staff poli">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Panel Petugas Poli/Loket</p>
              <h2>Panggil dan proses antrean</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label
                htmlFor="staff-service-select"
                style={{
                  fontWeight: 800,
                  fontSize: 13,
                  color: "var(--muted)",
                  textTransform: "uppercase",
                }}
              >
                Pilih Poli Aktif
              </label>
              <select
                id="staff-service-select"
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
                aria-label="Pilih layanan"
                style={{ minWidth: 280 }}
              >
                {summary.services
                  .filter((s) => s.isActive)
                  .map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.codePrefix} - {service.name} ({service.roomName})
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="staff-grid">
            <div className="current-ticket">
              <span>Aktif</span>
              <strong>{currentForStaff?.ticketNumber || "-"}</strong>
              <p>
                {currentForStaff?.serviceName ||
                  selectedServiceData?.name ||
                  "Pilih layanan"}
              </p>
              <small>
                {currentForStaff?.roomName ||
                  selectedServiceData?.roomName ||
                  "-"}
              </small>
            </div>
            <div className="staff-actions">
              <Button onClick={callNext} disabled={isBusy}>
                <Megaphone size={20} />
                Panggil Berikutnya
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  currentForStaff &&
                  updateTicket(currentForStaff, "recall", "Dipanggil ulang")
                }
                disabled={isBusy || !currentForStaff}
              >
                <RotateCcw size={20} />
                Panggil Ulang
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  currentForStaff &&
                  updateTicket(currentForStaff, "serve", "Sedang dilayani")
                }
                disabled={isBusy || !currentForStaff}
              >
                <PauseCircle size={20} />
                Layani
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  currentForStaff &&
                  updateTicket(currentForStaff, "done", "Selesai")
                }
                disabled={isBusy || !currentForStaff}
              >
                <CheckCircle2 size={20} />
                Selesai
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  currentForStaff &&
                  updateTicket(currentForStaff, "skip", "Dilewati")
                }
                disabled={isBusy || !currentForStaff}
              >
                <SkipForward size={20} />
                Lewati
              </Button>
            </div>
          </div>

          <div
            className="queue-strip"
            aria-label="Antrean menunggu untuk layanan terpilih"
          >
            {waitingForStaff.slice(0, 6).map((ticket) => (
              <span key={ticket.id}>{ticket.ticketNumber}</span>
            ))}
            {!waitingForStaff.length && (
              <p className="muted">Tidak ada antrean menunggu.</p>
            )}
          </div>
        </section>
      )}

      <section className="queue-section" aria-label="Daftar antrean hari ini">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Hari Ini</p>
            <h2>Daftar antrean</h2>
          </div>
          <select
            value={selectedStatus}
            onChange={(event) =>
              setSelectedStatus(event.target.value as QueueStatus | "all")
            }
            aria-label="Filter status"
          >
            <option value="all">Semua status</option>
            {Object.entries(statusLabel).map(([status, label]) => (
              <option key={status} value={status}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="queue-table" role="table" aria-label="Tabel antrean">
          <div className="queue-row queue-head" role="row">
            <span>Nomor</span>
            <span>Layanan</span>
            <span>Ruangan</span>
            <span>Status</span>
            <span>Waktu</span>
            <span>Aksi</span>
          </div>
          {filteredTickets.map((ticket) => (
            <div className="queue-row" role="row" key={ticket.id}>
              <strong>{ticket.ticketNumber}</strong>
              <span>{ticket.serviceName}</span>
              <span>{ticket.roomName}</span>
              <Badge className={statusClass[ticket.status]} variant="outline">
                {statusLabel[ticket.status]}
              </Badge>
              <span>{formatTime(ticket.calledAt || ticket.createdAt)}</span>
              <div className="row-actions">
                {mode === "receptionist" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Cetak tiket"
                    onClick={() => printTicket(ticket)}
                  >
                    <Printer size={16} />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  title="Panggil"
                  onClick={() => updateTicket(ticket, "call", "Dipanggil")}
                  disabled={
                    isBusy ||
                    ticket.status === "done" ||
                    ticket.status === "cancelled"
                  }
                >
                  <Megaphone size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Batalkan"
                  onClick={() => updateTicket(ticket, "cancel", "Dibatalkan")}
                  disabled={
                    isBusy ||
                    ticket.status === "done" ||
                    ticket.status === "cancelled"
                  }
                >
                  <XCircle size={16} />
                </Button>
              </div>
            </div>
          ))}
          {!filteredTickets.length && (
            <p className="empty-state">Belum ada antrean untuk filter ini.</p>
          )}
        </div>
      </section>
    </main>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) {
  return (
    <Card
      className="rounded-lg shadow-[var(--shadow)] min-h-[120px]"
      style={{ borderColor: "var(--border)" }}
    >
      <CardContent className="flex flex-col gap-2 p-5">
        <span className="text-primary">{icon}</span>
        <p className="text-muted-foreground font-bold text-sm m-0">{label}</p>
        <strong className="text-4xl">{value}</strong>
      </CardContent>
    </Card>
  );
}

"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import {
  Check,
  Pencil,
  Plus,
  Power,
  PowerOff,
  RefreshCw,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ServiceRow = {
  id: string;
  name: string;
  codePrefix: string;
  roomName: string;
  isActive: boolean;
  createdAt: string;
};

type ServiceForm = {
  name: string;
  codePrefix: string;
  roomName: string;
};

const emptyForm: ServiceForm = { name: "", codePrefix: "", roomName: "" };

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceForm>(emptyForm);

  const loadServices = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/services");
      const data = (await res.json()) as { services: ServiceRow[] };
      setServices(data.services || []);
    } catch {
      setError("Gagal memuat daftar layanan.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadServices();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadServices]);

  function clearNotice() {
    setError("");
    setNotice("");
  }

  function startAdd() {
    clearNotice();
    setEditingId("new");
    setForm(emptyForm);
  }

  function startEdit(service: ServiceRow) {
    clearNotice();
    setEditingId(service.id);
    setForm({
      name: service.name,
      codePrefix: service.codePrefix,
      roomName: service.roomName,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function submitForm(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.codePrefix.trim() || !form.roomName.trim()) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    setBusy(true);
    clearNotice();

    try {
      const isNew = editingId === "new";
      const url = isNew
        ? "/api/admin/services"
        : `/api/admin/services/${editingId}`;
      const method = isNew ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        error?: string;
        service?: ServiceRow;
      };
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan layanan.");
      setNotice(
        isNew
          ? "Layanan berhasil ditambahkan."
          : "Layanan berhasil diperbarui.",
      );
      setEditingId(null);
      setForm(emptyForm);
      await loadServices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan layanan.");
    } finally {
      setBusy(false);
    }
  }

  async function toggleActive(service: ServiceRow) {
    setBusy(true);
    clearNotice();
    try {
      const res = await fetch(`/api/admin/services/${service.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !service.isActive }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok)
        throw new Error(data.error || "Gagal mengubah status layanan.");
      setNotice(
        service.isActive
          ? "Layanan dinonaktifkan."
          : "Layanan diaktifkan kembali.",
      );
      await loadServices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengubah status.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Admin Panel</p>
          <h2>Kelola Layanan / Poli</h2>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Button
            variant="ghost"
            size="icon"
            onClick={loadServices}
            disabled={busy}
            aria-label="Muat ulang"
          >
            <RefreshCw size={18} />
          </Button>
          {editingId !== "new" && (
            <Button onClick={startAdd} disabled={busy}>
              <Plus size={18} />
              Tambah Layanan
            </Button>
          )}
        </div>
      </div>

      {(notice || error) && (
        <div className={error ? "notice error" : "notice"} role="status">
          {error || notice}
        </div>
      )}

      {editingId === "new" && (
        <ServiceFormCard
          form={form}
          setForm={setForm}
          onSubmit={submitForm}
          onCancel={cancelEdit}
          busy={busy}
          submitLabel="Simpan"
        />
      )}

      {loading ? (
        <div className="loading-state" style={{ minHeight: 200 }}>
          <p>Memuat daftar layanan...</p>
        </div>
      ) : (
        <div className="queue-table" style={{ marginTop: 22 }}>
          <div className="queue-row queue-head" role="row">
            <span style={{ gridColumn: "span 1" }}>Kode</span>
            <span style={{ gridColumn: "span 2" }}>Nama Layanan</span>
            <span style={{ gridColumn: "span 2" }}>Ruangan</span>
            <span style={{ gridColumn: "span 1" }}>Status</span>
            <span style={{ gridColumn: "span 2" }}>Aksi</span>
          </div>
          {services.map((service) => (
            <div key={service.id}>
              <div
                className="queue-row"
                role="row"
                style={{ gridTemplateColumns: "100px 1fr 1fr 120px 140px" }}
              >
                <strong>{service.codePrefix}</strong>
                <span>{service.name}</span>
                <span>{service.roomName}</span>
                <Badge
                  className={
                    service.isActive ? "status-done" : "status-cancelled"
                  }
                  variant="outline"
                >
                  {service.isActive ? "Aktif" : "Nonaktif"}
                </Badge>
                <div className="row-actions">
                  <Button
                    variant="ghost"
                    size="icon"
                    title="Edit"
                    onClick={() => startEdit(service)}
                    disabled={busy || editingId !== null}
                  >
                    <Pencil size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    title={service.isActive ? "Nonaktifkan" : "Aktifkan"}
                    onClick={() => toggleActive(service)}
                    disabled={busy}
                  >
                    {service.isActive ? (
                      <PowerOff size={16} />
                    ) : (
                      <Power size={16} />
                    )}
                  </Button>
                </div>
              </div>
              {editingId === service.id && (
                <div
                  style={{
                    padding: "14px 14px 14px 28px",
                    background: "var(--surface-muted)",
                  }}
                >
                  <ServiceFormCard
                    form={form}
                    setForm={setForm}
                    onSubmit={submitForm}
                    onCancel={cancelEdit}
                    busy={busy}
                    submitLabel="Perbarui"
                  />
                </div>
              )}
            </div>
          ))}
          {!services.length && (
            <p className="empty-state">Belum ada layanan terdaftar.</p>
          )}
        </div>
      )}
    </div>
  );
}

function ServiceFormCard({
  form,
  setForm,
  onSubmit,
  onCancel,
  busy,
  submitLabel,
}: {
  form: ServiceForm;
  setForm: (f: ServiceForm) => void;
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
  busy: boolean;
  submitLabel: string;
}) {
  return (
    <Card className="mt-5" style={{ borderColor: "var(--border)" }}>
      <CardContent className="pt-6">
        <form onSubmit={onSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 14,
              marginBottom: 18,
            }}
          >
            <label className="flex flex-col gap-1 font-bold">
              Nama Layanan
              <Input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                placeholder="contoh: Poli Anak"
              />
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Kode Prefix
              <Input
                type="text"
                value={form.codePrefix}
                onChange={(e) =>
                  setForm({ ...form, codePrefix: e.target.value.toUpperCase() })
                }
                required
                maxLength={3}
                placeholder="contoh: A"
                className="uppercase"
              />
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Nama Ruangan
              <Input
                type="text"
                value={form.roomName}
                onChange={(e) => setForm({ ...form, roomName: e.target.value })}
                required
                placeholder="contoh: Ruang 1"
              />
            </label>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Button type="submit" disabled={busy}>
              <Check size={18} />
              {submitLabel}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              disabled={busy}
            >
              <X size={18} />
              Batal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

"use client";

import {
  MonitorUp,
  ShieldCheck,
  Stethoscope,
  UserRoundCog,
  UsersRound,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type ReactNode, useEffect } from "react";
import { Button } from "@/components/ui/button";
import type { DemoRole } from "@/lib/auth/demo-auth";

const shortcuts: Array<{
  role: DemoRole;
  label: string;
  description: string;
  href: string;
  icon: ReactNode;
}> = [
  {
    role: "clinic_admin",
    label: "Admin Klinik",
    description: "Kelola layanan dan akses semua panel antrean.",
    href: "/admin/services",
    icon: <ShieldCheck size={22} aria-hidden="true" />,
  },
  {
    role: "receptionist",
    label: "Resepsionis",
    description: "Buat nomor dan batalkan antrean.",
    href: "/receptionist/queue",
    icon: <UsersRound size={22} aria-hidden="true" />,
  },
  {
    role: "staff",
    label: "Petugas Poli",
    description: "Panggil dan proses antrean pasien.",
    href: "/staff/queue",
    icon: <Stethoscope size={22} aria-hidden="true" />,
  },
  {
    role: "owner",
    label: "Owner",
    description: "Lihat ringkasan antrean hari ini.",
    href: "/",
    icon: <UserRoundCog size={22} aria-hidden="true" />,
  },
  {
    role: "display",
    label: "Display TV",
    description: "Buka layar panggilan antrean.",
    href: "/display/main",
    icon: <MonitorUp size={22} aria-hidden="true" />,
  },
];

function LoginForm() {
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [busyRole, setBusyRole] = useState<DemoRole | "">("");
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);

  useEffect(() => {
    const next = searchParams?.get("next");
    if (next) setRedirectUrl(next);
  }, [searchParams]);

  async function login(role: DemoRole, fallbackHref: string) {
    setBusyRole(role);
    setError("");
    try {
      const response = await fetch("/api/auth/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) throw new Error(data.error || "Login demo gagal.");

      // Use window.location for reliable cookie-based navigation
      window.location.href = redirectUrl || fallbackHref;
    } catch (loginError) {
      setError(
        loginError instanceof Error ? loginError.message : "Login demo gagal.",
      );
      setBusyRole("");
    }
  }

  return (
    <main className="login-shell">
      <section className="login-panel" aria-labelledby="login-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Demo Mode</p>
            <h1 id="login-title">Masuk Solid Klinik</h1>
          </div>
        </div>

        {error && (
          <div className="notice error" role="alert">
            {error}
          </div>
        )}

        <div className="login-shortcuts">
          {shortcuts.map((shortcut) => (
            <Button
              key={shortcut.role}
              type="button"
              variant="secondary"
              className="login-shortcut"
              onClick={() => login(shortcut.role, shortcut.href)}
              disabled={Boolean(busyRole)}
            >
              <span>{shortcut.icon}</span>
              <strong>{shortcut.label}</strong>
              <small>
                {busyRole === shortcut.role ? "Masuk..." : shortcut.description}
              </small>
            </Button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="login-shell">
          <section className="login-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Demo Mode</p>
                <h1>Memuat...</h1>
              </div>
            </div>
          </section>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

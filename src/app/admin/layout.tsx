import type { Metadata } from "next";
import Link from "next/link";
import { Activity, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Admin - Solid Klinik",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <header
        style={{
          borderBottom: "1px solid var(--border)",
          background: "var(--surface)",
          padding: "14px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <strong
            style={{
              fontSize: 20,
              color: "var(--primary-dark)",
              marginRight: 8,
            }}
          >
            Solid Klinik
          </strong>
          <Link
            href="/admin/services"
            className="inline-flex min-h-9 items-center gap-2 rounded-md border border-cyan-200 bg-transparent px-3 text-sm font-bold text-cyan-950 no-underline hover:bg-cyan-50"
          >
            <Settings size={16} />
            Layanan
          </Link>
          <Link
            href="/owner/dashboard"
            className="inline-flex min-h-9 items-center gap-2 rounded-md border border-cyan-200 bg-transparent px-3 text-sm font-bold text-cyan-950 no-underline hover:bg-cyan-50"
          >
            <Activity size={16} />
            Panel Antrean
          </Link>
        </nav>
        <form action="/api/auth/logout" method="POST">
          <Button type="submit" variant="ghost" size="sm">
            <LogOut size={16} />
            Logout
          </Button>
        </form>
      </header>
      <main className="app-shell" style={{ flex: 1 }}>
        {children}
      </main>
    </div>
  );
}

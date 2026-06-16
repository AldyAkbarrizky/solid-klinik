import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BellRing,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  Clock3,
  MonitorUp,
  PlayCircle,
  ShieldCheck,
  Stethoscope,
  TicketCheck,
  Tv,
  UsersRound,
} from "lucide-react";
import { LandingReveal } from "@/components/landing-reveal";

export const metadata: Metadata = {
  title: "Solid Klinik - Sistem Antrean & Registrasi Klinik",
  description:
    "Solid Klinik membantu klinik kecil hingga menengah merapikan antrean, display TV, panel petugas, dan laporan harian sebagai fondasi digitalisasi operasional.",
};

const whatsappText = encodeURIComponent(
  "Halo Solid Klinik, saya ingin request demo sistem antrean dan registrasi klinik.",
);
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(
  /\D/g,
  "",
);
const whatsappHref = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${whatsappText}`
  : `https://wa.me/?text=${whatsappText}`;

const navItems = [
  { label: "Masalah", href: "#masalah" },
  { label: "Solusi", href: "#solusi" },
  { label: "Fitur", href: "#fitur" },
  { label: "Paket", href: "#paket" },
];

const proofItems = [
  {
    value: "Realtime",
    label: "Display TV ikut berubah saat nomor dipanggil",
  },
  {
    value: "3 panel",
    label: "Resepsionis, petugas poli, dan owner",
  },
  {
    value: "Demo mode",
    label: "Siap dipresentasikan tanpa setup rumit",
  },
  {
    value: "Tenant-ready",
    label: "Fondasi data disiapkan untuk banyak klinik",
  },
];

const painPoints = [
  {
    icon: <Clock3 size={22} aria-hidden="true" />,
    title: "Antrean tidak transparan",
    body: "Pasien tidak tahu nomor sedang dipanggil dan staf harus menjawab pertanyaan yang sama berulang kali.",
  },
  {
    icon: <ClipboardList size={22} aria-hidden="true" />,
    title: "Pencatatan masih tercecer",
    body: "Nomor antrean, layanan, dan status pasien sering berpindah antara kertas, papan tulis, dan ingatan staf.",
  },
  {
    icon: <Stethoscope size={22} aria-hidden="true" />,
    title: "Petugas poli kurang konteks",
    body: "Petugas harus bolak-balik koordinasi hanya untuk tahu antrean berikutnya dan status pasien terakhir.",
  },
  {
    icon: <BarChart3 size={22} aria-hidden="true" />,
    title: "Owner sulit membaca hari ini",
    body: "Jumlah antrean aktif, selesai, dilewati, atau batal tidak mudah dilihat saat operasional berjalan.",
  },
];

const workflowSteps = [
  {
    label: "01",
    title: "Resepsionis membuat nomor",
    body: "Pilih layanan atau poli, sistem membuat nomor antrean harian dengan prefix yang konsisten.",
  },
  {
    label: "02",
    title: "Petugas memanggil pasien",
    body: "Panel staff menampilkan antrean aktif, tombol panggil ulang, layani, selesai, dan lewati.",
  },
  {
    label: "03",
    title: "Display TV memperbarui layar",
    body: "Nomor dipanggil, ruangan tujuan, dan antrean berikutnya tampil jelas untuk ruang tunggu.",
  },
  {
    label: "04",
    title: "Owner membaca ringkasan",
    body: "Status antrean hari ini tersaji ringkas sebagai awal laporan operasional klinik.",
  },
];

const featureGroups = [
  {
    icon: <TicketCheck size={24} aria-hidden="true" />,
    title: "Nomor antrean otomatis",
    body: "Reset harian, prefix per layanan, dan status antrean dari waiting sampai done.",
  },
  {
    icon: <UsersRound size={24} aria-hidden="true" />,
    title: "Panel resepsionis",
    body: "Buat nomor, lihat daftar antrean hari ini, filter status, cetak tiket, dan batalkan antrean.",
  },
  {
    icon: <BellRing size={24} aria-hidden="true" />,
    title: "Panel petugas poli",
    body: "Panggil berikutnya, panggil ulang, layani, selesai, dan lewati dari satu layar tablet-friendly.",
  },
  {
    icon: <Tv size={24} aria-hidden="true" />,
    title: "Display TV ruang tunggu",
    body: "Fullscreen-friendly, realtime, bisa difilter per poli, dan tidak menampilkan data sensitif pasien.",
  },
  {
    icon: <Activity size={24} aria-hidden="true" />,
    title: "Ringkasan owner",
    body: "Pantau antrean menunggu, dipanggil, dilayani, dan selesai tanpa membuka data klinis.",
  },
  {
    icon: <ShieldCheck size={24} aria-hidden="true" />,
    title: "Fondasi akses role",
    body: "Disiapkan untuk admin klinik, resepsionis, staff, owner, dan display demo.",
  },
];

const audiences = [
  "Klinik baru",
  "Klinik yayasan",
  "Klinik pratama",
  "Praktik dokter bersama",
  "Klinik kecil sampai menengah",
];

const packageOptions = [
  {
    eyebrow: "Tahap 1 aktif",
    title: "Demo Antrean Klinik",
    body: "Cocok untuk presentasi awal: nomor antrean, display TV, panel resepsionis, panel staff, dan ringkasan owner.",
    items: ["Demo login per role", "Display realtime", "Data dummy klinik"],
  },
  {
    eyebrow: "Implementasi awal",
    title: "Operasional Harian",
    body: "Paket untuk klinik yang ingin mulai mengganti antrean manual dengan workflow digital yang ringan.",
    items: ["Setup layanan dan ruangan", "Training staf front office", "Alur antrean harian"],
  },
  {
    eyebrow: "Roadmap modular",
    title: "Fondasi Registrasi",
    body: "Jalur pengembangan menuju registrasi pasien, booking online, dan laporan yang lebih matang secara bertahap.",
    items: ["Struktur multi-tenant", "Patient dan visit ready", "Bukan RME penuh sejak awal"],
  },
];

export default function LandingPage() {
  return (
    <main className="landing-page">
      <section className="landing-hero" aria-labelledby="landing-title">
        <Image
          src="/landing/clinic-operations-hero.png"
          alt="Ruang resepsionis klinik modern dengan display antrean digital"
          fill
          priority
          sizes="100vw"
          className="landing-hero-image"
        />
        <div className="landing-hero-shade" />

        <header className="landing-nav" aria-label="Navigasi landing page">
          <Link href="/" className="landing-brand" aria-label="Solid Klinik">
            <span className="landing-brand-mark">
              <MonitorUp size={22} aria-hidden="true" />
            </span>
            <span>Solid Klinik</span>
          </Link>
          <nav>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <Link href="/login" className="landing-nav-cta">
            Coba Demo
          </Link>
        </header>

        <div className="landing-hero-content">
          <LandingReveal className="landing-hero-copy">
            <p className="landing-kicker">
              Sistem antrean dan registrasi klinik
            </p>
            <h1 id="landing-title">Solid Klinik</h1>
            <p className="landing-hero-lede">
              Rapikan antrean, panggilan pasien, display TV, dan laporan harian
              dari satu fondasi digital yang ringan untuk klinik kecil sampai
              menengah.
            </p>
            <div className="landing-hero-actions" aria-label="Aksi utama">
              <a href="#request-demo" className="landing-button primary">
                Request demo
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link href="/login" className="landing-button secondary">
                <PlayCircle size={18} aria-hidden="true" />
                Masuk demo produk
              </Link>
            </div>
            <div className="landing-hero-proof" aria-label="Status produk">
              <span>
                <BadgeCheck size={16} aria-hidden="true" />
                Tahap 1 antrean sudah berjalan
              </span>
              <span>
                <ShieldCheck size={16} aria-hidden="true" />
                Tidak mengklaim RME penuh
              </span>
            </div>
          </LandingReveal>
        </div>
      </section>

      <section className="landing-proof-strip" aria-label="Bukti kesiapan demo">
        <div className="landing-container proof-grid">
          {proofItems.map((item, index) => (
            <LandingReveal key={item.value} delay={index * 0.04}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </LandingReveal>
          ))}
        </div>
      </section>

      <section
        id="masalah"
        className="landing-section landing-section-light"
        aria-labelledby="problem-title"
      >
        <div className="landing-container landing-two-column">
          <LandingReveal>
            <p className="landing-kicker">Masalah klinik harian</p>
            <h2 id="problem-title">
              Antrean manual terlihat sederhana, sampai jam praktik mulai padat.
            </h2>
          </LandingReveal>
          <LandingReveal delay={0.08}>
            <p className="landing-section-copy">
              Solid Klinik dimulai dari masalah yang paling cepat dirasakan
              calon client: antrean yang tidak transparan, koordinasi yang
              lambat, dan laporan harian yang tidak rapi. Fokusnya bukan
              mengganti seluruh sistem klinik sekaligus, tetapi membuat fondasi
              operasional yang bisa langsung didemokan.
            </p>
          </LandingReveal>
        </div>
        <div className="landing-container landing-card-grid problem-grid">
          {painPoints.map((item, index) => (
            <LandingReveal
              key={item.title}
              className="landing-card problem-card"
              delay={index * 0.05}
            >
              <span className="landing-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </LandingReveal>
          ))}
        </div>
      </section>

      <section
        id="solusi"
        className="landing-section landing-section-blue"
        aria-labelledby="solution-title"
      >
        <div className="landing-container landing-section-head">
          <LandingReveal>
            <p className="landing-kicker">Solusi antrean digital</p>
            <h2 id="solution-title">
              Satu alur dari loket sampai layar ruang tunggu.
            </h2>
          </LandingReveal>
          <LandingReveal delay={0.08}>
            <p>
              Alur dibuat mengikuti cara kerja klinik pratama: pasien datang,
              resepsionis membuat nomor, petugas poli memanggil, dan display TV
              ikut berubah tanpa refresh manual.
            </p>
          </LandingReveal>
        </div>

        <div className="landing-container workflow">
          {workflowSteps.map((step, index) => (
            <LandingReveal
              key={step.label}
              className="workflow-step"
              delay={index * 0.06}
            >
              <span>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </LandingReveal>
          ))}
        </div>
      </section>

      <section
        id="fitur"
        className="landing-section landing-section-white"
        aria-labelledby="feature-title"
      >
        <div className="landing-container landing-section-head">
          <LandingReveal>
            <p className="landing-kicker">Fitur utama</p>
            <h2 id="feature-title">
              Modul yang penting untuk membuat demo terasa nyata.
            </h2>
          </LandingReveal>
          <LandingReveal delay={0.08}>
            <p>
              Semua fitur di bawah sengaja dekat dengan scope MVP: antrean,
              display TV, panel petugas, role demo, dan laporan ringkas. Modul
              besar seperti SATUSEHAT, BPJS, apotek, dan RME penuh tidak
              diposisikan sebagai fitur aktif Tahap 1.
            </p>
          </LandingReveal>
        </div>
        <div className="landing-container landing-card-grid feature-grid">
          {featureGroups.map((feature, index) => (
            <LandingReveal
              key={feature.title}
              className="landing-card feature-card"
              delay={index * 0.04}
            >
              <span className="landing-icon warm">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </LandingReveal>
          ))}
        </div>
      </section>

      <section
        className="landing-section landing-section-audience"
        aria-labelledby="audience-title"
      >
        <div className="landing-container audience-layout">
          <LandingReveal>
            <p className="landing-kicker">Target pengguna</p>
            <h2 id="audience-title">
              Dibuat untuk klinik yang ingin mulai digital tanpa loncat terlalu
              jauh.
            </h2>
          </LandingReveal>
          <LandingReveal className="audience-panel" delay={0.08}>
            {audiences.map((audience) => (
              <span key={audience}>
                <CheckCircle2 size={18} aria-hidden="true" />
                {audience}
              </span>
            ))}
          </LandingReveal>
        </div>
      </section>

      <section
        id="paket"
        className="landing-section landing-section-white"
        aria-labelledby="package-title"
      >
        <div className="landing-container landing-section-head">
          <LandingReveal>
            <p className="landing-kicker">Paket layanan</p>
            <h2 id="package-title">Mulai dari antrean, berkembang bertahap.</h2>
          </LandingReveal>
          <LandingReveal delay={0.08}>
            <p>
              Paket dibuat modular agar klinik bisa mulai dari workflow yang
              paling mudah dijual dan paling mudah dipahami staf.
            </p>
          </LandingReveal>
        </div>
        <div className="landing-container landing-card-grid package-grid">
          {packageOptions.map((option, index) => (
            <LandingReveal
              key={option.title}
              className="landing-card package-card"
              delay={index * 0.06}
            >
              <span className="package-eyebrow">{option.eyebrow}</span>
              <h3>{option.title}</h3>
              <p>{option.body}</p>
              <ul>
                {option.items.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </LandingReveal>
          ))}
        </div>
      </section>

      <section
        id="request-demo"
        className="landing-section landing-cta-section"
        aria-labelledby="cta-title"
      >
        <div className="landing-container cta-layout">
          <LandingReveal>
            <p className="landing-kicker">Request demo</p>
            <h2 id="cta-title">
              Tunjukkan alur antrean klinik dalam beberapa menit, bukan minggu.
            </h2>
            <p>
              Gunakan demo role untuk melihat pengalaman resepsionis, petugas
              poli, display TV, dan owner. Untuk calon client, mulai dari alur
              antrean agar nilai produknya langsung terlihat.
            </p>
          </LandingReveal>
          <LandingReveal className="cta-actions" delay={0.1}>
            <a
              href={whatsappHref}
              className="landing-button primary"
              target="_blank"
              rel="noreferrer"
            >
              CTA WhatsApp
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link href="/login" className="landing-button secondary">
              <CalendarCheck2 size={18} aria-hidden="true" />
              Buka demo role
            </Link>
            <Link
              href="/display/main"
              className="landing-display-link"
              target="_blank"
            >
              <Tv size={18} aria-hidden="true" />
              Lihat display TV
            </Link>
          </LandingReveal>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-container">
          <div>
            <Link href="/" className="landing-brand">
              <span className="landing-brand-mark">
                <Building2 size={20} aria-hidden="true" />
              </span>
              <span>Solid Klinik</span>
            </Link>
            <p>
              Sistem antrean dan registrasi klinik sebagai fondasi digitalisasi
              operasional.
            </p>
          </div>
          <div className="footer-links">
            <Link href="/login">Demo produk</Link>
            <Link href="/owner/dashboard">Panel antrean</Link>
            <a href="#request-demo">Request demo</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

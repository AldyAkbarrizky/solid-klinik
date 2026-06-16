# Implementation Tasks — Solid Klinik

Dokumen ini berisi urutan pengerjaan MVP Solid Klinik.

## Phase 0 — Project Setup

- Setup Next.js project
- Setup TypeScript
- Setup Tailwind CSS
- Setup shadcn/ui
- Setup Drizzle ORM
- Setup Drizzle Kit
- Setup PostgreSQL
- Setup environment variables
- Setup basic layout
- Setup linting/formatting
- Setup README awal

### Output

- Project bisa dijalankan secara lokal
- Struktur folder awal rapi
- Tailwind dan shadcn/ui berjalan
- Drizzle ORM terkoneksi ke PostgreSQL
- Drizzle Kit siap menjalankan migration

---

## Phase 1 — Database

- Buat schema `tenants`
- Buat schema `branches`
- Buat schema `users`
- Buat schema `services`
- Buat schema `doctors`
- Buat schema `patients`
- Buat schema `visits`
- Buat schema `queue_tickets`
- Buat schema `queue_events`
- Buat schema `audit_logs`
- Buat Drizzle migration
- Buat seed data demo

### Output

- Database schema tersedia
- Drizzle migration berhasil
- Seed data demo bisa dijalankan
- Data demo muncul di database

---

## Phase 2 — Authentication & Role

- Buat login page
- Buat session management
- Buat middleware role access
- Buat demo login shortcut
- Buat logout
- Buat redirect berdasarkan role

### Output

- User bisa login
- User bisa logout
- User diarahkan ke halaman sesuai role
- User tidak bisa membuka halaman yang tidak sesuai role

---

## Phase 3 — Admin Klinik

- Buat admin dashboard
- Buat CRUD services
- Buat CRUD doctors
- Buat CRUD users sederhana
- Buat pengaturan klinik sederhana

### Output

- Admin bisa mengelola layanan
- Admin bisa mengelola dokter
- Admin bisa mengelola user
- Admin bisa melihat dashboard ringkas

---

## Phase 4 — Patient & Visit Registration

- Buat halaman cari pasien
- Buat form tambah pasien
- Buat form edit pasien dasar
- Buat form registrasi kunjungan
- Buat logic create visit
- Buat logic generate queue ticket
- Buat validasi form
- Buat success state setelah antrean dibuat

### Output

- Resepsionis bisa membuat pasien
- Resepsionis bisa mencari pasien
- Resepsionis bisa membuat kunjungan
- Resepsionis bisa membuat nomor antrean

---

## Phase 5 — Queue Management

- Buat halaman antrean resepsionis
- Buat halaman staff queue
- Buat action call queue
- Buat action recall queue
- Buat action serve queue
- Buat action done queue
- Buat action skip queue
- Buat action cancel queue
- Simpan semua perubahan ke `queue_events`
- Update status visit jika diperlukan

### Output

- Petugas bisa memanggil antrean
- Petugas bisa memanggil ulang
- Petugas bisa menandai sedang dilayani
- Petugas bisa menyelesaikan antrean
- Petugas bisa skip antrean
- Resepsionis bisa cancel antrean
- Semua perubahan terekam di queue_events

---

## Phase 6 — Display TV

- Buat halaman display antrean
- Buat tampilan fullscreen
- Buat update real-time
- Buat fallback polling
- Buat text-to-speech browser
- Buat daftar antrean berikutnya
- Buat tampilan jam

### Output

- Display TV menampilkan antrean
- Display berubah saat nomor dipanggil
- Display bisa digunakan untuk demo
- Suara panggilan berjalan jika browser mendukung

---

## Phase 7 — Owner Dashboard

- Buat summary kunjungan hari ini
- Buat statistik per layanan
- Buat pasien baru vs lama
- Buat rata-rata waktu tunggu
- Buat skipped/cancelled count
- Buat card dashboard

### Output

- Owner bisa melihat data operasional harian
- Dashboard mudah dibaca
- Data hanya dari tenant terkait

---

## Phase 8 — Polish Demo

- Rapikan UI
- Tambahkan empty state
- Tambahkan loading state
- Tambahkan error state
- Tambahkan data dummy realistis
- Test flow demo dari awal sampai akhir
- Buat README cara menjalankan
- Buat script demo singkat

### Output

- Demo siap dipresentasikan ke calon client
- Flow demo berjalan lancar
- UI terlihat profesional
- README jelas

---

## MVP Acceptance Checklist

- [ ] Project bisa dijalankan secara lokal
- [ ] Database migration berhasil
- [ ] Seed demo berhasil
- [ ] Login demo tersedia
- [ ] Role access berjalan
- [ ] Admin bisa mengelola layanan
- [ ] Admin bisa mengelola dokter
- [ ] Resepsionis bisa membuat pasien
- [ ] Resepsionis bisa membuat antrean
- [ ] Staff bisa memanggil antrean
- [ ] Display TV update saat antrean dipanggil
- [ ] Staff bisa menyelesaikan antrean
- [ ] Owner bisa melihat dashboard
- [ ] UI memiliki loading/empty/error state
- [ ] README tersedia

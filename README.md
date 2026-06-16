# Solid Klinik

Solid Klinik adalah aplikasi web untuk sistem antrean klinik sebagai fondasi digitalisasi operasional klinik.

Implementasi saat ini mencakup **Tahap 1 - Antrean Klinik**:

- Pembuatan nomor antrean per layanan/poli
- Panel resepsionis
- Panel petugas poli/loket
- Display TV antrean
- Status antrean: `waiting`, `called`, `serving`, `done`, `skipped`, `cancelled`
- Realtime update via Server-Sent Events dengan fallback polling
- Browser text-to-speech untuk display saat antrean dipanggil
- PostgreSQL Neon + Drizzle ORM + Drizzle Kit

## Setup

Isi `.env`:

```env
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_CLINIC_NAME="Solid Klinik"
NEXT_PUBLIC_BRANCH_NAME="Klinik Utama"
```

Install dependency:

```bash
npm install
```

Jalankan migration dan seed:

```bash
npm run db:migrate
npm run db:seed
```

Jalankan aplikasi:

```bash
npm run dev
```

## URL Demo

- Ringkasan: `http://localhost:3000`
- Panel resepsionis: `http://localhost:3000/receptionist/queue`
- Panel staff: `http://localhost:3000/staff/queue`
- Display TV: `http://localhost:3000/display/main`

## Script

```bash
npm run dev
npm run lint
npm run build
npm run db:generate
npm run db:migrate
npm run db:push
npm run db:seed
```

## Catatan

Tahap 1 tidak mengklaim integrasi SATUSEHAT/BPJS dan belum mencakup registrasi pasien lengkap atau RME. Fitur tersebut masuk tahap lanjutan sesuai roadmap di `docs/01-product-roadmap-6-tahap.md`.

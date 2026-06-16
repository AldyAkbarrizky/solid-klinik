# Technical Stack — Solid Klinik

Dokumen ini menjelaskan stack teknis yang direkomendasikan untuk MVP Solid Klinik.

## Recommended Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend

Pilihan untuk MVP:

- Next.js API Routes
- Next.js Server Actions
- Atau NestJS jika ingin backend terpisah

Rekomendasi awal:

> Gunakan Next.js full-stack untuk mempercepat MVP.

Jika produk berkembang:

> Pisahkan backend ke NestJS atau Spring Boot.

### Database

- PostgreSQL

### ORM

- Drizzle ORM

### Migration & Seed

- Drizzle Kit untuk generate dan menjalankan migration
- Script TypeScript untuk seed data demo

### Authentication

Pilihan:

- Auth.js/NextAuth
- Custom JWT/session

Rekomendasi MVP:

> Gunakan metode yang paling cepat dan stabil, tetapi tetap aman.

### Realtime

Pilihan:

- Server-Sent Events
- WebSocket

Rekomendasi MVP:

> Gunakan Server-Sent Events jika lebih sederhana.

### Deployment

- Docker
- VPS
- Nginx/Caddy
- HTTPS
- PostgreSQL managed atau self-hosted
- Backup database otomatis

### Optional

- Redis untuk cache/realtime
- WhatsApp Cloud API untuk notifikasi
- Browser Text-to-Speech untuk suara antrean
- Printer thermal untuk cetak tiket antrean

---

## Prinsip Teknis

- Gunakan TypeScript secara konsisten
- Gunakan struktur folder rapi
- Hindari hardcoded tenant
- Semua data utama harus memiliki `tenant_id`
- Siapkan seed data untuk demo
- Buat UI mobile-friendly
- Display TV harus nyaman di layar besar
- Gunakan environment variables untuk konfigurasi
- Gunakan validation schema untuk form
- Pisahkan logic bisnis dari UI component

---

## Suggested Folder Structure

Contoh struktur jika menggunakan Next.js App Router:

```txt
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── services/
│   │   ├── doctors/
│   │   └── users/
│   ├── receptionist/
│   │   ├── registration/
│   │   └── queue/
│   ├── staff/
│   │   └── queue/
│   ├── owner/
│   │   └── dashboard/
│   ├── display/
│   │   └── [branchId]/
│   └── api/
├── components/
│   ├── ui/
│   ├── forms/
│   ├── queue/
│   ├── dashboard/
│   └── layout/
├── lib/
│   ├── auth/
│   ├── db/
│   │   ├── schema.ts
│   │   ├── client.ts
│   │   └── migrations/
│   ├── validations/
│   ├── queue/
│   └── utils/
├── services/
│   ├── patient-service.ts
│   ├── visit-service.ts
│   ├── queue-service.ts
│   └── dashboard-service.ts
└── types/
```

## Environment Variables

Contoh:

```env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
APP_ENV=development
DEMO_MODE=true
```

## Code Quality Rules

- Gunakan reusable components
- Gunakan server-side validation
- Gunakan loading state
- Gunakan empty state
- Gunakan error state
- Jangan hardcode data demo di komponen
- Gunakan seed script untuk data demo
- Gunakan Drizzle ORM untuk query database
- Gunakan Drizzle Kit untuk migration
- Gunakan formatter/linter

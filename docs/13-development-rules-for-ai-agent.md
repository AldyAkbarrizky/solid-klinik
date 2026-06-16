# Development Rules for AI Agent — Solid Klinik

AI Agent harus mengikuti aturan berikut.

## General Rules

- Jangan membuat fitur di luar scope MVP tanpa diminta.
- Jangan membuat integrasi SATUSEHAT pada MVP.
- Jangan membuat integrasi BPJS pada MVP.
- Jangan membuat RME penuh pada MVP.
- Fokus pada antrean, registrasi pasien, display TV, dan dashboard sederhana.
- Prioritaskan kode yang rapi, maintainable, dan mudah dikembangkan.
- Semua fitur harus multi-tenant ready.
- Semua tabel utama harus memiliki `tenant_id`.
- Buat seed data demo.
- Buat UI yang profesional, modern, dan tidak terlihat generic.
- Gunakan komponen reusable.
- Gunakan validasi form.
- Hindari logic bisnis kompleks di komponen UI.
- Pisahkan logic data, service, dan presentation.

## UI Rules

- UI harus clean, modern, dan mudah digunakan staf klinik.
- Tombol aksi utama harus besar dan jelas.
- Hindari tampilan terlalu ramai.
- Display TV harus fullscreen-friendly.
- Halaman resepsionis harus cepat digunakan.
- Halaman staff queue harus bisa digunakan dari tablet.
- Dashboard owner harus ringkas dan mudah dibaca.
- Selalu sediakan empty state.
- Selalu sediakan loading state.
- Selalu sediakan error state.

## Code Rules

- Gunakan TypeScript.
- Gunakan naming yang jelas.
- Gunakan error handling.
- Gunakan loading state.
- Gunakan empty state.
- Gunakan reusable components.
- Jangan hardcode ID database.
- Jangan hardcode tenant demo di logic inti.
- Gunakan environment variables untuk konfigurasi.
- Gunakan schema validation untuk request/form.
- Gunakan service layer untuk logic bisnis.
- Gunakan transaction untuk operasi penting seperti create visit + create queue ticket.
- Semua perubahan queue status harus membuat queue event.

## Database Rules

- Gunakan PostgreSQL.
- Gunakan Drizzle ORM.
- Gunakan Drizzle Kit untuk migration.
- Gunakan UUID untuk ID.
- Semua tabel utama harus memiliki `created_at` dan `updated_at`.
- Semua tabel tenant-specific harus memiliki `tenant_id`.
- Buat index untuk field yang sering dicari.
- Jangan menghapus data penting secara hard delete jika tidak perlu.

## Queue Rules

- Nomor antrean reset setiap hari.
- Nomor antrean dibuat per layanan/poli.
- Format nomor antrean menggunakan prefix layanan + 3 digit angka.
- Contoh: `A001`, `A002`, `G001`.
- Status antrean harus mengikuti lifecycle yang ditentukan.
- Queue action harus atomic.
- Queue action harus membuat queue event.
- Queue action harus publish realtime event jika realtime sudah tersedia.

## Realtime Rules

- Display TV harus update tanpa refresh.
- Jika realtime gagal, gunakan fallback polling.
- Jangan membuat display blank saat koneksi realtime terputus.
- Event realtime harus berbasis branch.

## Security Rules

- Password harus di-hash.
- User hanya bisa mengakses tenant-nya sendiri.
- Cek role di setiap halaman dan API.
- Jangan tampilkan data pasien sensitif di display TV.
- Jangan expose error internal ke user.
- Jangan commit data rahasia.

## Output Expected

AI Agent harus menghasilkan:

- Struktur project
- Database schema
- Seed data demo
- Halaman login
- Dashboard admin
- Halaman registrasi pasien
- Halaman antrean resepsionis
- Halaman petugas poli
- Halaman display TV
- Dashboard owner
- API atau server actions yang diperlukan
- Dokumentasi cara menjalankan project

## Work Style

AI Agent harus bekerja bertahap.

Urutan prioritas:

1. Setup project
2. Database schema
3. Seed data demo
4. Authentication
5. Role-based access control
6. Admin clinic
7. Patient registration
8. Queue management
9. Display TV
10. Owner dashboard
11. Polish UI
12. README

Jangan melompat ke fitur lanjutan sebelum MVP utama selesai.

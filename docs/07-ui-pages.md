# UI Pages — Solid Klinik

Dokumen ini menjelaskan daftar halaman UI yang perlu dibuat untuk MVP.

## Public Pages

## 1. Landing Page Produk

### Path

`/`

### Tujuan

Menampilkan informasi produk Solid Klinik.

### Section

- Hero
- Masalah klinik
- Solusi antrean digital
- Fitur utama
- Paket layanan
- CTA WhatsApp
- Request demo

### Catatan

Landing page boleh dibuat sederhana, tetapi harus terlihat profesional untuk calon client.

---

## Auth Pages

## 2. Login

### Path

`/login`

### Fitur

- Email
- Password
- Login button
- Demo login shortcuts
- Error message
- Loading state

### Demo Shortcuts

- Masuk sebagai Admin
- Masuk sebagai Resepsionis
- Masuk sebagai Petugas Poli
- Masuk sebagai Owner
- Buka Display TV

---

## Admin Klinik

## 3. Dashboard Admin

### Path

`/admin/dashboard`

### Menampilkan

- Total antrean hari ini
- Total pasien hari ini
- Antrean aktif
- Layanan aktif
- Dokter aktif
- Shortcut ke halaman penting

---

## 4. Service Management

### Path

`/admin/services`

### Fitur

- List layanan
- Tambah layanan
- Edit layanan
- Nonaktifkan layanan
- Search/filter layanan

### Form Fields

- Nama layanan
- Kode prefix
- Ruangan
- Status aktif

---

## 5. Doctor Management

### Path

`/admin/doctors`

### Fitur

- List dokter
- Tambah dokter
- Edit dokter
- Nonaktifkan dokter
- Filter berdasarkan layanan

### Form Fields

- Nama dokter
- Layanan/poli
- Nomor HP
- Nomor STR opsional
- Status aktif

---

## 6. User Management

### Path

`/admin/users`

### Fitur

- List user
- Tambah user
- Edit role
- Nonaktifkan user

### Form Fields

- Nama user
- Email
- Role
- Status aktif

---

## Resepsionis

## 7. Registration Page

### Path

`/receptionist/registration`

### Fitur

- Cari pasien
- Tambah pasien baru
- Pilih layanan
- Pilih dokter
- Input keluhan awal
- Buat antrean

### Output Setelah Submit

- Nomor antrean
- Nama pasien
- Layanan/poli
- Dokter
- Estimasi antrean opsional
- Tombol cetak opsional

---

## 8. Queue List

### Path

`/receptionist/queue`

### Fitur

- Lihat antrean hari ini
- Filter berdasarkan layanan
- Filter berdasarkan status
- Batalkan antrean
- Lihat detail antrean
- Cetak tiket opsional

---

## Petugas Poli

## 9. Staff Queue Panel

### Path

`/staff/queue`

### Fitur

- Lihat antrean sesuai layanan
- Panggil berikutnya
- Panggil ulang
- Tandai sedang dilayani
- Tandai selesai
- Lewati antrean

### UI Requirement

- Tombol besar
- Mudah digunakan dari tablet
- Informasi pasien tidak terlalu banyak
- Fokus pada nomor antrean dan aksi

---

## Display TV

## 10. Queue Display

### Path

`/display/:branchId`

### Fitur

- Nomor sedang dipanggil
- Layanan/poli
- Ruangan
- Antrean berikutnya
- Jam
- Mode fullscreen

### UI Requirement

- Font besar
- Kontras jelas
- Cocok untuk TV ruang tunggu
- Tidak menampilkan data sensitif pasien

---

## Owner

## 11. Owner Dashboard

### Path

`/owner/dashboard`

### Fitur

- Total kunjungan
- Statistik kunjungan per layanan
- Rata-rata waktu tunggu
- Pasien baru vs lama
- Skipped/cancelled count

### UI Requirement

- Mudah dibaca
- Fokus pada ringkasan
- Cocok untuk owner/yayasan

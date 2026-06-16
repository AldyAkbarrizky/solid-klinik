# Demo Mode — Solid Klinik

Aplikasi harus memiliki mode demo agar mudah dipresentasikan ke calon client.

## Tujuan Demo Mode

- Memperlihatkan alur antrean klinik tanpa setup manual
- Menyediakan data dummy
- Memudahkan sales/demo produk
- Membuat produk terlihat siap pakai
- Mempercepat presentasi ke calon client

## Data Dummy

### Tenant

- Klinik Sehat Bersama

### Cabang

- Cabang Utama

### Layanan

- Poli Umum
- Poli Gigi
- Bidan/KIA
- Farmasi
- Kasir

### Dokter

- dr. Andi Pratama
- drg. Siti Rahma
- Bidan Rina
- dr. Maya Putri

### Pasien

- Budi Santoso
- Siti Aminah
- Ahmad Fauzi
- Rina Lestari
- Dedi Kurniawan
- Nur Aisyah
- Wahyu Pratama
- Lina Marlina

### User Demo

| Role | Email | Password |
|---|---|---|
| Admin Klinik | admin@demo.com | demo123 |
| Resepsionis | resepsionis@demo.com | demo123 |
| Petugas Poli | staff@demo.com | demo123 |
| Owner | owner@demo.com | demo123 |

## Demo Shortcuts

Di halaman login, tampilkan tombol:

- Masuk sebagai Admin
- Masuk sebagai Resepsionis
- Masuk sebagai Petugas Poli
- Masuk sebagai Owner
- Buka Display TV

Shortcut login hanya boleh aktif pada environment demo/development.

## Demo Scenario

### Scenario 1 — Pasien Baru Datang

1. Login sebagai resepsionis
2. Tambahkan pasien baru
3. Pilih Poli Umum
4. Pilih dokter
5. Isi keluhan awal
6. Buat nomor antrean
7. Tampilkan nomor antrean yang berhasil dibuat

### Scenario 2 — Display TV

1. Buka halaman Display TV
2. Pastikan antrean baru muncul di daftar antrean berikutnya
3. Display dalam mode fullscreen

### Scenario 3 — Petugas Memanggil Antrean

1. Login sebagai staff
2. Buka panel antrean
3. Klik panggil antrean berikutnya
4. Display TV berubah real-time
5. Suara panggilan berjalan jika browser mengizinkan

### Scenario 4 — Pasien Selesai

1. Staff klik `Sedang Dilayani`
2. Staff klik `Selesai`
3. Status antrean berubah menjadi done
4. Dashboard owner memperbarui data

### Scenario 5 — Owner Melihat Laporan

1. Login sebagai owner
2. Buka dashboard
3. Lihat total kunjungan hari ini
4. Lihat jumlah pasien per layanan
5. Lihat rata-rata waktu tunggu
6. Lihat antrean skipped/cancelled

## Demo Data Rules

- Seed data harus realistis
- Jangan gunakan data pasien asli
- Data demo boleh direset
- Data demo harus cukup untuk memperlihatkan dashboard

## Demo UI Requirements

- Tampilan harus terlihat profesional
- Jangan terlalu banyak placeholder
- Jangan terlihat seperti prototype kosong
- Gunakan nama klinik dan data dummy yang meyakinkan
- Pastikan flow demo bisa dijalankan tanpa error

# MVP Scope — Solid Klinik

## Tujuan MVP

MVP bertujuan membuat produk demo yang bisa ditunjukkan ke calon client.

MVP harus bisa mensimulasikan alur:

1. Pasien datang
2. Resepsionis mendaftarkan pasien
3. Sistem membuat nomor antrean
4. Display TV menampilkan nomor antrean
5. Petugas poli memanggil antrean
6. Status antrean berubah secara real-time
7. Dashboard owner menampilkan laporan sederhana

## Fokus MVP

MVP fokus pada:

- Antrean klinik
- Registrasi pasien ringan
- Display TV antrean
- Panel resepsionis
- Panel petugas poli
- Dashboard owner sederhana
- Demo mode

## Fitur Masuk MVP

### Authentication

- Login sederhana
- Role-based access control
- Demo login shortcut

### Multi-tenant Foundation

- Data tenant/klinik
- Data cabang
- Data user per tenant
- Semua data utama menggunakan `tenant_id`

### Master Data

- Data klinik
- Data cabang
- Data layanan/poli
- Data dokter
- Data user

### Patient & Visit

- Data pasien
- Pencarian pasien
- Tambah pasien baru
- Registrasi kunjungan
- Keluhan awal
- Pilih layanan/poli
- Pilih dokter

### Queue

- Generate nomor antrean otomatis
- Panel antrean resepsionis
- Panel petugas poli
- Panggil antrean
- Panggil ulang
- Tandai sedang dilayani
- Tandai selesai
- Lewati antrean
- Batalkan antrean

### Display TV

- Display fullscreen
- Nomor sedang dipanggil
- Layanan/poli
- Ruangan tujuan
- Daftar antrean berikutnya
- Jam saat ini
- Update real-time
- Text-to-speech browser opsional

### Dashboard

- Total kunjungan hari ini
- Antrean aktif
- Jumlah pasien per layanan
- Pasien baru vs pasien lama
- Rata-rata waktu tunggu
- Antrean skipped/cancelled

### Demo Mode

- Data dummy klinik
- Data dummy layanan
- Data dummy dokter
- Data dummy pasien
- User demo
- Shortcut login demo

## Fitur Tidak Masuk MVP

MVP tidak boleh mengerjakan fitur berikut:

- RME penuh
- SATUSEHAT
- BPJS/Pcare
- Pembayaran online
- Stok obat
- Apotek lengkap
- Laboratorium detail
- Akuntansi
- Rawat inap
- Mobile app native Android/iOS
- Sistem payroll
- Sistem inventaris lengkap
- Multi-branch analytics kompleks

## Definisi MVP Selesai

MVP dianggap selesai jika:

- User bisa login sesuai role
- Resepsionis bisa membuat data pasien dan nomor antrean
- Petugas poli bisa memanggil antrean
- Display TV berubah saat antrean dipanggil
- Antrean bisa berubah status sampai selesai
- Owner bisa melihat dashboard sederhana
- Demo mode bisa digunakan untuk presentasi produk
- Project bisa dijalankan secara lokal dengan README yang jelas

# User Roles — Solid Klinik

Dokumen ini menjelaskan role pengguna pada aplikasi Solid Klinik.

## 1. Super Admin

Super Admin adalah pengelola platform Solid Klinik secara keseluruhan.

### Fungsi

- Mengelola semua tenant/client klinik
- Membuat tenant baru
- Melihat daftar seluruh klinik
- Mengatur status tenant
- Membantu setup awal client

### Hak Akses

- Membuat tenant klinik
- Mengubah data tenant
- Menonaktifkan tenant
- Melihat data global
- Membuat akun admin klinik

### Catatan MVP

Pada MVP, Super Admin cukup sederhana. Fokus utamanya adalah membuat dan mengelola tenant demo.

---

## 2. Admin Klinik

Admin Klinik adalah pengelola internal klinik.

### Fungsi

- Mengelola data klinik
- Mengelola layanan/poli
- Mengelola dokter
- Mengelola ruangan/loket
- Mengelola user klinik
- Mengatur display antrean
- Melihat laporan klinik

### Hak Akses

- CRUD layanan/poli
- CRUD dokter
- CRUD user klinik
- Melihat dashboard admin
- Melihat antrean
- Membuat antrean jika diperlukan
- Melihat dashboard owner jika diizinkan

---

## 3. Resepsionis

Resepsionis adalah pengguna yang mengelola pendaftaran dan antrean pasien.

### Fungsi

- Mencari pasien
- Menambahkan pasien baru
- Membuat kunjungan
- Membuat nomor antrean
- Membatalkan antrean
- Melihat daftar antrean

### Hak Akses

- Membaca data pasien
- Membuat data pasien
- Mengubah data pasien dasar
- Membuat visit
- Membuat queue ticket
- Membatalkan queue ticket
- Melihat antrean hari ini

### Batasan

- Tidak bisa menghapus data pasien
- Tidak bisa mengelola user
- Tidak bisa mengubah konfigurasi klinik
- Tidak bisa mengakses data tenant lain

---

## 4. Petugas Poli

Petugas Poli adalah user yang mengelola pemanggilan pasien di poli atau layanan tertentu.

### Fungsi

- Melihat antrean sesuai layanan/poli
- Memanggil pasien berikutnya
- Memanggil ulang pasien
- Melewati pasien
- Menandai pasien sedang dilayani
- Menandai pasien selesai

### Hak Akses

- Melihat daftar antrean layanan yang ditugaskan
- Mengubah status antrean
- Membuat queue event

### Batasan

- Tidak bisa membuat data pasien baru
- Tidak bisa membuat layanan
- Tidak bisa mengubah data dokter
- Tidak bisa melihat dashboard owner kecuali diberi akses

---

## 5. Owner/Yayasan

Owner/Yayasan adalah user yang melihat laporan manajemen.

### Fungsi

- Melihat dashboard kunjungan
- Melihat laporan layanan
- Melihat statistik antrean
- Memantau performa operasional klinik

### Hak Akses

- Melihat laporan
- Melihat statistik
- Melihat summary antrean

### Batasan

- Tidak mengubah data operasional harian
- Tidak memanggil antrean
- Tidak mengubah data pasien
- Tidak mengelola konfigurasi teknis

---

## 6. Display

Display adalah role khusus untuk layar TV.

### Fungsi

- Menampilkan antrean di ruang tunggu
- Menampilkan nomor sedang dipanggil
- Menampilkan layanan dan ruangan
- Menampilkan antrean berikutnya

### Hak Akses

- Hanya melihat halaman display antrean

### Batasan

- Tidak bisa login ke dashboard
- Tidak bisa mengubah data apa pun
- Tidak menampilkan data pasien sensitif

---

## Role Access Matrix

| Feature | Super Admin | Admin Klinik | Resepsionis | Petugas Poli | Owner | Display |
|---|---|---|---|---|---|---|
| Manage Tenant | Yes | No | No | No | No | No |
| Manage Services | Yes | Yes | No | No | No | No |
| Manage Doctors | Yes | Yes | No | No | No | No |
| Manage Users | Yes | Yes | No | No | No | No |
| Register Patient | No | Yes | Yes | No | No | No |
| Create Queue | No | Yes | Yes | No | No | No |
| Call Queue | No | Yes | No | Yes | No | No |
| Cancel Queue | No | Yes | Yes | No | No | No |
| View Dashboard | Yes | Yes | No | No | Yes | No |
| View Display | Yes | Yes | Yes | Yes | Yes | Yes |

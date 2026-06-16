# Feature Requirements — Solid Klinik

Dokumen ini menjelaskan kebutuhan fitur untuk MVP Solid Klinik.

## 1. Authentication

Sistem harus memiliki login berbasis email dan password.

### Role Awal

- `super_admin`
- `clinic_admin`
- `receptionist`
- `staff`
- `owner`
- `display`

### Requirement

- User bisa login
- User bisa logout
- Session tersimpan dengan aman
- User diarahkan ke dashboard sesuai role
- User tidak bisa mengakses halaman yang bukan hak aksesnya

---

## 2. Clinic Management

Admin dapat mengelola data klinik.

### Data Klinik

- Nama klinik
- Logo klinik
- Alamat
- Nomor telepon
- Jam operasional
- Warna tema display
- Status aktif/nonaktif

### Requirement

- Admin dapat melihat profil klinik
- Admin dapat mengubah profil klinik
- Data klinik digunakan pada display TV

---

## 3. Branch Management

Klinik dapat memiliki cabang.

### Data Cabang

- Nama cabang
- Alamat cabang
- Nomor telepon
- Status aktif/nonaktif

### Requirement MVP

- Minimal mendukung satu cabang
- Struktur database harus siap multi-branch

---

## 4. Service Management

Admin dapat membuat layanan/poli.

### Contoh Layanan

- Poli Umum
- Poli Gigi
- Bidan/KIA
- Farmasi
- Kasir
- Laboratorium

### Data Layanan

- Nama layanan
- Kode prefix antrean
- Ruangan tujuan
- Status aktif/nonaktif

### Requirement

- Admin dapat membuat layanan
- Admin dapat mengubah layanan
- Admin dapat menonaktifkan layanan
- Setiap layanan memiliki prefix antrean
- Prefix digunakan untuk generate nomor antrean

---

## 5. Doctor Management

Admin dapat mengelola dokter.

### Data Dokter

- Nama dokter
- Layanan/poli
- Nomor HP opsional
- Nomor STR opsional
- Jadwal praktik sederhana
- Status aktif/nonaktif

### Requirement

- Admin dapat membuat data dokter
- Admin dapat mengubah data dokter
- Admin dapat menonaktifkan dokter
- Dokter terhubung dengan layanan/poli

---

## 6. Patient Management

Resepsionis dapat mengelola data pasien.

### Data Pasien

- Nama lengkap
- NIK opsional
- Tanggal lahir
- Jenis kelamin
- Nomor HP
- Alamat
- Catatan singkat opsional

### Requirement

- Resepsionis dapat menambahkan pasien
- Resepsionis dapat mencari pasien
- Resepsionis dapat mengubah data pasien dasar
- Sistem dapat membedakan pasien baru dan pasien lama

---

## 7. Visit Registration

Resepsionis dapat membuat kunjungan.

### Data Kunjungan

- Pasien
- Layanan/poli
- Dokter
- Keluhan awal
- Tanggal kunjungan
- Status kunjungan

### Status Kunjungan

- `registered`
- `in_queue`
- `in_service`
- `completed`
- `cancelled`

### Requirement

- Setiap antrean harus terhubung dengan visit
- Setiap visit harus terhubung dengan patient
- Visit dibuat sebelum queue ticket dibuat

---

## 8. Queue Management

Sistem dapat membuat nomor antrean otomatis.

### Format Nomor

Contoh:

- A001
- A002
- G001
- F001

### Status Antrean

- `waiting`
- `called`
- `serving`
- `done`
- `skipped`
- `cancelled`

### Requirement

- Nomor antrean reset setiap hari
- Nomor antrean dibuat berdasarkan layanan/poli
- Petugas dapat memanggil antrean berikutnya
- Petugas dapat memanggil ulang antrean
- Petugas dapat menandai antrean sebagai serving
- Petugas dapat menandai antrean sebagai done
- Petugas dapat melewati antrean
- Resepsionis dapat membatalkan antrean
- Semua perubahan status harus masuk ke queue event

---

## 9. Queue Display

Display TV harus menampilkan antrean.

### Informasi Display

- Nama klinik
- Jam saat ini
- Nomor sedang dipanggil
- Nama layanan/poli
- Ruangan tujuan
- Daftar antrean berikutnya

### Requirement

- Display harus fullscreen-friendly
- Display harus update otomatis
- Display tidak boleh menampilkan data sensitif pasien
- Display dapat dibuka tanpa interaksi kompleks
- Display dapat menjalankan text-to-speech browser jika tersedia

---

## 10. Dashboard

Dashboard menampilkan data operasional.

### Informasi Dashboard

- Total kunjungan hari ini
- Jumlah antrean per layanan
- Jumlah pasien baru
- Jumlah pasien lama
- Rata-rata waktu tunggu
- Antrean skipped/cancelled
- Antrean sedang aktif

### Requirement

- Dashboard bisa dibuka oleh owner dan admin klinik
- Data dashboard hanya menampilkan data tenant terkait
- Dashboard harus ringan dan mudah dibaca

---

## 11. Demo Mode

Aplikasi harus memiliki mode demo.

### Requirement

- Ada data dummy
- Ada user demo
- Ada shortcut login
- Demo bisa dilakukan tanpa setup manual panjang
- Demo memperlihatkan flow end-to-end

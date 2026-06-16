# User Flow — Solid Klinik

Dokumen ini menjelaskan alur penggunaan utama pada aplikasi Solid Klinik.

## Flow 1 — Pasien Datang Langsung

### Aktor

- Pasien
- Resepsionis
- Petugas Poli
- Display TV

### Alur

1. Pasien datang ke klinik.
2. Resepsionis membuka halaman registrasi.
3. Resepsionis mencari data pasien berdasarkan nama, nomor HP, atau NIK.
4. Jika pasien belum ada, resepsionis membuat data pasien baru.
5. Resepsionis memilih layanan/poli.
6. Resepsionis memilih dokter jika tersedia.
7. Resepsionis mengisi keluhan awal.
8. Sistem membuat data visit/kunjungan.
9. Sistem membuat queue ticket/nomor antrean.
10. Nomor antrean muncul di daftar antrean resepsionis.
11. Nomor antrean muncul di display TV sebagai antrean berikutnya.
12. Petugas poli membuka panel antrean.
13. Petugas poli menekan tombol panggil.
14. Display TV menampilkan nomor antrean yang dipanggil.
15. Browser menjalankan suara panggilan jika fitur aktif.
16. Pasien masuk ruang pemeriksaan.
17. Petugas menandai status sebagai `serving`.
18. Setelah selesai, petugas menandai status sebagai `done`.
19. Dashboard owner memperbarui statistik kunjungan.

---

## Flow 2 — Pasien Lama Datang Kembali

### Aktor

- Pasien
- Resepsionis

### Alur

1. Pasien datang ke klinik.
2. Resepsionis mencari pasien berdasarkan nama atau nomor HP.
3. Sistem menampilkan data pasien.
4. Resepsionis memilih pasien.
5. Resepsionis membuat visit baru.
6. Sistem membuat nomor antrean baru.
7. Pasien masuk ke flow antrean normal.

---

## Flow 3 — Pasien Dilewati

### Aktor

- Petugas Poli
- Display TV

### Alur

1. Petugas memanggil pasien.
2. Pasien tidak hadir.
3. Petugas menekan tombol `Lewati`.
4. Status antrean berubah menjadi `skipped`.
5. Sistem membuat queue event.
6. Display TV memperbarui informasi antrean.
7. Petugas bisa memanggil antrean berikutnya.

---

## Flow 4 — Pasien Dipanggil Ulang

### Aktor

- Petugas Poli
- Display TV

### Alur

1. Pasien sudah dipanggil.
2. Petugas menekan tombol `Panggil Ulang`.
3. Sistem membuat event `recalled`.
4. Display TV menampilkan ulang nomor antrean.
5. Browser menjalankan ulang suara panggilan jika fitur aktif.

---

## Flow 5 — Antrean Dibatalkan oleh Resepsionis

### Aktor

- Resepsionis

### Alur

1. Resepsionis membuka daftar antrean hari ini.
2. Resepsionis memilih antrean.
3. Resepsionis menekan tombol `Batalkan`.
4. Sistem mengubah status menjadi `cancelled`.
5. Sistem menyimpan queue event.
6. Antrean tidak lagi masuk daftar antrean aktif.

---

## Flow 6 — Dashboard Owner

### Aktor

- Owner/Yayasan

### Alur

1. Owner login.
2. Owner membuka dashboard.
3. Sistem menampilkan jumlah kunjungan hari ini.
4. Sistem menampilkan jumlah antrean per poli.
5. Sistem menampilkan rata-rata waktu tunggu.
6. Sistem menampilkan pasien baru dan pasien lama.
7. Sistem menampilkan jumlah antrean selesai, skipped, dan cancelled.

---

## Flow 7 — Demo Produk

### Aktor

- Presenter
- Calon client

### Alur Demo

1. Presenter membuka halaman login demo.
2. Presenter klik `Masuk sebagai Resepsionis`.
3. Presenter menambahkan pasien baru.
4. Presenter memilih Poli Umum.
5. Presenter membuat nomor antrean.
6. Presenter membuka Display TV di tab lain.
7. Presenter login sebagai Petugas Poli.
8. Presenter memanggil nomor antrean.
9. Display TV berubah secara real-time.
10. Presenter menandai pasien selesai.
11. Presenter membuka dashboard Owner.
12. Presenter menunjukkan laporan kunjungan.

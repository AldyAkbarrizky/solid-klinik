# Panduan Penggunaan — Solid Klinik Tahap 1

Dokumen ini menjelaskan cara penggunaan aplikasi Solid Klinik **Tahap 1 (Antrean Klinik)** untuk setiap role pengguna. Tahap 1 hanya mencakup manajemen antrean — belum termasuk registrasi pasien, booking online, dashboard manajemen, atau RME.

---

## Daftar Role

| Role | Tugas Utama |
|---|---|
| **Admin Klinik** | Mengelola layanan/poli yang tersedia |
| **Resepsionis** | Membuat nomor antrean untuk pasien |
| **Petugas Poli (Staff)** | Memanggil dan memproses antrean |
| **Owner** | Melihat ringkasan antrean hari ini |
| **Display TV** | Menampilkan antrean di ruang tunggu |

---

## Cara Memulai

### Login

1. Buka halaman `/login`
2. Klik salah satu tombol shortcut sesuai role:
   - **Admin Klinik** — mengelola layanan
   - **Resepsionis** — membuat nomor antrean
   - **Petugas Poli** — memanggil antrean
   - **Owner** — melihat ringkasan
   - **Display TV** — membuka layar display

> Demo mode tidak memerlukan email/password. Klik langsung masuk.

---

## User Story per Role

### 1. Admin Klinik

**Tugas:** Mengelola daftar layanan/poli yang tersedia di klinik.

#### A. Melihat Daftar Layanan

1. Login sebagai **Admin Klinik**
2. Anda akan diarahkan ke halaman `/admin/services`
3. Tabel menampilkan semua layanan: kode prefix, nama, ruangan, status (Aktif/Nonaktif)

#### B. Menambah Layanan Baru

1. Di halaman `/admin/services`, klik tombol **Tambah Layanan**
2. Isi form:
   - **Nama Layanan** — contoh: `Poli Anak`
   - **Kode Prefix** — 1-3 huruf, contoh: `K` (akan menghasilkan nomor `K001`, `K002`, ...)
   - **Nama Ruangan** — contoh: `Ruang 3`
3. Klik **Simpan**
4. Layanan baru muncul di tabel

#### C. Mengedit Layanan

1. Klik ikon **pensil** (✏️) di baris layanan yang ingin diubah
2. Form edit muncul di bawah baris tersebut
3. Ubah data yang diperlukan
4. Klik **Perbarui**

#### D. Menonaktifkan / Mengaktifkan Layanan

1. Klik ikon **power** (⏻) di baris layanan
2. Status berubah: **Aktif** ↔ **Nonaktif**
3. Layanan nonaktif tidak muncul di panel resepsionis dan staff

#### E. Navigasi ke Panel Antrean

- Klik link **Panel Antrean** di navbar atas untuk melihat ringkasan antrean

---

### 2. Resepsionis

**Tugas:** Membuat nomor antrean untuk pasien yang datang.

#### A. Membuat Nomor Antrean

1. Login sebagai **Resepsionis**
2. Anda akan diarahkan ke halaman `/receptionist/queue`
3. Di bagian **"Buat nomor antrean"**, terlihat instruksi: *"Klik tombol di bawah untuk membuat nomor antrean baru"*
4. Setiap tombol menampilkan:
   - Nama layanan (contoh: `Poli Umum`)
   - Nomor berikutnya yang akan dibuat (contoh: `A003` — dinamis sesuai antrean hari ini)
   - Nama ruangan (contoh: `Ruang 1`)
5. Klik tombol layanan yang diinginkan
6. Notifikasi muncul: *"Nomor dibuat: A003"*
7. Nomor baru muncul di tabel **Daftar Antrean** dengan status **Menunggu**

#### B. Melihat Daftar Antrean Hari Ini

1. Tabel **Daftar Antrean** menampilkan semua antrean hari ini
2. Setiap baris menampilkan: Nomor, Layanan, Ruangan, Status, Waktu
3. Gunakan dropdown **Filter Status** untuk menyaring: Semua / Menunggu / Dipanggil / Dilayani / Selesai / Dilewati / Dibatalkan

#### C. Mencetak Tiket Antrean

1. Di tabel antrean, klik ikon **printer** (🖨️) pada baris antrean yang ingin dicetak
2. Jendela cetak browser akan terbuka dengan format tiket berisi:
   - Nama klinik
   - Nomor antrean
   - Layanan & ruangan
   - Tanggal
3. Klik **Print** di dialog browser

#### D. Membatalkan Antrean

1. Di tabel antrean, klik ikon **X** di baris antrean yang ingin dibatalkan
2. Status berubah menjadi **Dibatalkan**
3. Antrean yang sudah **Selesai** atau **Dibatalkan** tidak bisa dibatalkan lagi

#### E. Mereset Seluruh Antrean Hari Ini

1. Di bagian bawah panel resepsionis, klik tombol **Reset Antrean Hari Ini** (warna merah)
2. Dialog konfirmasi muncul: *"Semua tiket antrean hari ini akan dihapus permanen."*
3. Klik **Ya, Reset** untuk menghapus, atau **Batal** untuk membatalkan
4. Semua antrean hari ini dihapus — siap untuk hari baru

---

### 3. Petugas Poli (Staff)

**Tugas:** Memanggil pasien dan mengelola status antrean di poli/layanan tertentu.

#### A. Memilih Poli Aktif

1. Login sebagai **Petugas Poli**
2. Anda akan diarahkan ke halaman `/staff/queue`
3. Di bagian atas panel, dropdown **"PILIH POLI AKTIF"** menampilkan semua layanan aktif dengan format: `A — Poli Umum (Ruang 1)`
4. Pilih poli yang sedang Anda tangani

#### B. Memanggil Antrean Berikutnya

1. Pastikan poli sudah dipilih
2. Klik tombol **Panggil Berikutnya** (warna biru, paling atas)
3. Nomor antrean pertama dengan status **Menunggu** akan dipanggil
4. Display TV akan menampilkan nomor yang dipanggil
5. Suara panggilan akan terdengar jika browser mendukung text-to-speech

#### C. Memanggil Ulang

1. Jika pasien belum merespons, klik tombol **Panggil Ulang**
2. Nomor yang sama akan dipanggil kembali
3. Display TV dan suara panggilan akan diulang

#### D. Menandai Sedang Dilayani

1. Setelah pasien masuk ruangan, klik tombol **Layani**
2. Status berubah dari **Dipanggil** → **Dilayani**

#### E. Menandai Selesai

1. Setelah pemeriksaan selesai, klik tombol **Selesai**
2. Status berubah menjadi **Selesai**
3. Nomor tidak lagi muncul di antrean aktif

#### F. Melewati Antrean

1. Jika pasien tidak hadir setelah dipanggil, klik tombol **Lewati**
2. Status berubah menjadi **Dilewati**
3. Lanjutkan memanggil antrean berikutnya

#### G. Memantau Antrean Menunggu

- Di bawah panel aksi, strip **Antrean Menunggu** menampilkan 6 nomor berikutnya dalam antrean

---

### 4. Owner

**Tugas:** Melihat ringkasan operasional antrean hari ini.

1. Login sebagai **Owner**
2. Anda akan diarahkan ke halaman ringkasan `/`
3. Halaman menampilkan:
   - **4 kartu metrik** — jumlah antrean Menunggu, Dipanggil, Dilayani, Selesai
   - **Tabel daftar antrean** — semua antrean hari ini dengan filter status
4. Gunakan dropdown **Filter Status** untuk melihat subset antrean
5. Data diperbarui otomatis setiap 3 detik

---

### 5. Display TV

**Tugas:** Menampilkan antrean di layar ruang tunggu (TV/monitor).

#### A. Membuka Display

1. Dari halaman login, klik **Display TV**
2. Atau buka langsung `/display/main`
3. Display otomatis terbuka — **tidak perlu login**

#### B. Informasi yang Ditampilkan

- **Nama klinik** dan **cabang** di pojok kiri atas
- **Jam digital** real-time dengan format lengkap (hari, tanggal, jam, detik)
- **Nomor Dipanggil** — besar, di tengah layar
- **Layanan & Ruangan** dari nomor yang sedang dipanggil
- **Antrean Berikutnya** — daftar 8 nomor berikutnya yang menunggu

#### C. Filter per Poli

1. Gunakan dropdown di kanan atas untuk memilih poli tertentu
2. Pilih **Semua Poli** untuk melihat seluruh antrean
3. Pilih poli spesifik (contoh: `A — Poli Umum`) untuk hanya menampilkan antrean poli tersebut
4. Judul "Antrean Berikutnya" akan menampilkan nama poli yang dipilih

#### D. Mode Fullscreen

1. Klik tombol **maximize** (⛶) di pojok kanan atas
2. Display akan masuk mode fullscreen browser — ideal untuk TV
3. Klik **minimize** untuk keluar dari fullscreen

#### E. Suara Panggilan (Text-to-Speech)

- Saat nomor dipanggil, browser akan otomatis mengucapkan:
  > *"Nomor antrean A nol satu dua, silakan menuju Poli Umum, Ruang 1."*
- Fitur ini berjalan otomatis jika browser mendukung Web Speech API
- Tidak ada tombol on/off — cukup mute speaker browser jika tidak diperlukan

#### F. Koneksi Real-time

- Indikator di pojok kanan atas: **Realtime** (hijau) atau **Polling** (kuning)
- **Realtime** — data diperbarui instan via Server-Sent Events
- **Polling** — fallback, data diperbarui setiap 3 detik

---

## Ringkasan Status Antrean

| Status | Arti | Siapa yang Mengubah |
|---|---|---|
| **Menunggu** | Antrean baru dibuat, belum dipanggil | Resepsionis (otomatis saat buat) |
| **Dipanggil** | Nomor sudah dipanggil, pasien diharapkan menuju ruangan | Petugas Poli |
| **Dilayani** | Pasien sedang dalam pemeriksaan | Petugas Poli |
| **Selesai** | Pemeriksaan selesai | Petugas Poli |
| **Dilewati** | Pasien tidak hadir, antrean dilewati | Petugas Poli |
| **Dibatalkan** | Antrean dibatalkan (misal pasien pulang) | Resepsionis |

---

## Skenario Demo Lengkap

Berikut alur demo yang bisa didemonstrasikan ke calon client:

### Persiapan

1. Jalankan `npm run dev`
2. Jalankan `npm run db:seed` (jika database baru)
3. Buka 3 tab browser:
   - Tab 1: Display TV (`/display/main`)
   - Tab 2: Resepsionis (login via `/login`)
   - Tab 3: Petugas Poli (login via `/login`)

### Jalannya Demo

1. **Tab Display** — tampilkan fullscreen di layar besar/TV
2. **Tab Resepsionis** — buat 3-5 nomor antrean untuk Poli Umum
3. **Tab Display** — nomor baru muncul di "Antrean Berikutnya"
4. **Tab Petugas Poli** — pilih Poli Umum, klik **Panggil Berikutnya**
5. **Tab Display** — nomor besar muncul di tengah, suara panggilan terdengar
6. **Tab Petugas Poli** — klik **Layani**, lalu **Selesai**
7. **Tab Resepsionis** — buat 2 nomor untuk Poli Gigi
8. **Tab Display** — ganti filter ke Poli Gigi, tunjukkan antrean poli tersebut
9. **Tab Petugas Poli** — ganti poli ke Poli Gigi, panggil antrean
10. **Tab Resepsionis** — demonstrasikan cetak tiket dan pembatalan
11. **Login sebagai Admin** — tunjukkan CRUD layanan
12. **Login sebagai Owner** — tunjukkan ringkasan antrean

---

## Catatan

- **Database belum tersambung?** Aplikasi tetap berjalan dengan penyimpanan in-memory (data hilang saat server restart).
- **Migrasi database:** Jalankan `npm run db:migrate` sebelum `npm run db:seed`.
- **Reset data:** Gunakan tombol "Reset Antrean Hari Ini" di panel resepsionis.
- **Tahap 1 tidak mencakup:** data pasien, booking online, dashboard manajemen, RME, SATUSEHAT, atau BPJS.

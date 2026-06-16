# Product Roadmap — 6 Tahap Solid Klinik

Roadmap produk Solid Klinik dibagi menjadi 6 tahap agar pengembangan tidak melebar dan bisa dijual secara bertahap.

## Tahap 1 — Antrean Klinik

### Fokus

- Pembuatan nomor antrean
- Panel resepsionis
- Panel petugas poli/loket
- Display TV antrean
- Status antrean

### Status Antrean

- `waiting`
- `called`
- `serving`
- `done`
- `skipped`
- `cancelled`

### Output

Klinik bisa memakai sistem antrean digital secara internal.

### Nilai Bisnis

Tahap ini adalah entry point paling ringan untuk dijual ke klinik baru. Klinik bisa langsung merasakan manfaatnya tanpa harus mengubah seluruh proses operasional.

---

## Tahap 2 — Registrasi Pasien

### Fokus

- Data pasien
- Pasien baru dan pasien lama
- Registrasi kunjungan
- Pilih layanan/poli
- Pilih dokter
- Keluhan awal

### Output

Antrean tidak berdiri sendiri, tetapi terhubung dengan data kunjungan pasien.

### Nilai Bisnis

Klinik mulai memiliki database pasien dan riwayat kunjungan dasar.

---

## Tahap 3 — Booking Online + WhatsApp

### Fokus

- Pasien mengambil antrean dari HP
- Link publik klinik
- QR code antrean
- Estimasi antrean
- Notifikasi WhatsApp opsional
- Reminder pasien opsional

### Output

Klinik terlihat modern dan pasien bisa daftar sebelum datang.

### Nilai Bisnis

Tahap ini meningkatkan pengalaman pasien dan mengurangi penumpukan di ruang tunggu.

---

## Tahap 4 — Dashboard Manajemen

### Fokus

- Total kunjungan harian
- Jumlah pasien per layanan
- Pasien baru vs pasien lama
- Rata-rata waktu tunggu
- Antrean terlewat
- Jam ramai
- Laporan operasional klinik

### Output

Owner/yayasan bisa memantau operasional klinik.

### Nilai Bisnis

Tahap ini penting untuk decision maker karena mereka bisa melihat data operasional tanpa harus hadir langsung di klinik.

---

## Tahap 5 — RME Internal

### Fokus

- Catatan SOAP dasar
- Diagnosis
- Tindakan
- Resep sederhana
- Riwayat kunjungan
- Riwayat pemeriksaan
- Riwayat resep
- Lampiran dokumen medis opsional

### Output

Sistem berkembang menjadi rekam medis internal, tetapi belum mengklaim integrasi resmi SATUSEHAT.

### Nilai Bisnis

Tahap ini meningkatkan nilai produk dari sistem antrean menjadi sistem klinik yang lebih serius.

---

## Tahap 6 — Integrasi Lanjutan SATUSEHAT/BPJS Jika Diperlukan

### Fokus

- Mapping data ke standar yang dibutuhkan
- Persiapan struktur data interoperabilitas
- Kajian integrasi SATUSEHAT
- Kajian integrasi BPJS/Pcare/Antrean Faskes
- Registrasi dan proses resmi sesuai kebutuhan client
- Pengujian sandbox jika tersedia
- Implementasi API resmi jika akses sudah tersedia

### Output

Sistem siap dikembangkan ke integrasi resmi jika syarat administratif dan teknis sudah terpenuhi.

### Nilai Bisnis

Tahap ini cocok untuk klinik yang sudah lebih matang secara operasional dan ingin memenuhi kebutuhan integrasi resmi.

## Catatan Penting

Pada tahap awal, sistem tidak boleh mengklaim sudah terintegrasi SATUSEHAT atau BPJS kecuali integrasinya benar-benar sudah selesai dan terverifikasi.

Narasi yang aman:

> Sistem ini disiapkan sebagai fondasi digitalisasi klinik dan dapat dikembangkan menuju RME internal serta integrasi lanjutan sesuai kebutuhan dan kesiapan administratif klinik.

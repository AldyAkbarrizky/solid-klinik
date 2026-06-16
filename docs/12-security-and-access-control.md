# Security and Access Control — Solid Klinik

Karena sistem menyimpan data pasien, keamanan harus diperhatikan sejak awal.

## Minimal Security Requirement

- Password harus di-hash
- Role-based access control
- User hanya boleh mengakses data tenant-nya sendiri
- Validasi input
- Audit log untuk perubahan penting
- HTTPS saat production
- Backup database
- Tidak menampilkan data pasien di display TV kecuali diperlukan
- Environment variable tidak boleh masuk repository
- Error message tidak boleh membocorkan detail internal sistem

## Data Pasien

Data pasien yang disimpan pada MVP:

- Nama
- Nomor HP
- Tanggal lahir
- Jenis kelamin
- Alamat
- NIK opsional

Catatan:

> NIK sebaiknya dibuat opsional pada MVP untuk mengurangi risiko pengelolaan data sensitif.

## Tenant Isolation

Semua query data tenant harus memfilter berdasarkan `tenant_id`.

Contoh aturan:

- Resepsionis tenant A tidak boleh melihat pasien tenant B
- Admin klinik tenant A tidak boleh mengubah layanan tenant B
- Owner tenant A hanya melihat dashboard tenant A

## Role-Based Access Control

Setiap halaman harus mengecek role.

### Access Matrix

| Feature | Super Admin | Admin Klinik | Resepsionis | Staff | Owner | Display |
|---|---|---|---|---|---|---|
| Manage Tenant | Yes | No | No | No | No | No |
| Manage Services | Yes | Yes | No | No | No | No |
| Manage Doctors | Yes | Yes | No | No | No | No |
| Manage Users | Yes | Yes | No | No | No | No |
| Register Patient | No | Yes | Yes | No | No | No |
| Create Queue | No | Yes | Yes | No | No | No |
| Call Queue | No | Yes | No | Yes | No | No |
| View Dashboard | Yes | Yes | No | No | Yes | No |
| View Display | Yes | Yes | Yes | Yes | Yes | Yes |

## Authentication Rules

- Password disimpan dalam bentuk hash
- Session harus memiliki user id, role, dan tenant id
- User nonaktif tidak boleh login
- Login gagal harus menampilkan pesan umum
- Jangan mengirim password hash ke frontend

## Audit Log

Audit log wajib dibuat untuk aktivitas penting:

- Login
- Membuat pasien
- Mengubah pasien
- Membuat antrean
- Membatalkan antrean
- Memanggil antrean
- Menandai antrean selesai
- Mengubah layanan
- Mengubah dokter
- Mengubah user

## Display Security

Display TV sebaiknya:

- Tidak menampilkan nama lengkap pasien
- Tidak menampilkan NIK
- Tidak menampilkan nomor HP
- Hanya menampilkan nomor antrean, layanan, dan ruangan

## Backup

Production harus memiliki:

- Backup database berkala
- Dokumentasi restore
- Retensi backup sesuai kebutuhan client

## Development Rules

- Jangan commit `.env`
- Jangan gunakan data pasien asli untuk demo
- Jangan expose stack trace di production
- Jangan membuat endpoint tanpa auth kecuali endpoint public yang memang dibutuhkan

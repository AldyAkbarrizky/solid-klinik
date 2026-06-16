# API Requirements — Solid Klinik

Gunakan REST API untuk MVP.

Jika menggunakan Next.js full-stack, endpoint bisa diimplementasikan sebagai API routes atau server actions. Namun kontrak API tetap perlu dipahami agar logic rapi.

## Auth

### POST /api/auth/login

Login user.

### POST /api/auth/logout

Logout user.

### GET /api/auth/me

Mengambil data user yang sedang login.

---

## Tenants

### GET /api/tenants

Mengambil daftar tenant.

### POST /api/tenants

Membuat tenant baru.

### GET /api/tenants/:id

Mengambil detail tenant.

### PATCH /api/tenants/:id

Mengubah data tenant.

---

## Branches

### GET /api/branches

Mengambil daftar cabang tenant.

### POST /api/branches

Membuat cabang.

### GET /api/branches/:id

Mengambil detail cabang.

### PATCH /api/branches/:id

Mengubah data cabang.

---

## Services

### GET /api/services

Mengambil daftar layanan.

### POST /api/services

Membuat layanan.

### GET /api/services/:id

Mengambil detail layanan.

### PATCH /api/services/:id

Mengubah layanan.

### DELETE /api/services/:id

Menonaktifkan layanan atau menghapus soft delete.

---

## Doctors

### GET /api/doctors

Mengambil daftar dokter.

### POST /api/doctors

Membuat dokter.

### GET /api/doctors/:id

Mengambil detail dokter.

### PATCH /api/doctors/:id

Mengubah dokter.

### DELETE /api/doctors/:id

Menonaktifkan dokter.

---

## Users

### GET /api/users

Mengambil daftar user klinik.

### POST /api/users

Membuat user.

### GET /api/users/:id

Mengambil detail user.

### PATCH /api/users/:id

Mengubah user.

### DELETE /api/users/:id

Menonaktifkan user.

---

## Patients

### GET /api/patients

Mengambil daftar pasien.

Query examples:

```txt
GET /api/patients?search=budi
GET /api/patients?phone=08123456789
GET /api/patients?nik=327xxxx
```

### POST /api/patients

Membuat pasien baru.

### GET /api/patients/:id

Mengambil detail pasien.

### PATCH /api/patients/:id

Mengubah data pasien.

---

## Visits

### POST /api/visits

Membuat kunjungan pasien.

### GET /api/visits

Mengambil daftar kunjungan.

### GET /api/visits/:id

Mengambil detail kunjungan.

### PATCH /api/visits/:id

Mengubah kunjungan.

---

## Queue

### POST /api/queue/tickets

Membuat nomor antrean baru.

### GET /api/queue/tickets

Mengambil daftar antrean.

Query examples:

```txt
GET /api/queue/tickets?date=2026-06-16
GET /api/queue/tickets?serviceId=xxx
GET /api/queue/tickets?status=waiting
```

### GET /api/queue/tickets/:id

Mengambil detail antrean.

### PATCH /api/queue/tickets/:id/call

Memanggil antrean.

### PATCH /api/queue/tickets/:id/recall

Memanggil ulang antrean.

### PATCH /api/queue/tickets/:id/serve

Menandai pasien sedang dilayani.

### PATCH /api/queue/tickets/:id/done

Menandai antrean selesai.

### PATCH /api/queue/tickets/:id/skip

Melewati antrean.

### PATCH /api/queue/tickets/:id/cancel

Membatalkan antrean.

---

## Display

### GET /api/display/:branchId/current

Mengambil nomor antrean yang sedang dipanggil.

### GET /api/display/:branchId/next

Mengambil daftar antrean berikutnya.

### GET /api/display/:branchId/summary

Mengambil data ringkas untuk display TV.

---

## Dashboard

### GET /api/dashboard/summary

Mengambil ringkasan dashboard.

### GET /api/dashboard/visits-by-service

Mengambil jumlah kunjungan per layanan.

### GET /api/dashboard/waiting-time

Mengambil rata-rata waktu tunggu.

### GET /api/dashboard/patient-stats

Mengambil statistik pasien baru dan lama.

---

## Standard Response Format

Gunakan response konsisten.

### Success

```json
{
  "success": true,
  "data": {}
}
```

### Error

```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

## API Rules

- Semua API harus validasi input
- Semua API harus cek tenant access
- Semua API harus cek role access
- Jangan mengembalikan password hash
- Jangan mengakses data tenant lain
- Gunakan pagination untuk list data

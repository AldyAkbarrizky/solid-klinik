# Database Design — Solid Klinik

Database utama menggunakan PostgreSQL.

Semua tabel utama harus mendukung multi-tenant dengan field `tenant_id`.

## Prinsip Database

- Gunakan UUID sebagai primary key
- Gunakan `created_at` dan `updated_at`
- Gunakan soft delete jika diperlukan
- Semua data tenant harus terisolasi
- Hindari hardcoded ID
- Buat index pada field yang sering dicari
- Simpan histori antrean pada `queue_events`

---

## Tables

## 1. tenants

Menyimpan data client/klinik.

### Fields

- `id`
- `name`
- `slug`
- `status`
- `created_at`
- `updated_at`

### Notes

`slug` digunakan untuk identifikasi tenant pada URL atau konfigurasi.

---

## 2. branches

Menyimpan data cabang klinik.

### Fields

- `id`
- `tenant_id`
- `name`
- `address`
- `phone`
- `is_active`
- `created_at`
- `updated_at`

### Relations

- belongs to `tenants`

---

## 3. users

Menyimpan akun pengguna.

### Fields

- `id`
- `tenant_id`
- `name`
- `email`
- `password_hash`
- `role`
- `is_active`
- `created_at`
- `updated_at`

### Roles

- `super_admin`
- `clinic_admin`
- `receptionist`
- `staff`
- `owner`
- `display`

### Notes

Untuk `super_admin`, `tenant_id` boleh nullable jika dibutuhkan.

---

## 4. services

Menyimpan layanan/poli.

### Fields

- `id`
- `tenant_id`
- `branch_id`
- `name`
- `code_prefix`
- `room_name`
- `is_active`
- `created_at`
- `updated_at`

### Example

| name | code_prefix | room_name |
|---|---|---|
| Poli Umum | A | Ruang 1 |
| Poli Gigi | G | Ruang 2 |
| Farmasi | F | Farmasi |

---

## 5. doctors

Menyimpan data dokter.

### Fields

- `id`
- `tenant_id`
- `branch_id`
- `service_id`
- `name`
- `phone`
- `license_number`
- `is_active`
- `created_at`
- `updated_at`

### Relations

- belongs to `services`
- belongs to `branches`
- belongs to `tenants`

---

## 6. patients

Menyimpan data pasien.

### Fields

- `id`
- `tenant_id`
- `full_name`
- `nik`
- `birth_date`
- `gender`
- `phone`
- `address`
- `note`
- `created_at`
- `updated_at`

### Notes

`nik` bersifat opsional pada MVP.

---

## 7. visits

Menyimpan data kunjungan pasien.

### Fields

- `id`
- `tenant_id`
- `branch_id`
- `patient_id`
- `service_id`
- `doctor_id`
- `complaint`
- `visit_date`
- `status`
- `created_at`
- `updated_at`

### Status

- `registered`
- `in_queue`
- `in_service`
- `completed`
- `cancelled`

### Relations

- belongs to `patients`
- belongs to `services`
- belongs to `doctors`
- belongs to `branches`

---

## 8. queue_tickets

Menyimpan nomor antrean.

### Fields

- `id`
- `tenant_id`
- `branch_id`
- `visit_id`
- `service_id`
- `ticket_number`
- `sequence_number`
- `queue_date`
- `status`
- `called_at`
- `serving_at`
- `done_at`
- `skipped_at`
- `cancelled_at`
- `created_at`
- `updated_at`

### Status

- `waiting`
- `called`
- `serving`
- `done`
- `skipped`
- `cancelled`

### Notes

`sequence_number` adalah angka urut harian per layanan.

`ticket_number` adalah kombinasi prefix dan sequence, contoh `A001`.

---

## 9. queue_events

Menyimpan histori perubahan antrean.

### Fields

- `id`
- `tenant_id`
- `queue_ticket_id`
- `event_type`
- `old_status`
- `new_status`
- `created_by`
- `metadata`
- `created_at`

### Event Type

- `created`
- `called`
- `recalled`
- `serving`
- `done`
- `skipped`
- `cancelled`

### Notes

Setiap perubahan status antrean wajib membuat record di tabel ini.

---

## 10. audit_logs

Menyimpan log aktivitas user.

### Fields

- `id`
- `tenant_id`
- `user_id`
- `action`
- `entity_type`
- `entity_id`
- `metadata`
- `created_at`

### Notes

Audit log digunakan untuk aktivitas penting seperti:

- Login
- Membuat pasien
- Mengubah pasien
- Membuat antrean
- Membatalkan antrean
- Mengubah master data

---

## Suggested Indexes

- `users.email`
- `patients.tenant_id`
- `patients.full_name`
- `patients.phone`
- `queue_tickets.tenant_id`
- `queue_tickets.branch_id`
- `queue_tickets.queue_date`
- `queue_tickets.status`
- `queue_tickets.service_id`
- `visits.tenant_id`
- `visits.visit_date`

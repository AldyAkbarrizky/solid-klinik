# Realtime Queue Requirements — Solid Klinik

Display TV harus update otomatis saat antrean berubah.

## Pilihan Implementasi

Pilihan implementasi:

- Server-Sent Events
- WebSocket

Untuk MVP, gunakan pendekatan paling sederhana dan stabil.

Rekomendasi MVP:

> Gunakan Server-Sent Events jika lebih mudah diimplementasikan. Gunakan WebSocket jika struktur project sudah siap.

## Event yang Harus Real-time

Display TV dan panel antrean harus menerima update saat:

- Nomor antrean baru dibuat
- Nomor antrean dipanggil
- Nomor antrean dipanggil ulang
- Nomor antrean ditandai serving
- Nomor antrean selesai
- Nomor antrean skipped
- Nomor antrean cancelled

## Channel

Channel dapat dipisah berdasarkan `branch_id`.

Contoh:

```txt
queue:branch:{branchId}
```

Jika menggunakan service-based channel:

```txt
queue:branch:{branchId}:service:{serviceId}
```

## Event Types

- `QUEUE_CREATED`
- `QUEUE_CALLED`
- `QUEUE_RECALLED`
- `QUEUE_SERVING`
- `QUEUE_DONE`
- `QUEUE_SKIPPED`
- `QUEUE_CANCELLED`

## Data Event

Contoh payload:

```json
{
  "type": "QUEUE_CALLED",
  "branchId": "branch-id",
  "serviceId": "service-id",
  "ticketId": "ticket-id",
  "ticketNumber": "A012",
  "serviceName": "Poli Umum",
  "roomName": "Ruang 1",
  "calledAt": "2026-06-16T08:00:00Z"
}
```

## Display Behavior

Saat menerima event `QUEUE_CALLED`:

- Display menampilkan nomor antrean besar
- Display menampilkan nama layanan
- Display menampilkan ruangan
- Display memperbarui daftar antrean berikutnya
- Browser menjalankan text-to-speech jika fitur aktif

## Text-to-Speech

Text-to-speech boleh menggunakan Web Speech API bawaan browser.

Contoh teks:

```txt
Nomor antrean A nol satu dua, silakan menuju Poli Umum, Ruang 1.
```

## Fallback Jika Realtime Gagal

Jika realtime gagal:

- Display melakukan polling setiap 5 sampai 10 detik
- Tampilkan status koneksi di pojok layar admin/display
- Jangan membuat display blank saat koneksi realtime terputus

## Frontend Requirements

### Display TV

- Subscribe ke channel branch
- Update current queue saat event diterima
- Fetch ulang daftar next queue setelah event
- Jalankan suara panggilan untuk event call/recall

### Staff Queue Panel

- Update daftar antrean saat ada antrean baru
- Update status antrean saat antrean berubah

### Receptionist Queue

- Update daftar antrean saat ticket dibuat/dibatalkan

## Backend Requirements

- Setiap action queue harus publish realtime event
- Setiap action queue harus menyimpan queue event ke database
- Jangan publish event jika transaksi database gagal
- Event harus berisi data yang cukup untuk display

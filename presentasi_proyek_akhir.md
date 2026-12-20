# Presentasi Proyek Akhir: Sportiva

## Slide 1 — Masalah dan Pengguna

**Sportiva — Sistem Reservasi Lapangan Olahraga**

- Pemesanan manual menyulitkan pelanggan mengetahui jadwal yang tersedia dan berisiko menyebabkan jadwal bentrok.
- Pengelola membutuhkan cara yang lebih rapi untuk mengatur lapangan, jadwal, dan reservasi.
- Sportiva membantu pelanggan memesan lapangan secara online dan membantu admin mengelola reservasi.

**Narasi:** “Proyek kami adalah Sportiva, aplikasi reservasi lapangan olahraga. Aplikasi ini ditujukan untuk pelanggan yang ingin memesan lapangan dan pengelola yang mengatur jadwal serta booking.”

## Slide 2 — Fitur yang Selesai

- Registrasi dan login pelanggan.
- Melihat lapangan dan memilih waktu booking.
- Validasi data dan pencegahan jadwal bentrok.
- Dashboard dan riwayat reservasi.
- Pembayaran QRIS, Transfer Bank, E-wallet, dan pembatalan booking.
- Admin mengelola lapangan, jadwal, dan status reservasi.

**Perbandingan dengan target:**
Fitur inti reservasi dan pengelolaan admin sudah tersedia. Pembayaran mendukung QRIS, Transfer Bank, dan E-wallet dengan konfirmasi pada aplikasi.

**Narasi:** “Target utama proyek adalah memudahkan proses pemesanan dan mengurangi kesalahan jadwal. Fitur inti untuk pelanggan dan admin sudah berjalan. Untuk pembayaran, pengguna dapat memilih QRIS, Transfer Bank, atau E-wallet.”

## Slide 3 — Arsitektur Aplikasi

```text
Pelanggan / Admin
        ↓
Browser
        ↓
index.php — menerima permintaan
        ↓
Controller — memvalidasi booking
        ↓
Models — mengelola booking, pembayaran,
lapangan, dan jadwal
        ↓
SQLite — menyimpan data
        ↓
Hasil ditampilkan kembali di halaman aplikasi
```

**Narasi:** “Aplikasi menggunakan PHP Native dengan pemisahan MVC ringan. Browser mengirim permintaan ke aplikasi PHP, data diproses oleh controller dan model, lalu disimpan ke SQLite. Aplikasi ini tidak menggunakan API terpisah.”

## Slide 4 — Demo Langsung

1. Login atau daftar sebagai pelanggan.
2. Pilih lapangan aktif, tanggal mendatang, dan waktu yang valid.
3. Buat booking, lalu tunjukkan booking di dashboard.
4. Pilih QRIS, scan kode, lakukan transfer, centang konfirmasi, dan tunjukkan status **Dikonfirmasi**.
5. Coba masukkan email tidak valid. Tunjukkan bahwa sistem menolak input tersebut.

**Narasi:** “Ini alur utama pelanggan, dari memilih lapangan sampai booking terkonfirmasi. Sebagai kondisi gagal, saya coba mengirim email yang tidak valid. Sistem menolak data itu agar booking dengan informasi yang salah tidak dibuat.”

## Slide 5 — Pengujian dan UAT

- **Tes otomatis:** 12 skrip PHP dijalankan; semuanya lulus.
- Skenario tes mencakup validasi input, booking bentrok, pembayaran, pembatalan, akun, dan pengelolaan admin.
- **Temuan:** jadwal yang bertumpang tindih ditolak, sedangkan slot berdampingan tetap bisa dipesan.
- **Tindak lanjut:** lakukan uji coba dengan calon pengguna dan catat masukan mereka sebelum menyatakan UAT selesai.

**Narasi:** “Tes otomatis proyek sudah lulus 12 dari 12 skrip. Salah satu hasil pentingnya adalah sistem menolak booking yang bentrok, tetapi tetap menerima slot yang waktunya berdampingan. Catatan proyek belum mencantumkan peserta atau masukan dari UAT pengguna, jadi kami belum menyatakan UAT selesai.”

> **Catatan presenter:** Jangan mengarang peserta UAT atau komentar pengguna. Tambahkan nama/peran penguji, skenario, temuan, dan tindak lanjut setelah uji coba pengguna benar-benar dilakukan.

## Referensi Demo dan Tes

- Panduan menjalankan aplikasi dan demo: [HowToRun.md](HowToRun.md)
- Checklist fitur dan hasil tes: [checklist_mvp.md](checklist_mvp.md)
- Diagram alur sistem: [docs/uml/alur-sistem.md](docs/uml/alur-sistem.md)

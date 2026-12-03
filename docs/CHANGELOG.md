# Changelog — POS Frontend

Dokumen ini dimulai sebagai baseline dokumentasi repo. Daftar fitur di bawah bukan klaim bahwa fitur tersebut baru dirilis pada tanggal pencatatan.

## Baseline dokumentasi (2026-11-27)

- Mencatat stack, entry point, perintah yang tersedia, dan pemisahan frontend/API.
- Mendokumentasikan area authentication, master data, POS orders, shifts, dashboard, reports, settings, dan guide yang tampak pada kode frontend.
- Mencatat bahwa modul POS settlement belum tersedia dan memerlukan kontrak lintas repo sebelum implementasi.
- Menandai scaffold React Router dan skrip Docker `start` sebagai hal konfigurasi yang perlu ditinjau.

## Keputusan arsitektur (2026-12-01)

- Menetapkan ERP dan POS sebagai satu sistem terpadu tanpa mode POS-only; ERP menjadi pusat master bisnis dan POS berfokus pada transaksi.
- Mencatat bahwa pemetaan pemilik master, kontrak konsumsi POS, izin, dan perubahan lintas repo perlu diselaraskan sebelum implementasi terkait.

Untuk perubahan produk berikutnya, catat perubahan perilaku yang terlihat oleh pengguna, dampak pada API/schema, serta batasan atau dependency yang relevan. Jangan catat pekerjaan sebagai selesai hanya karena UI telah dibuat.

## Sinkronisasi frontend dengan API master POS (2026-12-02)

- Menghapus halaman dan route pengelolaan Branch, Category, dan Subcategory serta request mutasinya; frontend hanya membaca Branch untuk selector dan Category untuk item/order.
- Menahan Company management dan onboarding POS selama master Company ERP belum tersedia.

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

## Pemindahan administrasi Users dan Roles ke BSP (2026-12-08)

- Menghapus menu, route halaman, kartu dashboard, dan langkah panduan Users/Roles dari UI POS; URL lama diarahkan ke dashboard.
- Mempertahankan API/backend dan permission checks POS selama migrasi identity/RBAC lintas aplikasi berlangsung.

## BSP transition handoff (2026-12-08)

- BSP has an initial Svelte/Vite portal, development onboarding, POS/ERP catalog, and user/role administration screens backed by Sanctum in `laract-api`.
- User, role, permission, and branch-read routes are branch-independent for BSP; POS operational endpoints still require the POS branch session.
- The local POS frontend working tree already removes the Users/Roles navigation and routes, while the API remains. This does not establish that migration parity or verification is complete. Per-application POS/ERP roles are an acknowledged API schema gap.
- See the [Masterplan BSP implementation status](../../masterplan/portal/IMPLEMENTATION-STATUS.md).

## Penghapusan Company CRUD POS (2026-12-08)

- Menghapus menu, route UI, halaman, dan endpoint CRUD Company dari POS karena master Company dikelola ERP.
- Mempertahankan Company model, relasi `company_id`, dan registrasi awal POS yang masih membuat Company/Branch; migrasinya menunggu kontrak provisioning ERP.

## Penghapusan form registrasi POS (2026-12-15)

- Menghapus form registrasi, tautan dari halaman login, dan API helper `/register` di frontend POS; URL `/register` diarahkan ke halaman login.
- Mempertahankan endpoint API `/register` dan `/bsp/register`; `/register` membuat Company/owner/branch dan pemakai ERP-nya perlu dikonfirmasi.
- Pendaftaran akun POS mengikuti alur ERP sesuai keputusan pemilik proyek; autentikasi/login POS tetap tersedia.

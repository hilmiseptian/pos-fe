# Feature Registry — POS Frontend

Status di bawah menunjukkan keberadaan UI dan pemanggilan API pada kode frontend. Status ini tidak menjamin backend, izin, atau skema database telah diverifikasi.

| Area | Status terlihat | Cakupan / catatan |
|---|---|---|
| Authentication | Ada di frontend | Login, logout, dan verifikasi email. Form/route registrasi POS dihapus; registrasi akun dipindahkan ke ERP sesuai keputusan pemilik proyek. API `/register` pada laract-api tetap ada dan pemakainya perlu dipastikan. |
| User dan RBAC | Dikelola BSP | Halaman administrasi Users/Roles tidak ditampilkan di POS; POS tetap memakai identity dan policy untuk autentikasi serta permission transaksi. |
| Company | ERP mengelola master; POS CRUD dihapus | Menu, halaman, dan endpoint CRUD Company di POS dihapus. Endpoint `/register` API membuat Company/Branch dan `/bsp/register` digunakan BSP; jangan menonaktifkan sebelum kontrak ERP/BSP dipastikan. |
| Branch | Consumer baca saja | POS membaca branch untuk assignment user dan transaksi; pengelolaan branch dilakukan di ERP. |
| Catalog | Sebagian consumer baca | Item management tetap di frontend; kategori dibaca untuk item/order. Pengelolaan Category/Subcategory dilakukan di ERP dan halaman master tidak tersedia di POS. |
| Orders / POS | Ada di frontend | Order draft, manipulasi item, pembayaran, detail order. Kontrak API ada di `src/modules/orders/api.js`. |
| Shifts | Ada di frontend | Baca shift aktif/harian, buka dan tutup shift. Kode frontend tidak membuktikan keterikatan order/payment ke shift. |
| Reports | Ada di frontend | Sales summary dan laporan berdasarkan item, pembayaran, serta branch. |
| Dashboard | Ada di frontend | Ringkasan dashboard dari API. |
| Settings dan guide | Ada di frontend | Pengaturan aplikasi dan panduan penggunaan awal. |
| Settlement POS | Belum tersedia | Belum ditemukan UI, service, hook, route frontend, atau kontrak settlement. Perlu keputusan bisnis dan kontrak API/schema terlebih dahulu. |

## Keputusan arsitektur

- ERP dan POS merupakan satu sistem terpadu; mode POS-only tidak termasuk dalam cakupan produk.
- ERP menjadi pusat pengelolaan master bisnis. POS berfokus pada transaksi dan mengonsumsi master melalui kontrak API sistem.
- Daftar master, pemilik operasional per master, endpoint baca POS, dan otorisasi perlu diselaraskan dengan dokumentasi ERP/API. Keputusan ini menetapkan arah arsitektur, bukan menyatakan seluruh endpoint konsumen sudah tersedia.

## Area integrasi yang perlu dijaga

- Frontend menggunakan `VITE_API_PATH` dan endpoint POS API; dokumentasi ini tidak mendefinisikan kontrak server baru.
- Metode pembayaran yang ditampilkan frontend saat ini belum sama dengan konsep `paymentMethodID` pada rancangan settlement yang dibahas; validasi mapping harus dilakukan pada POS API dan schema bersama.
- Data settlement, otorisasi, COA, dan relasi transaksi ke shift belum dapat disimpulkan dari frontend.

Perbarui registry saat status fitur berubah dan tautkan ke PRD/API atau perubahan backend yang menjadi sumber kebenaran.

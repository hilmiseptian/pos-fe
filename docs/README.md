# Dokumentasi POS

Dokumentasi ini mencatat struktur frontend POS, modul yang tampak tersedia di kode, kontrak HTTP yang digunakan, dan batas integrasi dengan POS API serta ERP. Status fitur merupakan pembacaan kode frontend; bukan bukti bahwa endpoint atau database aktif telah diverifikasi.

## Indeks

- [Changelog](CHANGELOG.md): baseline dokumentasi dan riwayat perubahan berikutnya.
- [Feature Registry](FEATURE-REGISTRY.md): cakupan modul dan status implementasi yang terlihat dari frontend.
- [Kontrak API](api/README.md): endpoint yang dipanggil frontend dan hal yang perlu dicocokkan dengan API.
- [Database](database/README.md): batas akses frontend dan kepemilikan schema/migration.
- [Feature Registry Guide](feature-registry/README.md): cara memelihara daftar fitur dan statusnya.
- [Changelog Guide](changelog/README.md): format pencatatan perubahan.
- [PRD](prd/README.md): format kebutuhan untuk pekerjaan berikutnya.

## Stack dan alur aplikasi

- React 19, JavaScript/JSX, Vite, React Router DOM.
- TanStack Query untuk data asinkron, Axios untuk HTTP, Tailwind CSS dan DaisyUI untuk tampilan.
- Entry point saat ini: `index.html` → `src/app/main.jsx` → `src/app/App.jsx`.
- Modul fitur berada di `src/modules/`; komponen, layout, hook, utilitas, dan integrasi HTTP bersama berada di `src/shared/` atau `src/lib/`.
- Konfigurasi API menggunakan `VITE_API_PATH`. Jangan menyalin nilai rahasia atau URL lingkungan produksi ke dokumentasi.

## Pemeriksaan lokal

Perintah yang terdaftar di `package.json` adalah `npm run dev`, `npm run lint`, `npm run build`, dan `npm run preview`. Tidak ada skrip test frontend yang didefinisikan. Jalankan hanya pemeriksaan yang sesuai dengan instruksi pekerjaan dan lingkungan yang disetujui.

## Batas integrasi

ERP dan POS adalah satu sistem terpadu yang tidak memiliki mode POS-only. ERP menjadi pusat pengelolaan master bisnis; POS berfokus pada transaksi dan memakai master yang disediakan sistem ERP/POS. Frontend ini mengonsumsi POS API dan tidak mengelola koneksi database. ERP dan POS menggunakan database bersama menurut konteks proyek serta dokumentasi ERP. Perubahan kontrak maupun skema harus dikoordinasikan lintas repo; frontend tidak menjadi pemilik migration. Cocokkan kontrak API dan schema aktual sebelum mengandalkan nama kolom, tipe, relasi, atau lifecycle tertentu.

BSP menjadi pusat administrasi identity dan RBAC lintas aplikasi. POS tidak menampilkan modul pengelolaan Users/Roles; POS tetap mengonsumsi identitas serta policy yang dibutuhkan untuk sesi dan otorisasi transaksi. Penghapusan UI ini tidak menyatakan cutover backend atau migrasi data telah selesai.

Rincian kepemilikan setiap master dan endpoint konsumsi POS perlu diselaraskan di Feature Registry serta dokumentasi API. Keputusan arsitektur ini mencatat arah sistem; rincian API, izin, dan urutan migrasi tetap perlu ditetapkan per master.

## Catatan yang belum dipastikan

- `app/` berisi scaffold React Router, tetapi tidak dirujuk oleh entry point `index.html` saat ini.
- Dockerfile memanggil `npm run start`, tetapi `package.json` belum menyediakan skrip tersebut.
- README template sebelumnya digantikan oleh panduan singkat ini; konfigurasi build/Docker belum diuji.

## BSP migration handoff

BSP now has an initial portal, user administration, and role screens using `laract-api`. Its branchless administration APIs do not change branch-scoped POS operations. The POS working tree currently has uncommitted changes removing Users/Roles UI while retaining the API; this is not proof that migration or cutover verification is complete.

See the [Masterplan](../../masterplan/README.md), [BSP implementation status](../../masterplan/portal/IMPLEMENTATION-STATUS.md), and [accepted BSP decision](../../masterplan/decisions/ADR-0002-bsp-public-onboarding-central-rbac.md).
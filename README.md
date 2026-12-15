# POS Frontend

Frontend POS berbasis React dan Vite. Aplikasi berkomunikasi dengan POS API melalui `VITE_API_PATH`; frontend tidak mengakses database secara langsung.

## Dokumentasi

- [Panduan dokumentasi dan arsitektur](docs/README.md)
- [Feature registry](docs/FEATURE-REGISTRY.md)
- [Changelog](docs/CHANGELOG.md)
- [Kontrak API yang dipakai frontend](docs/api/README.md)
- [Batas dan kepemilikan database](docs/database/README.md)
- [Dokumentasi fitur](docs/feature-registry/README.md)
- [Format changelog](docs/changelog/README.md)
- [PRD](docs/prd/README.md)

## Mulai lokal

1. Siapkan `.env` lokal dengan `VITE_API_PATH` yang menunjuk ke POS API.
2. Pasang dependensi dari `package-lock.json` menggunakan `npm ci`.
3. Jalankan `npm run dev`.

Pemeriksaan yang tersedia di `package.json`: `npm run lint` dan `npm run build`. Tidak ada skrip test yang didefinisikan saat dokumentasi ini dibuat.

## Catatan struktur

`index.html` memuat `src/app/main.jsx`, yang merender aplikasi pada `src/app/App.jsx`. Direktori `app/` berisi scaffold React Router lain yang tidak menjadi entry point pada konfigurasi HTML saat ini. Dockerfile menjalankan `npm run start`, sedangkan skrip `start` belum didefinisikan di `package.json`; penggunaan Docker perlu ditinjau sebelum dijadikan cara menjalankan yang didukung.

## Cross-system coordination

- [Cross-system source of truth (Masterplan)](../masterplan/README.md)
- [BSP implementation and migration status](../masterplan/portal/IMPLEMENTATION-STATUS.md)

The current POS working tree has uncommitted changes removing Users/Roles navigation and routes while retaining the API. This is not proof of migration or cutover verification; see the Masterplan status before merging or publishing.
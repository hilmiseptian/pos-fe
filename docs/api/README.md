# Kontrak API POS

Dokumen ini merangkum pemanggilan HTTP yang ditemukan di frontend. POS API tetap menjadi sumber kebenaran untuk validasi, format request/response, autentikasi, dan perilaku transaksi. Cocokkan dengan route/controller/resource di repo API sebelum mengubah integrasi.

## Konfigurasi dan autentikasi

- Base URL berasal dari `VITE_API_PATH` (`src/shared/lib/axios.js`).
- Permintaan terautentikasi mengirim `Authorization: Bearer <token>` dan `Accept: application/json`.
- Respons `401` menghapus token/user dari local storage dan mengarahkan pengguna ke `/`.

## Endpoint yang dipakai

| Area | Endpoint frontend yang terlihat |
|---|---|
| Auth | `/login`, `/register`, `/logout`, `/email/verification-notification` |
| Orders | `/orders`, `/orders/open`, `/orders/{id}`, `/orders/{id}/cancel`, `/orders/{id}/items`, `/orders/{id}/items/{detailId}`, `/orders/{id}/payment` |
| Shifts | `/shifts/active`, `/shifts/today`, `/shifts/open`, `/shifts/{id}/close` |
| Items | `/items`, `/items/all`, `/items/{id}` |
| Branches | `/branches`, `/branches/{id}` |
| Reports | `/reports/sales-summary`, `/reports/sales-by-item`, `/reports/payment-breakdown`, `/reports/sales-by-branch` |
| Dashboard | `/dashboard/summary` |
| Companies dan users | Prefix `/companies` dan `/users` dengan operasi list/detail/create/update/delete |

Modul lain seperti roles, categories, dan subcategories juga memiliki API client tersendiri di `src/modules/`. Tabel ini ringkasan, bukan OpenAPI spec lengkap.

## Kontrak yang belum tersedia di frontend

Belum ditemukan endpoint/service settlement, pencarian atau pemetaan master payment method berdasarkan ID, COA, maupun workflow otorisasi settlement. Jangan mengarang endpoint atau field; sinkronkan kontrak dengan POS API terlebih dahulu dan dokumentasikan di repo pemilik API.

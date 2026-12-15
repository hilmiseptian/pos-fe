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
| Branches | `/branches` (read-only selector data) |
| Reports | `/reports/sales-summary`, `/reports/sales-by-item`, `/reports/payment-breakdown`, `/reports/sales-by-branch` |
| Dashboard | `/dashboard/summary` |
| Companies | Prefix `/companies` dengan operasi list/detail/create/update/delete |

Roles, users, and categories have API client definitions under `src/modules/`. User/role admin pages are no longer routed or rendered; their client code remains during the BSP cutover. POS still uses the authenticated identity and its permissions for the session and transaction authorization. POS reads active categories through `/categories/all` for item and order views. Branch selectors read `/branches`; branch assignments for staff come from the authenticated user's `branches` field. POS frontend no longer calls category, subcategory, or branch mutation endpoints. The Subcategory read endpoints remain available in POS API but are not currently consumed by this frontend.

## Kontrak yang belum tersedia di frontend

Belum ditemukan endpoint/service settlement, pencarian atau pemetaan master payment method berdasarkan ID, COA, maupun workflow otorisasi settlement. Jangan mengarang endpoint atau field; sinkronkan kontrak dengan POS API terlebih dahulu dan dokumentasikan di repo pemilik API.

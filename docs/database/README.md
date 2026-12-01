# Database dan integrasi ERP

Frontend POS tidak terhubung langsung ke database dan repo ini tidak memiliki migration atau schema database. Akses data dilakukan melalui POS API.

ERP dan POS merupakan satu sistem terpadu tanpa mode POS-only, dan menggunakan database bersama menurut konteks proyek serta dokumentasi ERP. ERP menjadi pusat master bisnis; POS mengonsumsi master tersebut untuk menjalankan transaksi. Dokumentasi ERP menyatakan migration fitur ERP diletakkan di repo POS/API. Pastikan kepemilikan migration dan urutan deployment dikoordinasikan lintas repo sebelum perubahan skema.

## Aturan perubahan

- Jangan menambah migration atau mengubah schema dari repo frontend.
- Jangan menjalankan migration terhadap database aktif tanpa instruksi eksplisit.
- Sebelum mengubah kontrak data, periksa migration/model/controller POS API dan query/model ERP yang memakai tabel yang sama.
- Catat kompatibilitas, foreign key, nullability/default, unique/index, status transaksi, serta dampak terhadap data lama.

## Settlement

Frontend belum memiliki schema settlement. Hubungan pembayaran dengan shift, master payment method, tipe/status settlement, COA, serta aturan otorisasi perlu dipastikan pada POS API dan ERP. Jangan menganggap rancangan field frontend sebagai schema database yang telah disetujui.

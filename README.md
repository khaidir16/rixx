# RIXX

Situs jasa Muh. Khaidir Nur: website, aplikasi, dan pendampingan paper informatika. Situsnya memakai HTML, CSS, dan JavaScript tanpa proses build.

Situs: <https://khaidir16.github.io/rixx/>

## Mengubah isi

- Teks, harga, contoh karya, dan kontak ada di `index.html`.
- Ringkasan riset ada di `riset.html`. `id` tiap riset harus sama dengan tautannya di `index.html`. Jangan menulis hasil riset yang naskahnya belum terbit.
- Nomor WhatsApp untuk nota ada di `js/order.js` (`WHATSAPP`). Nomor yang sama juga tertulis di `index.html`, `riset.html`, dan di pesan status `js/main.js`.
- Untuk menambah layanan, tambahkan `id` yang sama di `SERVICES` (`js/order.js`), di kotak centang nota, dan di daftar layanan (`data-pilih`).
- Warna dan ukuran ada di bagian `:root` pada `css/style.css`.

Nota tidak menyimpan data. Isinya disusun menjadi pesan, lalu dibuka di WhatsApp.

## Menjalankan dan menguji

```bash
python3 -m http.server 8000
npm test
python3 tests/smoke.py
```

`tests/smoke.py` memerlukan Playwright untuk Python beserta Chromium.

## Lisensi font

Archivo dan Kalam memakai SIL Open Font License 1.1.

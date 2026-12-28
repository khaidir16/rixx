# RIXX

Situs jasa Muh. Khaidir Nur: website, aplikasi, dan pendampingan paper informatika. Situs ini dibangun dengan Next.js, React, dan TypeScript, lalu diterbitkan sebagai situs statis di GitHub Pages.

Situs: <https://khaidir16.github.io/rixx/>

## Mengubah isi

Isi situs ada di `src/data/`:

- `services.ts`: daftar layanan. Nota dan bagian "Layanan" sama-sama memakai daftar ini.
- `papers.ts`: judul dan abstrak riset dalam bahasa Indonesia dan Inggris.
- `works.ts`: contoh karya beserta gambarnya.
- `home.ts`: tahap pendampingan paper dan tanya jawab.
- `contact.ts`: kontak dan media sosial. Nomor WhatsApp untuk tautan ada di `WHATSAPP` (`src/lib/order.ts`), dan nomor yang tampil ada di `WHATSAPP_LABEL`.

Harga dan teks pembuka ada di `src/app/page.tsx`. Warna dan ukuran ada di bagian `:root` pada `src/app/globals.css`.

Nota tidak menyimpan data. Isinya disusun menjadi pesan, lalu dibuka di WhatsApp.

## Menjalankan

Proyek ini memerlukan Node.js 22.18 atau yang lebih baru.

```bash
npm install
npm run dev
```

Buka <http://localhost:3000/rixx/>.

## Menguji

```bash
npm test
npm run typecheck
npm run test:browser
```

`npm run test:browser` memerlukan Playwright untuk Python beserta Chromium.

## Menerbitkan

```bash
npm run deploy
```

Perintah ini membangun situs dan mengirim hasilnya ke branch `gh-pages`. Push ke `main` saja tidak mengubah situs yang tayang.

## Lisensi pihak ketiga

Font Archivo dan Kalam memakai SIL Open Font License 1.1. Ikon media sosial berasal dari Simple Icons (CC0).

# RIXX

Situs jasa Muh. Khaidir Nur: website, aplikasi, dan pendampingan paper informatika. Situs ini dibangun dengan Next.js, React, dan TypeScript, lalu diterbitkan sebagai situs statis di GitHub Pages.

Situs: <https://khaidir16.github.io/rixx/>

## Mengubah isi

Isi situs ada di `src/data/`:

- `services.ts`: daftar layanan. Nota dan bagian "Layanan" sama-sama memakai daftar ini.
- `service-details.ts`: isi halaman tiap layanan di `/layanan/`.
- `service-questions.ts`: pertanyaan lanjutan yang muncul di nota setelah layanan dicentang.
- `papers.ts`: judul dan abstrak riset dalam bahasa Indonesia dan Inggris.
- `works.ts`: contoh karya beserta gambarnya.
- `home.ts`: tahap pendampingan paper dan tanya jawab.
- `invitation.ts`: acara, cerita, tempat, dan tema pada contoh undangan. Gambarnya digambar dengan SVG di `src/components/invitation/`, dan musiknya dibangkitkan oleh `src/lib/melody.ts`.
- `songs.ts`: nada tiap lagu pada contoh undangan.
- `navigation.ts`: menu di bagian atas.
- `contact.ts`: kontak dan media sosial. Alamat email ada di `email.ts`. Nomor WhatsApp untuk tautan ada di `WHATSAPP` (`src/lib/order.ts`), dan nomor yang tampil ada di `WHATSAPP_LABEL`.

Teks pembuka ada di `src/app/(situs)/page.tsx`. Harga ada di `STARTING_PRICE` dan `TYPING_PRICE` pada `services.ts`. Jawaban "Berapa harganya?" di `home.ts` dan deskripsi pencarian di `page.tsx` menulis angka yang sama. Tambahkan `price` pada sebuah layanan untuk memberinya harga sendiri. Warna dan ukuran ada di bagian `:root` pada `src/app/globals.css`.

Isi nota disusun menjadi pesan, lalu dibuka di WhatsApp. Draf nota hanya disimpan di `sessionStorage` browser pengunjung dan hilang saat tab ditutup.

Animasi ditulis di blok `prefers-reduced-motion: no-preference` pada `src/app/globals.css`. Bagian yang muncul saat digulir didaftarkan di `src/components/ScrollMotion.tsx`. Pengunjung yang mengurangi gerak di perangkatnya melihat halaman tanpa animasi.

## Tautan yang bisa dibagikan

- `/?layanan=website#nota` membuka nota dengan layanan yang sudah dicentang. Nilainya adalah `slug` di `services.ts`.
- `/contoh/undangan/?nama1=Ayu&nama2=Budi&tanggal=2027-02-14&untuk=Pak%20Ali` membuka contoh undangan dengan nama dan tanggal itu. Tambahkan `&warna=laut` atau `&warna=senja` untuk mengganti temanya, dan `&lagu=kanon`, `&lagu=mars`, atau `&lagu=ode` untuk mengganti lagunya.

Foto dan lagu yang diunggah pengunjung di contoh undangan disimpan di IndexedDB perangkatnya, tidak dikirim ke server, dan tidak ikut di tautan.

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

Font Archivo, Kalam, dan Rozha One memakai SIL Open Font License 1.1. Ikon media sosial berasal dari Simple Icons (CC0).

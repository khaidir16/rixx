import type { Metadata } from "next";

import { sitePath } from "@/lib/paths";

export const metadata: Metadata = { title: "Halaman tidak ditemukan | RIXX" };

export default function NotFound() {
  return (
    <main id="isi" className="riset-kop">
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamatnya mungkin sudah berubah. Buka <a href={sitePath("/")}>beranda</a> atau <a href={sitePath("/riset/")}>abstrak riset</a>.</p>
    </main>
  );
}

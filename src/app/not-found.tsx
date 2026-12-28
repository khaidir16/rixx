import Link from "next/link";

export default function NotFound() {
  return (
    <main id="isi" className="riset-kop">
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamatnya mungkin sudah berubah. Buka <Link href="/">beranda</Link> atau <Link href="/riset/">abstrak riset</Link>.</p>
    </main>
  );
}

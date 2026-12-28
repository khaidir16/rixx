import Link from "next/link";

import { ExternalLink } from "@/components/ExternalLink";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "@/data/contact";

export function Header() {
  return (
    <>
      <a className="skip" href="#isi">Langsung ke isi</a>
      <header className="top">
        <Link className="logo" href="/">RIXX</Link>
        <nav aria-label="Navigasi utama">
          <Link href="/#layanan">Layanan</Link>
          <Link href="/#paper">Paper</Link>
          <Link href="/riset/">Riset</Link>
          <Link href="/#karya">Karya</Link>
          <Link href="/#tanya">Tanya jawab</Link>
        </nav>
        <ExternalLink className="top__wa" href={WHATSAPP_URL}>{WHATSAPP_LABEL}</ExternalLink>
      </header>
    </>
  );
}

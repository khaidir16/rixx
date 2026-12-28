import { ExternalLink } from "@/components/ExternalLink";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "@/data/contact";
import { sitePath } from "@/lib/paths";

export function Header() {
  return (
    <>
      <a className="skip" href="#isi">Langsung ke isi</a>
      <header className="top">
        <a className="logo" href={sitePath("/")}>RIXX</a>
        <nav aria-label="Navigasi utama">
          <a href={sitePath("/#layanan")}>Layanan</a>
          <a href={sitePath("/#paper")}>Paper</a>
          <a href={sitePath("/riset/")}>Riset</a>
          <a href={sitePath("/#karya")}>Karya</a>
          <a href={sitePath("/#tanya")}>Tanya jawab</a>
        </nav>
        <ExternalLink className="top__wa" href={WHATSAPP_URL}>{WHATSAPP_LABEL}</ExternalLink>
      </header>
    </>
  );
}

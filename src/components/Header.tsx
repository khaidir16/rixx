import { ExternalLink } from "@/components/ExternalLink";
import { MobileMenu } from "@/components/MobileMenu";
import { WHATSAPP_LABEL, WHATSAPP_URL } from "@/data/contact";
import { NAVIGATION } from "@/data/navigation";
import { sitePath } from "@/lib/paths";

export function Header() {
  return (
    <>
      <a className="skip" href="#isi">Langsung ke isi</a>
      <header className="top">
        <a className="logo" href={sitePath("/")}>RIXX</a>
        <nav className="top__nav" aria-label="Navigasi utama">
          {NAVIGATION.map(({ label, href }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <ExternalLink className="top__wa" href={WHATSAPP_URL}>{WHATSAPP_LABEL}</ExternalLink>
        <MobileMenu />
      </header>
    </>
  );
}

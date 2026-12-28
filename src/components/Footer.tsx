import { ExternalLink } from "@/components/ExternalLink";
import { ShareButton } from "@/components/ShareButton";
import { EMAIL, SITE_URL, SOCIALS } from "@/data/contact";
import { sitePath } from "@/lib/paths";

export function Footer() {
  return (
    <footer className="kaki">
      <p className="kaki__ajak"><a href={sitePath("/#nota")}>Isi nota pesanan</a></p>
      <ul>
        <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        {SOCIALS.map(({ name, handle, href }) => (
          <li key={name}><ExternalLink href={href}>{name} {handle}</ExternalLink></li>
        ))}
      </ul>
      <p>© 2026 RIXX, Makassar</p>
      <ShareButton url={SITE_URL} title="RIXX, jasa website, aplikasi, dan paper" label="Bagikan situs ini" />
    </footer>
  );
}

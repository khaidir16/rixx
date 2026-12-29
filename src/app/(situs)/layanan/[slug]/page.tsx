import { notFound } from "next/navigation";

import { ExternalLink } from "@/components/ExternalLink";
import { PriceTag } from "@/components/PriceTag";
import { ScrollMotion } from "@/components/ScrollMotion";
import { ShareButton } from "@/components/ShareButton";
import { SITE_URL } from "@/data/contact";
import { SERVICE_DETAILS } from "@/data/service-details";
import { SERVICES, STARTING_PRICE, formatPrice, orderPath, servicePath } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

async function findService(params: Props["params"]) {
  const { slug } = await params;
  return SERVICES.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { id, slug, name, price = STARTING_PRICE } = await findService(params);
  return pageMetadata({ title: `Jasa ${name.toLowerCase()} | RIXX`, description: `${SERVICE_DETAILS[id].lead} ${formatPrice(price)}.`, path: `layanan/${slug}/` });
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  const { id, slug, name, link, price = STARTING_PRICE } = service;
  const { lead, work, prepare } = SERVICE_DETAILS[id];

  return (
    <main id="isi">
      <section className="jasa-kop" aria-labelledby="judul">
        <div>
          <h1 id="judul">{name}</h1>
          <p>{lead}</p>
        </div>
        <div className="jasa-pesan">
          <PriceTag price={price} />
          {price.note && <p>{price.note}</p>}
          <a className="tombol" href={orderPath(service)}>Pesan layanan ini</a>
          <ShareButton url={`${SITE_URL}layanan/${slug}/`} title={`Jasa ${name.toLowerCase()} | RIXX`} />
        </div>
      </section>

      <div className="jasa-isi">
        <section aria-labelledby="judul-kerja">
          <h2 id="judul-kerja">Yang bisa dikerjakan</h2>
          <ul>{work.map((item) => <li key={item}>{item}</li>)}</ul>
          {link && id !== "paper" && (
            <p>{link.before}<ExternalLink href={link.href}>{link.label}</ExternalLink></p>
          )}
        </section>
        <section aria-labelledby="judul-siap">
          <h2 id="judul-siap">Yang perlu Anda siapkan</h2>
          <ul>{prepare.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>Belum lengkap juga tidak apa-apa. Kirim yang ada dulu.</p>
        </section>
      </div>

      <nav className="jasa-lain" aria-labelledby="judul-lain">
        <h2 id="judul-lain">Layanan lain</h2>
        <ul>
          {SERVICES.filter((item) => item.id !== id).map((item) => (
            <li key={item.id}><a href={servicePath(item)}>{item.name}</a></li>
          ))}
        </ul>
      </nav>
      <ScrollMotion />
    </main>
  );
}

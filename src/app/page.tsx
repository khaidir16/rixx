import { Fragment } from "react";
import type { Metadata } from "next";

import portrait from "@/assets/khaidir.webp";
import { ExternalLink } from "@/components/ExternalLink";
import { OrderBar } from "@/components/OrderBar";
import { OrderForm } from "@/components/OrderForm";
import { OrderProvider } from "@/components/OrderProvider";
import { PickButton } from "@/components/PickButton";
import { ScrollMotion } from "@/components/ScrollMotion";
import { SocialIcon } from "@/components/SocialIcon";
import { EMAIL, GITHUB_URL, PORTFOLIO_URL, SITE_URL, SOCIALS } from "@/data/contact";
import { PAPER_STEPS, QUESTIONS } from "@/data/home";
import { PAPERS } from "@/data/papers";
import { SERVICES } from "@/data/services";
import type { Service } from "@/data/services";
import { WORKS } from "@/data/works";
import { WHATSAPP } from "@/lib/order";
import { sitePath } from "@/lib/paths";

const title = "RIXX | Jasa website, aplikasi, dan pendampingan paper informatika";
const description =
  "Jasa pembuatan website, aplikasi Android dan iPhone, dasbor data, pengetikan makalah dan laporan, serta pendampingan paper informatika untuk jurnal SINTA dan Scopus. Mulai Rp100.000. Dikerjakan Khaidir di Makassar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL },
  openGraph: { title, description, url: SITE_URL, type: "website", locale: "id_ID" },
};

const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "RIXX",
  url: SITE_URL,
  telephone: `+${WHATSAPP}`,
  email: EMAIL,
  priceRange: "Mulai Rp100.000",
  sameAs: SOCIALS.filter(({ icon }) => icon !== "whatsapp").map(({ href }) => href),
  address: { "@type": "PostalAddress", addressLocality: "Makassar", addressCountry: "ID" },
  founder: { "@type": "Person", name: "Muh. Khaidir Nur", url: PORTFOLIO_URL },
};

const HEADLINE = ["Jasa", "website,", "aplikasi,", "dan", "pendampingan", "paper", "informatika"];

function ServiceLink({ link }: { link: NonNullable<Service["link"]> }) {
  const isInternal = link.href.startsWith("#");
  return (
    <>
      {" "}
      {link.before}
      {isInternal ? <a href={link.href}>{link.label}</a> : <ExternalLink href={link.href}>{link.label}</ExternalLink>}.
    </>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="judul">
      <div className="hero__teks">
        <h1 id="judul">
          {HEADLINE.map((word, index) => (
            <Fragment key={word}><span className={`kata kata--${index + 1}`}>{word}</span>{" "}</Fragment>
          ))}
        </h1>
        <p className="hero__lead">
          Dikerjakan langsung oleh Khaidir, pengembang web dan mobile di Makassar. Pilih layanan di nota, tulis kebutuhan Anda, lalu kirim lewat WhatsApp.
        </p>
        <p className="hero__harga"><span>Mulai</span> <strong>Rp100.000</strong></p>
      </div>
      <OrderForm />
    </section>
  );
}

function Services() {
  return (
    <section className="layanan" id="layanan" aria-labelledby="judul-layanan">
      <div className="kepala">
        <h2 id="judul-layanan">Layanan</h2>
        <p>Semua mulai Rp100.000. Harga akhir mengikuti jumlah halaman, fitur, dan tenggat, dan disepakati di WhatsApp sebelum pengerjaan dimulai.</p>
      </div>
      <ul className="daftar">
        {SERVICES.map(({ id, name, description: text, link }) => (
          <li key={id}>
            <h3>{name}</h3>
            <p>{text}{link && <ServiceLink link={link} />}</p>
            <PickButton id={id} name={name} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function PaperSupport() {
  return (
    <section className="paper" id="paper" aria-labelledby="judul-paper">
      <div className="paper__dalam">
        <div className="kepala">
          <h2 id="judul-paper">Pendampingan paper SINTA dan Scopus</h2>
          <p>Ambil satu tahap saja, atau didampingi dari topik sampai tanggapan reviewer. Anda tetap penulis naskahnya dan pemegang keputusan ilmiahnya.</p>
        </div>
        <ol className="tahap">
          {PAPER_STEPS.map(({ name, text }) => (
            <li key={name}><h3>{name}</h3><p>{text}</p></li>
          ))}
        </ol>
        <div className="riset">
          <div>
            <h3>Riset yang saya kerjakan</h3>
            <p>Naskahnya masih disiapkan dan belum terbit. Pilih topik untuk membaca abstraknya.</p>
          </div>
          <ul>
            {PAPERS.map(({ id, title: name }) => (
              <li key={id}><a href={sitePath(`/riset/#${id}`)}>{name}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section className="karya" id="karya" aria-labelledby="judul-karya">
      <div className="kepala">
        <h2 id="judul-karya">Karya yang bisa dicoba</h2>
        <p>
          Semua tautan membuka aplikasi yang sudah tayang. Proyek lainnya ada di <ExternalLink href={PORTFOLIO_URL}>portofolio</ExternalLink> dan{" "}
          <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>.
        </p>
      </div>
      <div className="galeri">
        {WORKS.map(({ name, text, href, image, alt, isLarge }) => (
          <ExternalLink key={name} href={href} className={isLarge ? "karya__item karya__item--besar" : "karya__item"}>
            <img src={image.src} width={image.width} height={image.height} loading="lazy" alt={alt} />
            <span><strong>{name}</strong> {text}</span>
          </ExternalLink>
        ))}
      </div>
    </section>
  );
}

function Maker() {
  return (
    <section className="orang" aria-labelledby="judul-orang">
      <div className="orang__foto">
        <img src={portrait.src} width={portrait.width} height={portrait.height} loading="lazy" alt="Khaidir bersandar di sepeda motornya" />
      </div>
      <div className="orang__teks">
        <h2 id="judul-orang">Anda berurusan langsung dengan pembuatnya</h2>
        <p>Saya Muh. Khaidir Nur, mahasiswa S1 Informatika Universitas Muhammadiyah Makassar. RIXX adalah nama yang saya pakai untuk pekerjaan jasa.</p>
        <p>Sehari-hari saya memakai JavaScript, TypeScript, React, PHP, Flutter, dan Python. Riset saya tentang peringatan dini dan risiko bencana.</p>
        <p><ExternalLink href={PORTFOLIO_URL}>Buka portofolio lengkap</ExternalLink></p>
        <ul className="medsos" aria-label="Media sosial">
          {SOCIALS.map(({ icon, name, handle, href }) => (
            <li key={name}>
              <ExternalLink href={href}>
                <SocialIcon name={icon} />
                <span><strong>{name}</strong> {handle}</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="tanya" id="tanya" aria-labelledby="judul-tanya">
      <h2 id="judul-tanya">Tanya jawab</h2>
      <div>
        {QUESTIONS.map(({ question, answer }, index) => (
          <details key={question} open={index === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <OrderProvider>
      {/* Isi JSON-LD adalah konstanta di file ini, bukan masukan pengguna. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS).replace(/</g, "\\u003c") }} />
      <main id="isi">
        <Hero />
        <Services />
        <PaperSupport />
        <Works />
        <Maker />
        <Questions />
      </main>
      <OrderBar />
      <ScrollMotion />
    </OrderProvider>
  );
}

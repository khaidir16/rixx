import { AbstractList } from "@/components/AbstractList";
import { ExternalLink } from "@/components/ExternalLink";
import { ScrollMotion } from "@/components/ScrollMotion";
import { pageMetadata } from "@/lib/metadata";
import { buildWhatsAppUrl } from "@/lib/order";
import { sitePath } from "@/lib/paths";

const title = "Abstrak riset | RIXX";
const description =
  "Abstrak tujuh naskah riset Muh. Khaidir Nur tentang risiko bencana, peringatan dini, kualitas udara, dan data survei global. Naskahnya belum terbit.";

export const metadata = pageMetadata({ title, description, path: "riset/" });

export default function ResearchPage() {
  return (
    <main id="isi">
      <section className="riset-kop" aria-labelledby="judul">
        <h1 id="judul">Abstrak riset</h1>
        <p>Tujuh naskah berikut belum terbit, jadi isi dan angkanya masih bisa berubah. Sebagian ditulis bersama rekan peneliti.</p>
      </section>

      <section className="riset-isi" aria-label="Daftar abstrak">
        <AbstractList />
        <p className="riset-ajak">
          Sedang mengerjakan riset serupa? <a href={sitePath("/#paper")}>Lihat pendampingan paper</a> atau{" "}
          <ExternalLink href={buildWhatsAppUrl("Halo RIXX, saya mau bertanya tentang riset Anda.")}>tanya lewat WhatsApp</ExternalLink>.
        </p>
      </section>
      <ScrollMotion />
    </main>
  );
}

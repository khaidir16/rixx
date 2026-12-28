import localFont from "next/font/local";

import { Invitation } from "@/components/invitation/Invitation";
import { ScrollMotion } from "@/components/ScrollMotion";
import { pageMetadata } from "@/lib/metadata";

const rozha = localFont({ src: "../../../../fonts/rozha-latin.woff2", weight: "400", variable: "--font-rozha" });

export const metadata = pageMetadata({
  title: "Contoh undangan digital | RIXX",
  description: "Contoh undangan pernikahan digital yang bisa dicoba dengan nama dan tanggal Anda sendiri.",
  path: "contoh/undangan/",
  image: "og-undangan.png",
});

export default function InvitationPage() {
  return (
    <div className={rozha.variable}>
      <Invitation />
      <ScrollMotion />
    </div>
  );
}

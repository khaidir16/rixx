import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE_URL } from "@/data/contact";

import "./globals.css";

const archivo = localFont({
  src: "../fonts/archivo-latin.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
});

const kalam = localFont({
  src: "../fonts/kalam-latin.woff2",
  weight: "400",
  variable: "--font-kalam",
  preload: false,
});

// GitHub Pages tidak bisa mengirim header, jadi CSP dipasang lewat meta. Next.js menulis
// skrip inline saat build, sehingga 'unsafe-inline' diperlukan untuk script-src.
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "form-action https://wa.me https://api.whatsapp.com",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

export const metadata: Metadata = {
  // Next.js menambahkan basePath sendiri, jadi cukup domainnya.
  metadataBase: new URL(new URL(SITE_URL).origin),
  referrer: "strict-origin-when-cross-origin",
  openGraph: { type: "website", locale: "id_ID", siteName: "RIXX" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2433c9" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${archivo.variable} ${kalam.variable}`} data-scroll-behavior="smooth">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import type { StaticImageData } from "next/image";

import flood from "@/assets/karya/flood.webp";
import greencart from "@/assets/karya/greencart.webp";
import jelajah from "@/assets/karya/jelajah.webp";
import musikku from "@/assets/karya/musikku.webp";
import nurani from "@/assets/karya/nurani.webp";
import prakarsa from "@/assets/karya/prakarsa.webp";
import ragam from "@/assets/karya/ragam.webp";
import serasi from "@/assets/karya/serasi.webp";
import undangan from "@/assets/karya/undangan.webp";
import { sitePath } from "@/lib/paths";

type Work = { name: string; text: string; href: string; image: StaticImageData; alt: string; isLarge?: boolean };

export const WORKS: readonly Work[] = [
  {
    name: "Peta risiko banjir Makassar",
    text: "Dasbor machine learning dengan penjelasan SHAP",
    href: "https://khaidir16.github.io/makassar-flood-risk-dashboard/",
    image: flood,
    alt: "Peta risiko banjir Kota Makassar dengan peringkat kecamatan",
    isLarge: true,
  },
  {
    name: "GreenCart",
    text: "Toko online tanaman dengan pengujian otomatis",
    href: "https://greencart-uts.vercel.app",
    image: greencart,
    alt: "Beranda toko tanaman GreenCart",
  },
  {
    name: "SEPONGGEE",
    text: "Pemutar musik web, Android, dan iPhone",
    href: "https://khasic-8137b.web.app",
    image: musikku,
    alt: "Beranda pemutar musik SEPONGGEE",
  },
  {
    name: "SERASI",
    text: "Laboratorium Cooperative Learning dan bermain peran",
    href: "https://khaidir16.github.io/web-3-dan-4-serasi-pancasila/",
    image: serasi,
    alt: "Beranda laboratorium belajar SERASI",
  },
  {
    name: "PRAKARSA",
    text: "Simulasi PBL dan PjBL untuk mahasiswa PGSD",
    href: "https://khaidir16.github.io/web-1-dan-2-prakarsa-pancasila/",
    image: prakarsa,
    alt: "Beranda laboratorium belajar PRAKARSA",
  },
  {
    name: "Undangan digital",
    text: "Contoh undangan yang bisa dicoba dengan nama Anda",
    href: sitePath("/contoh/undangan/"),
    image: undangan,
    alt: "Contoh undangan pernikahan bergambar kapal pinisi di laut senja",
  },
  {
    name: "JELAJAH",
    text: "Misi Discovery dan Inquiry Learning untuk SD",
    href: "https://khaidir16.github.io/web-5-dan-6-jelajah-pancasila/",
    image: jelajah,
    alt: "Beranda laboratorium belajar JELAJAH",
  },
  {
    name: "NURANI",
    text: "Laboratorium CTL dan klarifikasi nilai",
    href: "https://khaidir16.github.io/web-7-dan-8-nurani-pancasila/",
    image: nurani,
    alt: "Beranda laboratorium belajar NURANI",
  },
  {
    name: "RAGAM",
    text: "Investigasi kelompok dan permainan kelas",
    href: "https://khaidir16.github.io/web-9-dan-10-ragam-pancasila/",
    image: ragam,
    alt: "Beranda laboratorium belajar RAGAM",
  },
];

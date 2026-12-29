import { sitePath } from "../lib/paths.ts";

export type ServiceId = "website" | "paper" | "dokumen" | "mobile" | "data" | "belajar" | "undangan" | "lain";

export type Price = { prefix: string; amount: string; unit?: string; note?: string };

export const STARTING_PRICE: Price = { prefix: "Mulai", amount: "Rp100.000" };
export const TYPING_PRICE: Price = {
  prefix: "Ketik",
  amount: "Rp5.000",
  unit: "per halaman",
  note: "Tarif ini untuk mengetik. Penyusunan laporan dari data, CV, dan slide dihitung menurut isinya.",
};

export const formatPrice = ({ prefix, amount, unit }: Price) => [prefix, amount, unit].filter(Boolean).join(" ");

export type Service = {
  id: ServiceId;
  slug: string;
  name: string;
  orderLabel: string;
  description: string;
  price?: Price;
  link?: { before?: string; label: string; href: string };
};

export const SERVICES: readonly Service[] = [
  {
    id: "website",
    slug: "website",
    name: "Website",
    orderLabel: "Website",
    description: "Profil usaha, toko online, sistem informasi, dan landing page yang nyaman dibuka di ponsel.",
    link: { before: "Contoh: ", label: "GreenCart", href: "https://greencart-uts.vercel.app" },
  },
  {
    id: "paper",
    slug: "pendampingan-paper",
    name: "Pendampingan paper",
    orderLabel: "Pendampingan paper SINTA/Scopus",
    description: "Bantuan metode, eksperimen, penyuntingan, dan format untuk naskah informatika yang menuju jurnal SINTA atau Scopus.",
    link: { label: "Lihat tahapannya", href: sitePath("/#paper") },
  },
  {
    id: "dokumen",
    slug: "pengetikan-makalah-laporan",
    name: "Pengetikan, makalah, dan laporan",
    orderLabel: "Ketik, makalah & laporan",
    description: "Mengetik ulang dari foto atau tulisan tangan, serta merapikan makalah dan laporan dari bahan Anda, termasuk daftar isi, tabel, dan daftar pustaka. Bisa juga untuk proposal, surat, CV, dan slide presentasi.",
    price: TYPING_PRICE,
  },
  {
    id: "mobile",
    slug: "aplikasi-android-iphone",
    name: "Aplikasi Android dan iPhone",
    orderLabel: "Aplikasi Android/iPhone",
    description: "Aplikasi mobile yang berbagi kode dengan versi webnya.",
    link: { before: "Contoh: ", label: "pemutar musik SEPONGGEE", href: "https://khasic-8137b.web.app" },
  },
  {
    id: "data",
    slug: "dasbor-data",
    name: "Dasbor data dan machine learning",
    orderLabel: "Dasbor data & machine learning",
    description: "Pembersihan data, model prediksi, dan peta atau grafik interaktif.",
    link: { before: "Contoh: ", label: "peta risiko banjir Makassar", href: "https://khaidir16.github.io/makassar-flood-risk-dashboard/" },
  },
  {
    id: "belajar",
    slug: "media-pembelajaran",
    name: "Media pembelajaran interaktif",
    orderLabel: "Media pembelajaran interaktif",
    description: "Situs belajar dengan materi, kuis, lembar kerja, dan mode dosen.",
    link: { before: "Contoh: ", label: "SERASI Pancasila", href: "https://khaidir16.github.io/web-3-dan-4-serasi-pancasila/" },
  },
  {
    id: "undangan",
    slug: "undangan-digital",
    name: "Undangan digital",
    orderLabel: "Undangan digital",
    description: "Halaman undangan untuk pernikahan atau acara, dibagikan lewat satu tautan.",
    link: { before: "Contoh: ", label: "undangan pernikahan", href: sitePath("/contoh/undangan/") },
  },
  {
    id: "lain",
    slug: "otomasi",
    name: "Otomasi dan permintaan lain",
    orderLabel: "Otomasi & permintaan lain",
    description: "Skrip, bot, olah data, atau pekerjaan digital lain yang belum ada di daftar ini. Tanyakan dulu, nanti saya jawab bisa atau tidak.",
  },
];

export const servicePath = ({ slug }: Pick<Service, "slug">) => sitePath(`/layanan/${slug}/`);

export const orderPath = ({ slug }: Pick<Service, "slug">) => sitePath(`/?layanan=${slug}#nota`);

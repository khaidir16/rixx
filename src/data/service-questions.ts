import type { ServiceId } from "./services.ts";

export type ServiceQuestion = { id: string; label: string; options: readonly string[] };

export const SERVICE_QUESTIONS: Readonly<Record<ServiceId, readonly ServiceQuestion[]>> = {
  website: [
    { id: "website-jenis", label: "Jenis", options: ["Profil usaha", "Toko online", "Sistem informasi", "Landing page", "Lainnya"] },
    { id: "website-halaman", label: "Jumlah halaman", options: ["1 halaman", "2–5 halaman", "Lebih dari 5 halaman"] },
  ],
  paper: [
    { id: "paper-tahap", label: "Tahap", options: ["Topik dan jurnal", "Eksperimen", "Penyuntingan", "Format dan sitasi", "Paket reproduksi", "Submit dan revisi", "Semua tahap"] },
    { id: "paper-target", label: "Target jurnal", options: ["SINTA", "Scopus", "Belum ditentukan"] },
  ],
  dokumen: [
    { id: "dokumen-jenis", label: "Jenis", options: ["Ketik ulang", "Makalah", "Laporan", "Proposal", "Surat atau CV", "Slide presentasi"] },
    { id: "dokumen-halaman", label: "Jumlah halaman", options: ["1–10 halaman", "11–30 halaman", "Lebih dari 30 halaman"] },
  ],
  mobile: [{ id: "mobile-perangkat", label: "Perangkat", options: ["Android", "iPhone", "Android dan iPhone"] }],
  data: [
    { id: "data-hasil", label: "Hasil", options: ["Dasbor", "Model prediksi", "Olah data dan grafik"] },
    { id: "data-kesiapan", label: "Data", options: ["Sudah ada", "Belum ada"] },
  ],
  belajar: [{ id: "belajar-jenjang", label: "Jenjang", options: ["SD", "SMP", "SMA/SMK", "Perguruan tinggi", "Umum"] }],
  undangan: [{ id: "undangan-acara", label: "Acara", options: ["Pernikahan", "Khitanan atau akikah", "Ulang tahun", "Acara lain"] }],
  lain: [],
};

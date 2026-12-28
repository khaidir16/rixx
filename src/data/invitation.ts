export const VENUE = "Anjungan Pantai Losari, Makassar";
export const VENUE_MAP = "https://www.google.com/maps/search/?api=1&query=Anjungan+Pantai+Losari+Makassar";

export const THEMES = [
  { id: "sabbe", label: "Sarung sutra" },
  { id: "laut", label: "Laut Losari" },
  { id: "senja", label: "Senja" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const EVENTS = [
  { name: "Mappacci", dayOffset: -1, time: "19.30 WITA", text: "Malam doa dan pemberian daun pacci untuk kedua mempelai." },
  { name: "Akad nikah", dayOffset: 0, time: "08.00–10.00 WITA", text: "Dihadiri keluarga dan sahabat dekat." },
  { name: "Resepsi", dayOffset: 0, time: "11.00–14.00 WITA", text: "Makan siang bersama dan foto dengan mempelai." },
] as const;

export const STORY = [
  { title: "Pertama bertemu", text: "Satu kelompok praktikum di kampus, dan sama-sama lupa membawa modul." },
  { title: "Lamaran", text: "Dua keluarga berkumpul, dan kue untuk tamu habis sebelum acara selesai." },
  { title: "Berlayar bersama", text: "Kami memulai perjalanan baru dan ingin Anda ada di sana." },
] as const;

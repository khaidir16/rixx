import { THEMES, VENUE } from "../data/invitation.ts";
import type { ThemeId } from "../data/invitation.ts";
import { SONGS } from "../data/songs.ts";
import type { SongId } from "../data/songs.ts";

export type Invitation = { first: string; second: string; date: string; guest: string; theme: ThemeId; song: SongId };

export const NAME_LIMIT = 30;
export const GUEST_LIMIT = 50;

const DAY_MS = 86_400_000;
const SATURDAY = 6;
const LEAD_DAYS = 60;
// Makassar memakai WITA (UTC+8).
const CEREMONY_TIME = "T08:00:00+08:00";
const END_TIME = "T14:00:00+08:00";

export const DEFAULT_INVITATION: Invitation = { first: "Raka", second: "Nadya", date: "2027-06-12", guest: "", theme: "sabbe", song: "petik" };

const toIsoDate = (time: number) => new Date(time).toISOString().slice(0, 10);

export function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  return !Number.isNaN(time) && toIsoDate(time) === value;
}

// Contoh selalu memakai hari Sabtu sekitar dua bulan ke depan supaya hitung mundurnya tidak habis.
export function upcomingSaturday(now: Date): string {
  const base = new Date(now.getTime() + LEAD_DAYS * DAY_MS);
  return toIsoDate(base.getTime() + ((SATURDAY - base.getUTCDay() + 7) % 7) * DAY_MS);
}

export function parseInvitation(search: string, now: Date): Invitation {
  const params = new URLSearchParams(search);
  // Dipotong per karakter utuh supaya emoji di batas akhir tidak terbelah.
  const read = (key: string, limit: number) => Array.from((params.get(key) ?? "").trim()).slice(0, limit).join("");
  const date = read("tanggal", 10);
  return {
    first: read("nama1", NAME_LIMIT) || DEFAULT_INVITATION.first,
    second: read("nama2", NAME_LIMIT) || DEFAULT_INVITATION.second,
    date: isValidDate(date) ? date : upcomingSaturday(now),
    guest: read("untuk", GUEST_LIMIT),
    theme: THEMES.find(({ id }) => id === params.get("warna"))?.id ?? DEFAULT_INVITATION.theme,
    song: SONGS.find(({ id }) => id === params.get("lagu"))?.id ?? DEFAULT_INVITATION.song,
  };
}

export function invitationQuery({ first, second, date, guest, theme, song }: Invitation): string {
  return new URLSearchParams({ nama1: first, nama2: second, tanggal: date, warna: theme, lagu: song, ...(guest.trim() && { untuk: guest }) }).toString();
}

export const shiftDate = (date: string, days: number) => toIsoDate(Date.parse(`${date}T00:00:00Z`) + days * DAY_MS);

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

export type Remaining = { days: number; hours: number; minutes: number; seconds: number };

export function timeRemaining(date: string, now: Date): Remaining | null {
  const total = Math.floor((Date.parse(`${date}${CEREMONY_TIME}`) - now.getTime()) / 1000);
  if (!(total > 0)) return null;
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3_600),
    minutes: Math.floor((total % 3_600) / 60),
    seconds: total % 60,
  };
}

const icsTime = (value: string | number) => new Date(value).toISOString().replace(/[-:]|\.\d{3}/g, "");
const icsText = (value: string) => value.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, " ");

export function buildCalendar({ first, second, date }: Invitation, now: Date): string {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RIXX//Contoh undangan//ID",
    "BEGIN:VEVENT",
    `UID:${date}-contoh-undangan@khaidir16.github.io`,
    `DTSTAMP:${icsTime(now.getTime())}`,
    `DTSTART:${icsTime(`${date}${CEREMONY_TIME}`)}`,
    `DTEND:${icsTime(`${date}${END_TIME}`)}`,
    `SUMMARY:${icsText(`Pernikahan ${first} & ${second}`)}`,
    `LOCATION:${icsText(VENUE)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function buildReply({ first, second }: Invitation, guest: string, isComing: boolean): string {
  const sender = guest.trim();
  const opening = sender ? `Saya ${sender}` : "Saya";
  return `${opening} ${isComing ? "akan hadir" : "belum bisa hadir"} di pernikahan ${first} & ${second}.`;
}

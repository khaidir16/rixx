import test from "node:test";
import assert from "node:assert/strict";
import { buildCalendar, invitationQuery, isValidDate, parseInvitation, shiftDate, timeRemaining, upcomingSaturday } from "../src/lib/invitation.ts";

const NOW = new Date("2026-12-28T12:00:00Z");

test("membaca kembali undangan dari tautannya sendiri", () => {
  const invitation = { first: "Ayu & Co", second: "Budi", date: "2027-02-14", guest: "Pak Ali", theme: "laut" as const, song: "kanon" as const };

  assert.deepEqual(parseInvitation(invitationQuery(invitation), NOW), invitation);
});

test("mengganti tanggal yang tidak valid dan memotong nama yang terlalu panjang", () => {
  const invitation = parseInvitation(`?tanggal=2027-02-31&nama1=${"a".repeat(200)}`, NOW);

  assert.equal(invitation.date, upcomingSaturday(NOW));
  assert.equal(invitation.first.length, 30);
});

test("memilih hari Sabtu setidaknya 60 hari ke depan", () => {
  const date = new Date(`${upcomingSaturday(NOW)}T00:00:00Z`);

  assert.equal(date.getUTCDay(), 6);
  assert.ok(date.getTime() - NOW.getTime() > 59 * 86_400_000);
});

test("menghitung sisa waktu menurut WITA dan berhenti setelah acara mulai", () => {
  assert.deepEqual(timeRemaining("2026-12-30", new Date("2026-12-28T22:58:57Z")), { days: 1, hours: 1, minutes: 1, seconds: 3 });
  assert.equal(timeRemaining("2026-12-30", new Date("2026-12-30T00:00:00Z")), null);
});

test("menulis kalender dengan waktu UTC dan teks yang di-escape", () => {
  const calendar = buildCalendar({ first: "Ayu, S.Kom", second: "Budi", date: "2027-02-14", guest: "", theme: "sabbe", song: "petik" }, NOW);

  assert.match(calendar, /DTSTART:20270214T000000Z\r\n/);
  assert.match(calendar, /SUMMARY:Pernikahan Ayu\\, S\.Kom & Budi\r\n/);
});

test("menolak tahun lima digit yang bisa diketik di kolom tanggal", () => {
  assert.equal(isValidDate("20270-06-12"), false);
});

test("tidak membelah emoji di batas panjang nama", () => {
  const { first } = parseInvitation(`?nama1=${"a".repeat(29)}%F0%9F%98%80b`, NOW);

  assert.doesNotThrow(() => encodeURIComponent(first));
  assert.ok(first.endsWith("\u{1F600}"));
});

test("memakai warna dan lagu bawaan untuk pilihan yang tidak dikenal", () => {
  assert.equal(parseInvitation("?lagu=toString", NOW).song, "petik");
  assert.equal(parseInvitation("?warna=toString", NOW).theme, "sabbe");
});

test("menghitung malam sebelum acara melewati pergantian bulan", () => {
  assert.equal(shiftDate("2027-03-01", -1), "2027-02-28");
});

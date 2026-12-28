import test from "node:test";
import assert from "node:assert/strict";
import { buildEmailUrl, buildMessage, buildWhatsAppUrl, validateOrder } from "../src/lib/order.ts";

test("menyusun pesan lengkap dari isi nota", () => {
  const message = buildMessage({
    name: " Rani ",
    services: ["website", "data"],
    detail: "Profil usaha",
    deadline: "akhir bulan",
  });

  assert.equal(
    message,
    "Halo RIXX, saya Rani.\n\nSaya mau pesan:\n- Website\n- Dasbor data & machine learning\n\nKebutuhan: Profil usaha\nTenggat: akhir bulan\n\nMohon info harga dan waktu pengerjaannya."
  );
});

test("melewati nama dan tenggat yang kosong", () => {
  const message = buildMessage({ name: "  ", services: ["paper"], detail: "Cek metode" });

  assert.match(message, /^Halo RIXX\.\n/);
  assert.doesNotMatch(message, /Tenggat|undefined/);
});

test("mengabaikan id layanan yang tidak dikenal", () => {
  assert.ok(validateOrder({ services: ["toString", "x"], detail: "a" }).services);
  assert.doesNotMatch(buildMessage({ services: ["toString"], detail: "a" }), /mau pesan/);
});

test("menolak nota tanpa layanan dan kebutuhan", () => {
  assert.deepEqual(Object.keys(validateOrder({ services: [], detail: "  " })), ["services", "detail"]);
  assert.deepEqual(validateOrder({ services: ["website"], detail: "Toko" }), {});
});

test("meloloskan karakter khusus ke URL WhatsApp tanpa rusak", () => {
  const message = "A & B #1?\nbaris + dua";
  const url = new URL(buildWhatsAppUrl(message));

  assert.equal(url.origin + url.pathname, "https://wa.me/6285750281871");
  assert.equal(url.searchParams.get("text"), message);
});

test("menyertakan jawaban hanya untuk layanan yang dipilih", () => {
  const message = buildMessage({
    services: ["website"],
    answers: { "website-jenis": "Toko online", "paper-target": "Scopus" },
    detail: "Toko",
  });

  assert.match(message, /- Website \(jenis: Toko online\)\n/);
  assert.doesNotMatch(message, /Scopus/);
});

test("menyusun tautan email dengan baris baru yang benar", () => {
  const url = new URL(buildEmailUrl("Satu & dua\nTiga"));

  assert.equal(url.pathname, "ammuparocca@gmail.com");
  assert.equal(url.searchParams.get("body"), "Satu & dua\r\nTiga");
});

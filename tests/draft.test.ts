import test from "node:test";
import assert from "node:assert/strict";
import { EMPTY_DRAFT, addRequestedService, parseDraft } from "../src/lib/draft.ts";

test("memulihkan draf nota yang tersimpan", () => {
  const draft = { name: "Rani", services: ["website", "dokumen"], answers: { "dokumen-jenis": "Makalah" }, detail: "Makalah", deadline: "Jumat" };

  assert.deepEqual(parseDraft(JSON.stringify(draft)), draft);
});

test("membuang isi draf yang rusak atau tidak dikenal", () => {
  assert.deepEqual(parseDraft("{rusak"), EMPTY_DRAFT);
  assert.deepEqual(parseDraft("null"), EMPTY_DRAFT);
  assert.deepEqual(parseDraft('{"name":5,"services":["x","paper"],"detail":null}'), { ...EMPTY_DRAFT, services: ["paper"] });
});

test("membuang jawaban yang bukan pilihan", () => {
  const json = '{"services":["paper"],"answers":{"paper-target":"Scopus","paper-tahap":"<b>","asing":"SINTA"}}';

  assert.deepEqual(parseDraft(json).answers, { "paper-target": "Scopus" });
});

test("mencentang layanan dari tautan tanpa menggandakannya", () => {
  const once = addRequestedService(EMPTY_DRAFT, "?layanan=undangan-digital");

  assert.deepEqual(once.services, ["undangan"]);
  assert.equal(addRequestedService(once, "?layanan=undangan-digital"), once);
  assert.equal(addRequestedService(EMPTY_DRAFT, "?layanan=asing"), EMPTY_DRAFT);
});

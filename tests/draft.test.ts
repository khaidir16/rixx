import test from "node:test";
import assert from "node:assert/strict";
import { EMPTY_DRAFT, parseDraft } from "../src/lib/draft.ts";

test("memulihkan draf nota yang tersimpan", () => {
  const draft = { name: "Rani", services: ["website", "dokumen"], detail: "Makalah", deadline: "Jumat" };

  assert.deepEqual(parseDraft(JSON.stringify(draft)), draft);
});

test("membuang isi draf yang rusak atau tidak dikenal", () => {
  assert.deepEqual(parseDraft("{rusak"), EMPTY_DRAFT);
  assert.deepEqual(parseDraft("null"), EMPTY_DRAFT);
  assert.deepEqual(parseDraft('{"name":5,"services":["x","paper"],"detail":null}'), { ...EMPTY_DRAFT, services: ["paper"] });
});

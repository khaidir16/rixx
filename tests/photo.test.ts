import test from "node:test";
import assert from "node:assert/strict";
import { fitWithin } from "../src/lib/photo.ts";

test("mengecilkan foto besar tanpa mengubah perbandingannya", () => {
  assert.deepEqual(fitWithin(4000, 3000, 1400), { width: 1400, height: 1050 });
  assert.deepEqual(fitWithin(1, 9000, 1400), { width: 1, height: 1400 });
});

test("tidak membesarkan foto kecil", () => {
  assert.deepEqual(fitWithin(300, 200, 1400), { width: 300, height: 200 });
});

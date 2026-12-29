import test from "node:test";
import assert from "node:assert/strict";
import { SONGS } from "../src/data/songs.ts";
import { SAMPLE_RATE, renderSong } from "../src/lib/melody.ts";

for (const { id, label } of SONGS) test(`${label} terdengar, tidak pecah, dan menyambung saat diulang`, () => {
  const track = renderSong(id);
  const quietest = Math.min(
    ...Array.from({ length: Math.floor(track.length / SAMPLE_RATE) }, (_, second) =>
      Math.max(...track.slice(second * SAMPLE_RATE, (second + 1) * SAMPLE_RATE).map(Math.abs)),
    ),
  );

  assert.ok(track.every((sample) => Math.abs(sample) <= 0.801));
  assert.ok(quietest > 0.02, `ada detik yang senyap: ${quietest}`);
  const jump = (i: number) => Math.abs((track[i] ?? 0) - (track.at(i - 1) ?? 0));
  const largest = track.reduce((max, _, i) => (i === 0 ? max : Math.max(max, jump(i))), 0);
  assert.ok(jump(0) <= largest, "sambungan lagu lebih kasar daripada petikan biasa");
});

test("setiap nada jatuh di dalam biramanya", () => {
  for (const { id, arpeggio, bars } of SONGS) {
    const beats = arpeggio.length / 2;
    assert.ok(bars.every(({ tune }) => tune.every(([beat], i) => beat < beats && (i === 0 || beat > (tune[i - 1]?.[0] ?? 0)))), id);
  }
});

// Lagu petik pendek buatan sendiri, dibangkitkan dengan algoritma Karplus–Strong.
// Tidak ada berkas audio yang diunduh dan tidak ada lagu berhak cipta.
export const SAMPLE_RATE = 22_050;

const BEAT_SECONDS = 60 / 76;
const BEATS_PER_BAR = 4;
const PLUCK_SECONDS = 2.6;
const RELEASE_SECONDS = 0.5;
const DAMPING = 0.4982;
const PEAK = 0.8;

type Bar = { chord: readonly number[]; tune: readonly (readonly [beat: number, note: number])[] };

const D = [50, 57, 62, 66];
const BM = [47, 54, 59, 62];
const G = [43, 50, 55, 59];
const A = [45, 52, 57, 61];

const BARS: readonly Bar[] = [
  { chord: D, tune: [[0, 78], [1.5, 76], [2, 74], [3, 69]] },
  { chord: BM, tune: [[0, 71], [1, 74], [2, 78]] },
  { chord: G, tune: [[0, 79], [1.5, 78], [2, 76], [3, 74]] },
  { chord: A, tune: [[0, 76], [2, 73], [3, 69]] },
  { chord: D, tune: [[0, 74], [1, 78], [2, 81], [3.5, 78]] },
  { chord: G, tune: [[0, 79], [1, 83], [2, 81], [3, 79]] },
  { chord: A, tune: [[0, 78], [1, 76], [2, 73], [3, 76]] },
  { chord: D, tune: [[0, 74]] },
];

const ARPEGGIO = [0, 1, 2, 3, 2, 3, 1, 2] as const;

const frequency = (note: number) => 440 * 2 ** ((note - 69) / 12);

function pluck(note: number, seed: number): Float32Array {
  const period = Math.round(SAMPLE_RATE / frequency(note));
  const output = new Float32Array(Math.floor(PLUCK_SECONDS * SAMPLE_RATE));
  let state = seed;
  let previous = 0;
  for (let i = 0; i < output.length; i += 1) {
    if (i < period) {
      state = (state * 16_807) % 2_147_483_647;
      previous = 0.5 * previous + 0.5 * ((state / 2_147_483_647) * 2 - 1);
      output[i] = previous;
    } else {
      output[i] = DAMPING * ((output[i - period] ?? 0) + (output[i - period - 1] ?? 0));
    }
  }
  // Senar bas masih berbunyi di akhir, jadi dipelankan dulu supaya tidak terdengar "klik".
  const release = RELEASE_SECONDS * SAMPLE_RATE;
  return output.map((sample, i) => sample * Math.min(1, (output.length - i) / release));
}

export function renderMelody(): Float32Array<ArrayBuffer> {
  const length = Math.round(BARS.length * BEATS_PER_BAR * BEAT_SECONDS * SAMPLE_RATE);
  const track = new Float32Array(length);

  const add = (beat: number, note: number, volume: number) => {
    const start = Math.round(beat * BEAT_SECONDS * SAMPLE_RATE);
    // Ekor nada di akhir lagu dilipat ke awal supaya pengulangannya tidak terputus.
    pluck(note, start + note).forEach((sample, i) => {
      const at = (start + i) % length;
      track[at] = (track[at] ?? 0) + sample * volume;
    });
  };

  BARS.forEach(({ chord, tune }, bar) => {
    const first = bar * BEATS_PER_BAR;
    ARPEGGIO.forEach((step, i) => add(first + i / 2, chord[step] ?? 0, 0.32));
    tune.forEach(([beat, note]) => add(first + beat, note, 0.6));
  });

  const loudest = track.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0);
  return track.map((sample) => (sample / loudest) * PEAK);
}

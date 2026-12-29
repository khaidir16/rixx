import { SONGS } from "../data/songs.ts";
import type { Song, SongId } from "../data/songs.ts";

// Suara petik dibangkitkan dengan algoritma Karplus–Strong, tanpa berkas audio.
export const SAMPLE_RATE = 22_050;

const ARPEGGIO_STEP_BEATS = 0.5;
const PLUCK_SECONDS = 2.6;
const RELEASE_SECONDS = 0.5;
const DAMPING = 0.4982;
const PEAK = 0.8;

const frequency = (note: number) => 440 * 2 ** ((note - 69) / 12);

function pluck(note: number): Float32Array {
  const period = Math.round(SAMPLE_RATE / frequency(note));
  const output = new Float32Array(Math.floor(PLUCK_SECONDS * SAMPLE_RATE));
  let state = note;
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

export function renderSong(id: SongId): Float32Array<ArrayBuffer> {
  const song: Song = SONGS.find((item) => item.id === id) ?? SONGS[0];
  const samplesPerBeat = (60 / song.bpm) * SAMPLE_RATE;
  const beatsPerBar = song.arpeggio.length * ARPEGGIO_STEP_BEATS;
  const length = Math.round(song.bars.length * beatsPerBar * samplesPerBeat);
  const track = new Float32Array(length);
  const plucks = new Map<number, Float32Array>();

  const add = (beat: number, note: number, volume: number) => {
    const sound = plucks.get(note) ?? pluck(note);
    plucks.set(note, sound);
    const start = Math.round(beat * samplesPerBeat);
    // Ekor nada di akhir lagu dilipat ke awal supaya pengulangannya tidak terputus.
    sound.forEach((sample, i) => {
      const at = (start + i) % length;
      track[at] = (track[at] ?? 0) + sample * volume;
    });
  };

  song.bars.forEach(({ chord, tune }, index) => {
    const first = index * beatsPerBar;
    song.arpeggio.forEach((step, i) => add(first + i * ARPEGGIO_STEP_BEATS, chord[step] ?? 0, 0.32));
    tune.forEach(([beat, note]) => add(first + beat, note, 0.6));
  });

  const loudest = track.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0);
  return track.map((sample) => (sample / loudest) * PEAK);
}

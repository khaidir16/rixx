// Nada ditulis sebagai nomor MIDI. Lagu klasik di sini sudah menjadi milik umum,
// dan suaranya dibangkitkan sendiri, jadi tidak ada rekaman orang lain yang dipakai.
type Note = readonly [beat: number, note: number];
export type Bar = { chord: readonly number[]; tune: readonly Note[] };
export type Song = { id: string; label: string; bpm: number; arpeggio: readonly number[]; bars: readonly Bar[] };

const D = [50, 57, 62, 66];
const BM = [47, 54, 59, 62];
const FSM = [42, 49, 54, 57];
const G = [43, 50, 55, 59];
const A = [45, 52, 57, 61];
const C = [48, 55, 60, 64];
const F = [41, 48, 53, 57];
const DM = [50, 57, 62, 65];

const LONG_ARPEGGIO = [0, 1, 2, 3, 2, 3, 1, 2];
const SHORT_ARPEGGIO = [0, 2, 1, 3];

const bar = (chord: readonly number[], ...tune: Note[]): Bar => ({ chord, tune });

const CANON_CHORDS = [D, A, BM, FSM, G, D, G, A];
const CANON_SLOW = [[78], [76], [74], [73], [71], [69], [71], [73]];
const CANON_MIDDLE = [[74, 78], [81, 79], [78, 74], [78, 76], [74, 71], [74, 81], [79, 83], [81, 79]];
const CANON_FAST = [
  [81, 78, 79, 81, 78, 79], [81, 69, 71, 73, 74, 76, 78, 79],
  [78, 74, 76, 78, 66, 67], [69, 71, 69, 67, 69, 66, 67, 69],
  [67, 71, 69, 67, 66, 64], [66, 64, 62, 64, 66, 67, 69, 71],
  [67, 71, 69, 71, 73, 74], [69, 71, 73, 74, 76, 78, 79, 81],
];
const SIX_NOTE_BEATS = [0, 1, 1.5, 2, 3, 3.5];

const canonBars = [CANON_SLOW, CANON_MIDDLE, CANON_FAST].flatMap((variation) =>
  variation.map((notes, index) => {
    const beatOf = (i: number) => (notes.length === 6 ? (SIX_NOTE_BEATS[i] ?? 0) : (i * 4) / notes.length);
    return bar(CANON_CHORDS[index] ?? D, ...notes.map((note, i): Note => [beatOf(i), note]));
  }),
);

const BRIDAL_OPENING = [
  bar(C, [0, 67], [1, 72], [1.75, 72]),
  bar(C, [0, 72]),
  bar(G, [0, 67], [1, 74], [1.75, 71]),
  bar(C, [0, 72]),
];

const ODE_LINE = [
  bar(D, [0, 78], [1, 78], [2, 79], [3, 81]),
  bar(A, [0, 81], [1, 79], [2, 78], [3, 76]),
  bar(D, [0, 74], [1, 74], [2, 76], [3, 78]),
];
const ODE_END = bar(D, [0, 76], [1.5, 74], [2, 74]);

export const SONGS = [
  {
    id: "petik",
    label: "Petikan senja (lagu RIXX)",
    bpm: 76,
    arpeggio: LONG_ARPEGGIO,
    bars: [
      bar(D, [0, 78], [1.5, 76], [2, 74], [3, 69]),
      bar(BM, [0, 71], [1, 74], [2, 78]),
      bar(G, [0, 79], [1.5, 78], [2, 76], [3, 74]),
      bar(A, [0, 76], [2, 73], [3, 69]),
      bar(D, [0, 74], [1, 78], [2, 81], [3.5, 78]),
      bar(G, [0, 79], [1, 83], [2, 81], [3, 79]),
      bar(A, [0, 78], [1, 76], [2, 73], [3, 76]),
      bar(D, [0, 74]),
    ],
  },
  { id: "kanon", label: "Kanon in D (Pachelbel)", bpm: 112, arpeggio: LONG_ARPEGGIO, bars: canonBars },
  {
    id: "mars",
    label: "Mars Pengantin (Wagner)",
    bpm: 72,
    arpeggio: SHORT_ARPEGGIO,
    bars: [
      ...BRIDAL_OPENING,
      bar(C, [0, 67], [1, 72], [1.75, 77]),
      bar(F, [0, 77], [1, 76], [1.75, 74]),
      bar(C, [0, 72], [1, 71], [1.75, 72]),
      bar(G, [0, 74]),
      ...BRIDAL_OPENING,
      bar(C, [0, 67], [1, 72], [1.75, 76]),
      bar(C, [0, 79], [1, 76], [1.75, 72]),
      bar(DM, [0, 69], [1, 74], [1.75, 76]),
      bar(C, [0, 72]),
    ],
  },
  {
    id: "ode",
    label: "Ode to Joy (Beethoven)",
    bpm: 108,
    arpeggio: LONG_ARPEGGIO,
    bars: [
      ...ODE_LINE,
      bar(A, [0, 78], [1.5, 76], [2, 76]),
      ...ODE_LINE,
      ODE_END,
      bar(A, [0, 76], [1, 76], [2, 78], [3, 74]),
      bar(D, [0, 76], [1, 78], [1.5, 79], [2, 78], [3, 74]),
      bar(A, [0, 76], [1, 78], [1.5, 79], [2, 78], [3, 76]),
      bar(A, [0, 74], [1, 76], [2, 69]),
      ...ODE_LINE,
      ODE_END,
    ],
  },
] as const satisfies readonly Song[];

export type SongId = (typeof SONGS)[number]["id"];

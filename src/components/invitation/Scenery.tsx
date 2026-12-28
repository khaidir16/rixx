import styles from "./invitation.module.css";

export function Jasmine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d="M0 0C-17 -14 -15 -38 0 -47C15 -38 17 -14 0 0Z" transform={`rotate(${angle})`} fill="#fff" stroke="var(--emas)" strokeWidth="1.5" />
      ))}
      <circle r="8" fill="var(--emas)" />
    </svg>
  );
}

export function Pinisi({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 520 380" aria-hidden="true">
      <g fill="none" stroke="var(--gelap)" strokeLinecap="round">
        <path d="M205 300V34M345 300V62" strokeWidth="7" />
        <path d="M205 40L22 262M205 60L72 276M345 66L205 150M345 66L476 292M205 40L345 66" strokeWidth="2" />
        <path d="M110 288L8 254" strokeWidth="7" />
      </g>
      <g fill="#fff8ec" stroke="var(--gelap)" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M196 62C150 128 100 200 34 252C84 250 118 240 142 226C168 180 188 122 196 62Z" />
        <path d="M197 100C178 160 146 218 100 266C140 268 168 258 186 244C196 200 199 150 197 100Z" />
        <path d="M214 118C262 118 306 128 334 142C336 188 334 226 326 262C290 250 250 248 214 252C222 206 222 162 214 118Z" />
        <path d="M214 50C238 66 266 92 286 116C262 110 238 108 214 108Z" />
        <path d="M354 132C396 136 436 148 462 166C464 204 460 236 450 268C420 256 386 252 354 256C362 214 362 174 354 132Z" />
        <path d="M354 76C376 90 398 108 414 130C394 124 374 122 354 122Z" />
        <path d="M335 84C312 104 288 118 262 120C288 134 314 138 335 134Z" />
      </g>
      <path d="M92 280C170 304 360 304 486 270C478 312 456 342 424 356H182C142 348 112 318 92 280Z" fill="var(--gelap)" />
      <path d="M102 294C180 318 366 316 482 284" fill="none" stroke="var(--emas)" strokeWidth="6" />
      <path d="M392 280V254H456V270Z" fill="var(--utama)" stroke="var(--gelap)" strokeWidth="3" />
      <path d="M205 34C224 26 238 40 258 30V48C238 58 224 44 205 52Z" fill="var(--utama)" />
    </svg>
  );
}

const WAVE = "M0 24C40 4 80 4 120 24S200 44 240 24S320 4 360 24S440 44 480 24S560 4 600 24S680 44 720 24S800 4 840 24S920 44 960 24S1040 4 1080 24S1160 44 1200 24S1280 4 1320 24S1400 44 1440 24S1520 4 1560 24S1640 44 1680 24S1760 4 1800 24S1880 44 1920 24S2000 4 2040 24S2120 44 2160 24S2240 4 2280 24S2360 44 2400 24V60H0Z";

export function Wave({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 2400 60" preserveAspectRatio="none" aria-hidden="true">
      <path d={WAVE} />
    </svg>
  );
}

const PETALS = Array.from({ length: 16 }, (_, index) => index + 1);

const ICONS = {
  music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0ZM20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z",
  muted: "M9 18V9M9 5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0ZM3 3l18 18",
  pause: "M8 5v14M16 5v14",
  resume: "M7 4l13 8l-13 8Z",
} as const;

export function ControlIcon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

export function Petals() {
  return (
    <div className={styles.petals} aria-hidden="true">
      {PETALS.map((petal) => (
        <i key={petal} />
      ))}
    </div>
  );
}

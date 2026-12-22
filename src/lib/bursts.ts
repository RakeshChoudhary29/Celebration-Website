/** One-shot bursts built on canvas-confetti (respects prefers-reduced-motion). */
import confetti from 'canvas-confetti';

export type BurstKind = 'confetti' | 'hearts' | 'sparkles' | 'clover' | 'stars' | 'snow';

let heart: confetti.Shape | undefined;
/** Page palette (from the mode's theme); falls back to each kind's default colours. */
let palette: string[] | undefined;
export function setPalette(colors: string[]) {
  palette = colors;
}
let clover: confetti.Shape | undefined;
let flake: confetti.Shape | undefined;

function shapes(kind: BurstKind): Partial<confetti.Options> {
  const s = baseShapes(kind);
  return palette && kind !== 'stars' ? { ...s, colors: palette } : s;
}

function baseShapes(kind: BurstKind): Partial<confetti.Options> {
  switch (kind) {
    case 'hearts':
      heart ??= confetti.shapeFromPath({
        path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
      });
      return { shapes: [heart], colors: ['#fb7185', '#f43f5e', '#ec4899', '#fda4af', '#ffffff'], scalar: 1.5 };
    case 'clover':
      clover ??= confetti.shapeFromText({ text: '🍀', scalar: 2 });
      return { shapes: [clover, 'star'], colors: ['#fde68a', '#f5c542', '#34d399'], scalar: 2 };
    case 'sparkles':
      return { shapes: ['star'], colors: ['#fef08a', '#fde68a', '#facc15', '#ffffff', '#86efac'], scalar: 1.2 };
    case 'stars':
      return { shapes: ['star'], colors: ['#ffffff', '#e0e7ff', '#c7d2fe', '#fef9c3'], scalar: 0.9 };
    case 'snow':
      flake ??= confetti.shapeFromText({ text: '❄️', scalar: 2 });
      return { shapes: [flake, 'circle', 'circle'], colors: ['#ffffff', '#e0f2fe', '#bae6fd'], scalar: 1.4 };
    default:
      return { colors: ['#f472b6', '#facc15', '#38bdf8', '#a78bfa', '#34d399', '#fb7185', '#ffffff'] };
  }
}

const base = { disableForReducedMotion: true, zIndex: 30 } satisfies confetti.Options;

/** Low-end phones get fewer particles (same heuristic as the ambient field in particles.ts). */
const nav = navigator as Navigator & { deviceMemory?: number };
const lite = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
const scaled = (count: number) => Math.round(count * (lite ? 0.55 : 1));

/** Small burst at a viewport point (pixels). */
export function burstAt(x: number, y: number, kind: BurstKind) {
  confetti({
    ...base,
    ...shapes(kind),
    particleCount: kind === 'clover' || kind === 'hearts' ? 18 : 34,
    spread: 70,
    startVelocity: kind === 'stars' ? 22 : 30,
    gravity: kind === 'hearts' ? 0.6 : 0.9,
    ticks: 140,
    origin: { x: x / innerWidth, y: y / innerHeight },
  });
}

/** Big multi-wave celebration (for "Yes!", candles out, etc.). */
export function celebrate(kind: BurstKind, waves = 3) {
  const opts = shapes(kind);
  for (let i = 0; i < waves; i++) {
    setTimeout(() => {
      confetti({ ...base, ...opts, particleCount: scaled(70), spread: 100, startVelocity: 45, origin: { x: 0.5, y: 0.55 } });
      confetti({ ...base, ...opts, particleCount: scaled(40), angle: 60, spread: 60, origin: { x: 0, y: 0.75 } });
      confetti({ ...base, ...opts, particleCount: scaled(40), angle: 120, spread: 60, origin: { x: 1, y: 0.75 } });
    }, i * 380);
  }
}

/** Welcome: two cannons from the bottom corners for ~1s. */
export function sideCannons(kind: BurstKind) {
  const opts = shapes(kind);
  const end = Date.now() + 650;
  const small = innerWidth < 640;
  // star/emoji shapes read much "heavier" than paper confetti, so send fewer of them
  const heavy = kind === 'sparkles' || kind === 'clover' || kind === 'stars' || kind === 'snow';
  let n = 0;
  (function frame() {
    if (heavy && n++ % 2) return void requestAnimationFrame(frame);
    const common = { ...base, ...opts, particleCount: small ? 2 : 4, spread: 50, startVelocity: small ? 46 : 60, ticks: 200 };
    confetti({ ...common, angle: 60, origin: { x: -0.02, y: 0.85 } });
    confetti({ ...common, angle: 120, origin: { x: 1.02, y: 0.85 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

/** Gentle shower falling from the top (e.g. when the signature appears). */
export function shower(kind: BurstKind) {
  confetti({
    ...base,
    ...shapes(kind),
    particleCount: scaled(innerWidth < 640 ? 30 : 60),
    angle: 270,
    spread: 150,
    startVelocity: 12,
    gravity: 0.55,
    drift: 0.4,
    ticks: 320,
    origin: { x: 0.5, y: -0.15 },
  });
}

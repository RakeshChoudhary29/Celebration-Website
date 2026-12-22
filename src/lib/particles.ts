/**
 * Lightweight ambient particle field on a single <canvas>.
 * Kinds: sparkles (twinkling glints), hearts (rising, swaying), stars (night sky +
 * shooting stars), balloons (rising with strings), snow (falling). Sprites are pre-rendered once,
 * counts scale with screen area and device power, and the loop pauses when hidden.
 * With prefers-reduced-motion a single static frame is drawn.
 */
import { prefersReducedMotion } from './personalize';

export type Kind = 'sparkles' | 'hearts' | 'stars' | 'balloons' | 'snow';

interface P {
  kind: Kind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  speed: number;
  depth: number;
  sprite: HTMLCanvasElement;
  alpha: number;
}

interface Shooting {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
}

const HEART_PATH = new Path2D(
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
);

function makeCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  return c;
}

function glintSprite(color: string, size = 48) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d')!;
  const r = size / 2;
  const halo = g.createRadialGradient(r, r, 0, r, r, r);
  halo.addColorStop(0, color);
  halo.addColorStop(0.18, color + 'aa');
  halo.addColorStop(0.45, color + '22');
  halo.addColorStop(1, color + '00');
  g.fillStyle = halo;
  g.fillRect(0, 0, size, size);
  // four-point star
  g.fillStyle = '#ffffff';
  g.beginPath();
  const a = r * 0.92;
  const b = r * 0.08;
  g.moveTo(r, r - a);
  g.quadraticCurveTo(r + b, r - b, r + a, r);
  g.quadraticCurveTo(r + b, r + b, r, r + a);
  g.quadraticCurveTo(r - b, r + b, r - a, r);
  g.quadraticCurveTo(r - b, r - b, r, r - a);
  g.fill();
  return c;
}

function dotSprite(color: string, size = 16) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d')!;
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.25, color);
  grad.addColorStop(1, color + '00');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

function heartSprite(color: string, size = 64) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d')!;
  g.shadowColor = color;
  g.shadowBlur = size * 0.18;
  const s = (size * 0.66) / 24;
  g.translate(size * 0.17, size * 0.15);
  g.scale(s, s);
  const grad = g.createLinearGradient(0, 3, 0, 22);
  grad.addColorStop(0, '#ffffff55');
  grad.addColorStop(0.25, color);
  grad.addColorStop(1, color);
  g.fillStyle = grad;
  g.fill(HEART_PATH);
  return c;
}

function balloonSprite(color: string, w = 60, h = 78) {
  const c = makeCanvas(w, h);
  const g = c.getContext('2d')!;
  const cx = w / 2;
  const ry = h * 0.42;
  const rx = w * 0.42;
  const cy = ry + 2;
  const grad = g.createRadialGradient(cx - rx * 0.35, cy - ry * 0.4, 2, cx, cy, ry * 1.1);
  grad.addColorStop(0, '#ffffffcc');
  grad.addColorStop(0.18, color);
  grad.addColorStop(1, shade(color, -0.35));
  g.fillStyle = grad;
  g.beginPath();
  g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
  // knot
  g.fillStyle = shade(color, -0.2);
  g.beginPath();
  g.moveTo(cx - 4, cy + ry - 1);
  g.lineTo(cx + 4, cy + ry - 1);
  g.lineTo(cx, cy + ry + 6);
  g.closePath();
  g.fill();
  return c;
}

/** Six-armed snowflake with little side branches. */
function flakeSprite(size = 48) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d')!;
  const r = size / 2;
  g.translate(r, r);
  g.strokeStyle = '#ffffff';
  g.lineWidth = size / 18;
  g.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -r * 0.9);
    g.moveTo(-r * 0.22, -r * 0.72);
    g.lineTo(0, -r * 0.5);
    g.lineTo(r * 0.22, -r * 0.72);
    g.stroke();
    g.rotate(Math.PI / 3);
  }
  return c;
}

/** Darken (negative) or lighten (positive) a #rrggbb colour. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  const r = f(n >> 16);
  const gg = f((n >> 8) & 255);
  const b = f(n & 255);
  return '#' + ((r << 16) | (gg << 8) | b).toString(16).padStart(6, '0');
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export interface FieldOptions {
  /** Hex colours (#rrggbb) used to tint sparkles. */
  sparkle?: string[];
  heart?: string[];
  balloon?: string[];
}

export interface Field {
  setKinds(kinds: Kind[], opts?: FieldOptions): void;
  /** Launch a shooting star (stars kind) from a point, or a random one. */
  shoot(x?: number, y?: number): void;
  destroy(): void;
}

export function createField(canvas: HTMLCanvasElement, initial: Kind[], options: FieldOptions = {}): Field {
  const ctx = canvas.getContext('2d')!;
  const reduced = prefersReducedMotion();
  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowEnd = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  const power = lowEnd ? 0.6 : 1;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let particles: P[] = [];
  let shooting: Shooting[] = [];
  let kinds: Kind[] = [];
  let opts: FieldOptions = options;
  let raf = 0;
  let last = performance.now();
  let nextShoot = performance.now() + 2500;

  const sprites = new Map<string, HTMLCanvasElement>();
  const sprite = (key: string, make: () => HTMLCanvasElement) => {
    let s = sprites.get(key);
    if (!s) sprites.set(key, (s = make()));
    return s;
  };

  function counts(kind: Kind) {
    const area = (W * H) / 1e4; // in 100x100 blocks
    const n = { sparkles: Math.min(70, area / 1.4), hearts: Math.min(28, area / 2.6), stars: Math.min(220, area * 1.6), balloons: Math.min(12, area / 6), snow: Math.min(160, area / 0.8) }[kind];
    return Math.max(kind === 'balloons' ? 5 : 8, Math.round(n * power));
  }

  function spawn(kind: Kind, initialPlace: boolean): P {
    const depth = rand(0.45, 1);
    const p: P = { kind, x: rand(0, W), y: rand(0, H), vx: 0, vy: 0, size: 0, phase: rand(0, Math.PI * 2), speed: rand(0.6, 1.4), depth, sprite: null!, alpha: 0 };
    switch (kind) {
      case 'sparkles': {
        const color = pick(opts.sparkle ?? ['#fde68a', '#ffffff', '#f5c542']);
        p.sprite = Math.random() < 0.35 ? sprite('g' + color, () => glintSprite(color)) : sprite('d' + color, () => dotSprite(color));
        p.size = p.sprite.width > 20 ? rand(14, 30) * depth : rand(4, 9) * depth;
        p.vy = -rand(4, 14) * depth;
        p.vx = rand(-3, 3);
        if (!initialPlace) p.y = H + p.size;
        break;
      }
      case 'hearts': {
        const color = pick(opts.heart ?? ['#fb7185', '#f43f5e', '#ec4899', '#fda4af', '#e11d48']);
        p.sprite = sprite('h' + color, () => heartSprite(color));
        p.size = rand(16, 40) * depth;
        p.vy = -rand(18, 42) * depth;
        if (!initialPlace) p.y = H + p.size;
        break;
      }
      case 'stars': {
        const color = pick(['#ffffff', '#e0e7ff', '#c7d2fe', '#fef9c3']);
        const glint = Math.random() < 0.06;
        p.sprite = glint ? sprite('g' + color, () => glintSprite(color)) : sprite('d' + color, () => dotSprite(color));
        p.size = glint ? rand(12, 22) : rand(2, 5.5) * depth;
        p.y = rand(0, H * 0.92);
        break;
      }
      case 'balloons': {
        const color = pick(opts.balloon ?? ['#f472b6', '#38bdf8', '#facc15', '#a78bfa', '#34d399', '#fb7185']);
        p.sprite = sprite('b' + color, () => balloonSprite(color));
        p.size = rand(46, 78) * depth;
        p.vy = -rand(22, 40) * (0.6 + depth * 0.5);
        if (!initialPlace) p.y = H + p.size * 2;
        else p.y = rand(H * 0.1, H * 1.3);
        break;
      }
      case 'snow': {
        const flake = Math.random() < 0.18;
        p.sprite = flake ? sprite('flake', () => flakeSprite()) : sprite('dsnow', () => dotSprite('#e0f2fe', 24));
        p.size = flake ? rand(12, 26) * depth : rand(4, 11) * depth;
        p.vy = rand(26, 60) * depth;
        p.vx = rand(-6, 10);
        if (!initialPlace) p.y = -p.size;
        break;
      }
    }
    return p;
  }

  function populate() {
    const keep = particles.filter((p) => kinds.includes(p.kind));
    particles = keep;
    for (const k of kinds) {
      const have = particles.filter((p) => p.kind === k).length;
      for (let i = have; i < counts(k); i++) particles.push(spawn(k, true));
    }
    // draw back-to-front so nearer (bigger) things overlap farther ones
    particles.sort((a, b) => a.depth - b.depth);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    populate();
    if (reduced) draw(0, performance.now());
  }

  function draw(dt: number, now: number) {
    ctx.clearRect(0, 0, W, H);
    const t = now / 1000;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const live = kinds.includes(p.kind);
      // fade in new particles, fade out retired kinds
      p.alpha = Math.max(0, Math.min(1, p.alpha + (live ? dt * 0.8 : -dt * 1.2)));
      if (!live && p.alpha <= 0) {
        particles.splice(i--, 1);
        continue;
      }
      let a = p.alpha;
      let x = p.x;
      const y = p.y;
      switch (p.kind) {
        case 'sparkles':
          p.y += p.vy * dt;
          p.x += p.vx * dt;
          a *= 0.35 + 0.65 * Math.abs(Math.sin(t * p.speed * 1.6 + p.phase));
          break;
        case 'hearts':
          p.y += p.vy * dt;
          x += Math.sin(t * p.speed + p.phase) * 18 * p.depth;
          a *= 0.35 + 0.55 * p.depth;
          break;
        case 'snow':
          p.y += p.vy * dt;
          p.x += p.vx * dt;
          x += Math.sin(t * p.speed + p.phase) * 16 * p.depth;
          a *= 0.4 + 0.6 * p.depth;
          break;
        case 'stars':
          a *= 0.25 + 0.75 * Math.pow(Math.abs(Math.sin(t * p.speed * 0.9 + p.phase)), 2);
          break;
        case 'balloons': {
          p.y += p.vy * dt;
          x += Math.sin(t * p.speed * 0.8 + p.phase) * 14;
          a *= 0.55 + 0.45 * p.depth;
          // string
          const s = p.size;
          const h = s * 1.3;
          const by = p.y + h * 0.5;
          ctx.globalAlpha = a * 0.5;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x, by);
          ctx.quadraticCurveTo(x + Math.sin(t * 2 + p.phase) * 8, by + s * 0.6, x - 2, by + s * 1.2);
          ctx.stroke();
          ctx.globalAlpha = a;
          ctx.drawImage(p.sprite, x - s / 2, p.y - h / 2, s, h);
          break;
        }
      }
      if (p.kind !== 'balloons') {
        ctx.globalAlpha = a;
        ctx.drawImage(p.sprite, x - p.size / 2, y - p.size / 2, p.size, p.size);
      }
      // recycle off-screen particles
      const gone = p.kind === 'snow' ? p.y > H + p.size : p.y < -p.size * 2;
      if (live && (gone || p.x < -60 || p.x > W + 60)) particles[i] = Object.assign(spawn(p.kind, false), { alpha: 0 });
    }
    // shooting stars
    for (let i = 0; i < shooting.length; i++) {
      const s = shooting[i];
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const k = s.life / s.max;
      if (k >= 1) {
        shooting.splice(i--, 1);
        continue;
      }
      const fade = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
      const len = 0.14;
      const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * len, s.y - s.vy * len);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(1, '#ffffff00');
      ctx.globalAlpha = fade;
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * len, s.y - s.vy * len);
      ctx.stroke();
      ctx.drawImage(sprite('dfff', () => dotSprite('#ffffff', 24)), s.x - 6, s.y - 6, 12, 12);
    }
    ctx.globalAlpha = 1;
  }

  function loop(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (kinds.includes('stars') && now > nextShoot) {
      shoot();
      nextShoot = now + rand(2800, 6500);
    }
    draw(dt, now);
    raf = requestAnimationFrame(loop);
  }

  function shoot(x?: number, y?: number) {
    if (reduced) return;
    const sx = x ?? rand(W * 0.1, W * 0.9);
    const sy = y ?? rand(0, H * 0.45);
    const dir = x !== undefined ? (sx > W / 2 ? -1 : 1) : Math.random() < 0.5 ? -1 : 1;
    const speed = rand(520, 820);
    const ang = rand(0.35, 0.6);
    shooting.push({ x: sx, y: sy, vx: Math.cos(ang) * speed * dir, vy: Math.sin(ang) * speed, life: 0, max: rand(0.8, 1.3) });
  }

  function onVisibility() {
    cancelAnimationFrame(raf);
    if (!document.hidden && !reduced) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  }

  function setKinds(next: Kind[], o?: FieldOptions) {
    kinds = next;
    if (o) opts = { ...opts, ...o };
    populate();
    if (reduced) {
      particles.forEach((p) => (p.alpha = kinds.includes(p.kind) ? 1 : 0));
      draw(0, performance.now());
    }
  }

  kinds = initial;
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibility);
  resize();
  if (reduced) {
    particles.forEach((p) => (p.alpha = 1));
    draw(0, performance.now());
  } else {
    raf = requestAnimationFrame(loop);
  }

  return {
    setKinds,
    shoot,
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}

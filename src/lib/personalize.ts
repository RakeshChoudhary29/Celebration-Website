/**
 * Read + sanitize the personalization params and fill [data-slot] elements.
 * Values are only ever written with textContent (never innerHTML).
 */

/** Most people one stockings page can hold (params n1…n6 / w1…w6). */
export const MAX_PEOPLE = 6;
const SLOTS = Array.from({ length: MAX_PEOPLE }, (_, i) => i + 1);

export interface Params {
  to: string;
  from: string;
  msg: string;
  /** YYYY-MM-DD, already validated. */
  since: string;
  /** Custom headline (stockings page). */
  title: string;
  /** Names and notes, one slot per person (stockings page); '' where not given. */
  names: string[];
  notes: string[];
}

const LIMITS = { to: 40, from: 40, msg: 280, title: 60, name: 24, note: 200 } as const;

function clean(value: string | null, max: number): string {
  if (!value) return '';
  return value
    .replace(/[\u0000-\u001f\u007f]/g, ' ') // control chars
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
    .trim();
}

export function readParams(search = location.search): Params {
  const q = new URLSearchParams(search);
  const since = (q.get('since') ?? '').trim();
  const validSince = /^\d{4}-\d{2}-\d{2}$/.test(since) && !Number.isNaN(Date.parse(since)) ? since : '';
  return {
    to: clean(q.get('to'), LIMITS.to),
    from: clean(q.get('from'), LIMITS.from),
    msg: clean(q.get('msg'), LIMITS.msg),
    since: validSince,
    title: clean(q.get('title'), LIMITS.title),
    names: SLOTS.map((n) => clean(q.get(`n${n}`), LIMITS.name)),
    notes: SLOTS.map((n) => clean(q.get(`w${n}`), LIMITS.note)),
  };
}

/** Fill name slots. `[data-slot="to"]` inside `[data-to-wrap]`; wrappers stay hidden without a name. */
export function applyParams(p: Params, root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-slot="to"]').forEach((el) => (el.textContent = p.to));
  root.querySelectorAll<HTMLElement>('[data-to-wrap]').forEach((el) => (el.hidden = !p.to));
  root.querySelectorAll<HTMLElement>('[data-slot="from"]').forEach((el) => (el.textContent = p.from));
  root.querySelectorAll<HTMLElement>('[data-from-wrap]').forEach((el) => (el.hidden = !p.from));
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

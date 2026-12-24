/**
 * Shared, per-page client state for a celebration page: the mode data embedded by the
 * layout, the ambient particle field, the tap-burst kind and the greeting choreography.
 * Every client script on the page imports this one module, so state is shared.
 */
import { createField, type Field, type Kind } from './particles';
import { burstAt, setPalette, shower, sideCannons, type BurstKind } from './bursts';
import { applyParams, prefersReducedMotion, readParams, type Params } from './personalize';

export interface ModeData {
  id: string;
  messages: string[];
  effects: Kind[];
  burst: BurstKind;
  confetti: string[];
  notes?: string[];
}

let data: ModeData | undefined;
export function modeData(): ModeData {
  data ??= JSON.parse(document.getElementById('mode-data')!.textContent!) as ModeData;
  return data;
}

let params: Params | undefined;
export function getParams(): Params {
  params ??= readParams();
  return params;
}

let field: Field | undefined;
export function getField(): Field {
  field ??= createField(document.getElementById('field') as HTMLCanvasElement, modeData().effects, { sparkle: modeData().confetti });
  return field;
}

/** Tap-anywhere burst kind; scenes may change it (e.g. sparkles → hearts). */
export const tap = { kind: undefined as BurstKind | undefined, enabled: true };

/** Set while a message is typing out; a tap sets `skip` to finish it at once. */
let typing: { skip: boolean } | null = null;
let tapped = false;

export function initStage() {
  const p = getParams();
  applyParams(p);
  getField();
  const md = modeData();
  setPalette(md.confetti);
  const hint = document.getElementById('tap-hint');
  // Welcome cannons as the headline lands, then a soft shower when the signature appears.
  setTimeout(() => sideCannons(md.burst === 'stars' ? 'sparkles' : md.burst), 900);
  document.addEventListener(
    'greeting:done',
    () => {
      shower(md.burst === 'hearts' || md.burst === 'snow' ? md.burst : 'sparkles');
      // Only teach "tap anywhere" to people who have not found it already.
      setTimeout(() => !tapped && hint?.classList.add('is-in'), 1200);
    },
    { once: true },
  );
  let lastTap = 0;
  document.addEventListener('pointerdown', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select, label, [role="button"], [data-no-burst]')) return;
    if (typing) typing.skip = true; // impatient readers: tap to show the whole message
    if (!tap.enabled) return;
    const now = performance.now();
    if (now - lastTap < 220) return;
    lastTap = now;
    tapped = true;
    hint?.classList.remove('is-in');
    burstAt(e.clientX, e.clientY, tap.kind ?? md.burst);
    if (md.effects.includes('stars')) getField().shoot(e.clientX, e.clientY);
  });
}

/* ---------------- Greeting choreography ---------------- */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Type text into `el`, keeping the final layout reserved by a hidden ghost copy.
 * Screen readers get the whole text at once from a visually hidden copy, and the
 * paragraph ends up as plain text. A tap anywhere finishes the typing instantly.
 */
export async function typeInto(el: HTMLElement, text: string, cps = 42) {
  if (prefersReducedMotion()) {
    el.textContent = text;
    return;
  }
  const sr = document.createElement('span');
  const typed = document.createElement('span');
  const caret = document.createElement('span');
  const ghost = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  typed.setAttribute('aria-hidden', 'true');
  caret.className = 'tw-caret';
  caret.setAttribute('aria-hidden', 'true');
  ghost.className = 'tw-ghost';
  ghost.setAttribute('aria-hidden', 'true');
  ghost.textContent = text;
  el.replaceChildren(sr, typed, caret, ghost);
  const state = (typing = { skip: false });
  const chars = Array.from(text);
  for (let i = 0; i < chars.length && !state.skip; i++) {
    typed.textContent += chars[i];
    ghost.textContent = chars.slice(i + 1).join('');
    await sleep(/[.,!?…—]/.test(chars[i]) ? 1000 / cps + 160 : 1000 / cps);
  }
  typing = null;
  el.textContent = text;
  el.append(caret);
  await sleep(state.skip ? 250 : 500);
  caret.remove();
}

/** Reveal elements one after another with a small stagger. */
export async function revealSeq(els: Iterable<Element>, stagger = 260) {
  for (const el of els) {
    if ((el as HTMLElement).hidden) continue;
    el.classList.add('is-in');
    await sleep(stagger);
  }
}

let started = false;
/**
 * Run the greeting inside `[data-greeting]`: type the message, then reveal every
 * `[data-after]` element (signature, hints, buttons) in order. Fires `greeting:done`.
 */
export async function startGreeting(root: ParentNode = document) {
  if (started) return;
  started = true;
  const msgEl = root.querySelector<HTMLElement>('[data-slot="msg"]');
  if (msgEl) {
    const p = getParams();
    const msgs = modeData().messages;
    const text = p.msg || msgs[Math.floor(Math.random() * msgs.length)];
    msgEl.classList.add('is-in');
    await typeInto(msgEl, text);
  }
  await revealSeq(root.querySelectorAll('[data-after]'));
  document.dispatchEvent(new CustomEvent('greeting:done'));
}

export const wait = sleep;

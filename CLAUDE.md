# Celebration Website

A static website of private, shareable, animated celebration pages. You open a secret URL, such as
`/28kfkfnv/?to=Priya+Sharma&from=Rakesh`, and get a full-screen animated greeting.
It is hosted on **GitHub Pages** as a project site (`https://<user>.github.io/Celebration-Website/`).

## Tech stack

| Concern        | Choice                                   | Why |
|----------------|------------------------------------------|-----|
| Framework      | **Astro 7** (static output)              | Builds one real HTML file per route, so there are no SPA 404 problems on GitHub Pages. Ships no JS by default. |
| Styling        | **Tailwind CSS v4** via `@tailwindcss/vite` | Design tokens live in `@theme` in `src/styles/global.css`. There is no `tailwind.config.js`. |
| Animations     | CSS keyframes first, then `canvas-confetti`; GSAP or Lottie only if really needed | Keeps the pages light. Every effect respects `prefers-reduced-motion`. |
| Fonts          | Fraunces (display) + Inter (body), from Google Fonts | Modern editorial look. |
| Language       | TypeScript (strict, Astro default)       | |
| Deploy         | GitHub Actions → `actions/deploy-pages`  | See `.github/workflows/deploy.yml`. |
| Node           | **>= 22.23.4** (pinned in `.nvmrc`)      | Astro 7 requires it. |

## Commands

```sh
npm install        # install deps
npm run dev        # dev server at http://localhost:4321/Celebration-Website/
npm run build      # static build to ./dist
npm run preview    # serve ./dist locally (use this to check the base path)
```

## GitHub Pages rules (important)

- The site is served under a **base path** (`/Celebration-Website/`). Set it in `astro.config.mjs`;
  CI overrides it with `SITE_URL` / `BASE_PATH`, using the repository name.
- **Never hard-code root-relative links** like `href="/7gft6t9t/"`. Always prefix them with
  `import.meta.env.BASE_URL`, or use the `url()` helper in `src/lib/url.ts` once it exists.
  The same applies to assets in `public/`.
- `trailingSlash: 'always'`: every link must end in `/` (for example `/7gft6t9t/`).
- No server code, API routes or SSR. Everything must work as plain static files.
- One-time repo setup: **Settings → Pages → Source: GitHub Actions**. Pushing to `main` deploys.

## Privacy model

- Every mode lives at a **random 8-char slug at the site root** (`/7gft6t9t/`), so paths are clean but
  not guessable. No public page lists them. The deployed home page is a neutral landing page.
- Names stay readable in the query string (`?to=Priya+Sharma`); `URLSearchParams` encodes spaces as `+`.
- All celebration pages and the admin page are `noindex, nofollow`. OG tags are generic
  ("A little surprise for you ✨") so link previews never spoil the surprise.
- **Never import `src/data/modes.ts` from a client `<script>`**: that would ship every slug to every
  recipient. Pages embed only their own mode's data (`#mode-data` JSON). After a build, grep `dist/`
  for each slug: it may appear only in its own folder and in the admin page.
- The slugs are visible in this public repo; that is accepted. Hidden, not secure.

## Routes (modes)

Source of truth: `src/data/modes.ts`.

| Slug | Mode | Scene |
|------|------|-------|
| `/7gft6t9t/` | Lucky charm: "Thank you for being my lucky charm" | `SimpleScene` (sparkles, clover bursts) |
| `/28kfkfnv/` | Lucky charm → I love you | `ProposeScene`: "There's one more thing 💌" appears ~9 s after load (never before the message finishes + 2.5 s); tap → hearts, "I love you", "Will you be mine?" [Yes 💍] [Yes 😄] |
| `/cwjyghvr/` | Be my Valentine? | `ValentineScene`: No button dodges + shrinks, Yes grows; Yes → heart explosion + typed note |
| `/yutb6zyn/` | Happy Birthday | `BirthdayScene`: SVG cake, tap candles / "Blow all", then confetti + message |
| `/6bne2mr4/` | I'm sorry | `SorryScene`: "Forgive me?" No gets sadder and finally turns into Yes |
| `/8ebnmtfv/` | I miss you | `SimpleScene`: night sky, moon, shooting stars (tap launches one) |
| `/uswvxga9/` | Happy Anniversary | `SimpleScene`: hearts + live "together for" counter (`since` param) |
| `/3wqutvm8/` | Thanks, friend | `SimpleScene`: rising balloons |
| `/4m9vwg7t/` | Good luck | `SimpleScene`: gold sparkles |
| `/hq7x3mzd/` | Merry Christmas | `WinterScene`: snowy village, Santa sleigh drops 3 gifts to tap open, tree that lights up, pokeable snowman |
| `/nk4t8wqs/` | Dancing Santa | `SantaScene`: self-hosted Lottie (`lottie-web` light), tap to dance faster |
| `/3t3d8dhv/` | Christmas stockings | `StockingsScene`: fireside, one named stocking per person (1-6, `MAX_PEOPLE`), tap one to read that person's note; tappable dancing Santa (same Lottie) and cat |
| `/admin-kw5bzmu2/` | Link studio (admin) | `src/pages/admin-kw5bzmu2/index.astro` |

To add a mode: add an entry to `modes.ts` with a new random slug (alphabet `abcdefghjkmnpqrstuvwxyz23456789`,
8 chars). Use `SimpleScene` unless it needs bespoke interaction; then add `components/scenes/<Name>Scene.astro`
and route it in `src/pages/[slug].astro`.

## Local review (dev only)

- `npm run dev` → the home page becomes a **review menu** listing every mode ("With names" / "Blank") plus
  the admin link.
- Every mode page shows a **DEV pill (top-left)**: prev/next, all modes, sample-names toggle, replay, admin.
- **Phone testing:** `server.host: true` makes `npm run dev` listen on the Wi-Fi network.
  `integrations/phone-qr.mjs` prints a scannable QR code in the terminal on `npm run dev`. The dev home shows
  a QR code for `http://<LAN-IP>:4321/Celebration-Website/` (`src/lib/lan.ts` + `devPhone.ts`), the DEV pill
  has "📱 Open this page on my phone", and in dev the admin builds links on the LAN address.
- All of this is gated by `import.meta.env.DEV`, so it never reaches the production build. Astro's own dev
  toolbar is disabled in `astro.config.mjs` because it covered the pill.

## Responsive rules

- Check every change at 320×568, 375×812, 414×896, 812×375 (landscape phone), 768×1024, 1024×768,
  1366×768 and 1920×1080: no horizontal scroll, the card fits the viewport without scrolling.
- Card sizing lives in `global.css` ("Responsive sizing"): `.g-title`, `.g-msg`, `.g-sign`, `.cp`,
  `.cp-emoji(-lg)`, `.cake`, `.count-num` use `clamp()` with **both** `vw` and `vh`, so short screens
  shrink too. Use these classes instead of fixed `text-7xl`/`size-32` in scenes.
- Landscape phones (`orientation: landscape` and `max-height: 540px`) switch the card to two columns
  (art left, words right). `.stage-main` uses `justify-content: safe center` so tall content never clips.
- Headless screenshots of the glass card sometimes show a duplicated band; re-shoot before "fixing" it.

## Personalization (URL params)

| Param   | Example             | Effect |
|---------|---------------------|--------|
| `to`    | `?to=Priya+Sharma`  | "…lucky charm, **Priya Sharma**" (wrapped in `[data-to-wrap]`, hidden without a name) |
| `from`  | `&from=Rakesh`      | Signature: "<signoff>, Rakesh" (hidden without a name) |
| `msg`   | `&msg=...`          | Replaces the default message |
| `n1`-`n6` | `&n1=Asha&n2=Kabir` | Stockings page: one stocking per name (24 chars each); no names = three blank ones |
| `w1`-`w6` | `&w1=...` | Stockings page: each person's note (200 chars). Defaults: `notes` in `modes.ts` |
| `title` | `&title=...` | Stockings page: replaces the headline (60 chars) |
| `since` | `&since=2022-02-14` | Anniversary start date (YYYY-MM-DD) for the live counter |

Rules:
- Insert values with `textContent` **only**, never `innerHTML`. Values are trimmed, whitespace-collapsed,
  control chars stripped; `to`/`from` capped at 40 chars, `msg` at 280.
- With no params the page still works ("Thank you for being my lucky charm").
- English only.

## Admin link studio (`/admin-kw5bzmu2/`)

- Occasion tiles (grouped Christmas / Love / For anyone), headline + add/remove people rows (stockings page), "Message only" toggle, To, From (remembered in `localStorage`), "Together since"
  date (anniversary only), optional message with counter + default-message picker.
- Live phone-frame iframe preview of the real page.
- Output link built from `location.origin + BASE_URL + slug`, params via `URLSearchParams`. Buttons: Copy,
  Open, Share (`navigator.share`), WhatsApp (`wa.me`), QR code (`qrcode`, dynamically imported).
- Last 20 links in `localStorage` (this browser), with Clear. All storage access is try/catch guarded.
- No passcode (user's choice). Static hosting cannot protect it; it only builds links.

## Architecture

```
src/
├── data/modes.ts                  # registry: one entry per mode (slug, headline, messages, effects, theme)
├── layouts/
│   ├── BaseLayout.astro           # <head>, fonts (Fraunces, Inter, Caveat), noindex, global.css
│   └── CelebrationLayout.astro    # stage: gradient + aurora, particle canvas, tap bursts, #mode-data, DevNav (dev)
├── components/
│   ├── Greeting.astro             # glass card: headline({to}) + typed message + signature; slots top/default/actions
│   ├── DevNav.astro               # dev-only review pill
│   └── scenes/                    # SimpleScene, ProposeScene, ValentineScene, BirthdayScene, SorryScene, WinterScene, SantaScene, StockingsScene
├── lib/
│   ├── stage.ts                   # shared client state: params, particle field, tap bursts, startGreeting/typeInto
│   ├── particles.ts               # canvas particles: sparkles, hearts, stars (+shooting), balloons, snow
│   ├── bursts.ts                  # canvas-confetti helpers: burstAt(), celebrate()
│   ├── personalize.ts             # read + sanitize params, fill [data-slot]
│   └── url.ts                     # url(path): BASE_URL prefix + trailing slash
├── pages/
│   ├── index.astro                # dev: review menu; prod: neutral landing
│   ├── [slug].astro               # every mode, getStaticPaths() from modes.ts
│   ├── admin-kw5bzmu2/index.astro # link studio
│   └── 404.astro
└── styles/global.css              # Tailwind + @theme, glass, aurora, reveal choreography, buttons
```

Choreography: background → centerpiece (100 ms) → headline (350 ms) → message types out (~1.15 s) →
`[data-after]` elements (signature, extras) reveal with a 260 ms stagger → `greeting:done` event →
"Tap anywhere ✨" hint (shown only if the visitor hasn't tapped yet; hides on the first tap). A tap while the
message is typing finishes it instantly; screen readers get the full text from an `sr-only` copy.
Scenes that wait for interaction call `startGreeting()` themselves.
Don't animate filtered elements (`filter: blur()` on the moving blobs was removed for phone performance); grow
buttons with `style.scale`, not `transform`, so `.btn:active` press feedback keeps working.

## Design guidelines

- **Full-bleed and immersive**: each celebration fills the viewport (`min-h-dvh`) with a rich
  gradient or mesh background, the effect layer behind, and a glassmorphism card
  (`backdrop-blur`, `bg-white/10`, `ring-1 ring-white/20`) holding the text.
- **Typography**: Fraunces for big headlines (`text-5xl` to `text-8xl`), Inter for body text. Use gradient-clipped text for accents.
- **Motion choreography**: the background loads first, then the headline fades and rises in, then
  the message types out, then the signature appears, then the share bar appears. Keep the stagger at about 150–300 ms.
- **Interactivity**: tapping or clicking anywhere triggers a burst (confetti, hearts or fireworks) for a small moment of joy.
- **Mobile-first**: most links will be opened from WhatsApp or Instagram on a phone. Test at 375 px width.
- **Performance**: only canvas-confetti (~5 KB) is shipped by default. Use `client:visible` or an inline `<script>`, and no React unless needed. Cap particle counts on low-end devices.
- **Accessibility**: `prefers-reduced-motion` turns off continuous animations and leaves a static
  decorative background. Keep text contrast at AA or better. Decorative layers get `aria-hidden="true"`.
- **Audio**: none for now. If added later: never autoplay, show an optional 🔈 toggle.
- **Visual mood**: dreamy dark + glow on every page. Each mode's `theme` stays in ONE colour family
  (`bg` = edge / spotlight / corner); never blend unrelated hues (the old screen-blended blobs turned
  muddy brown/olive). Every card gets `card-glow` (rotating conic border + halo) and floating `decor`
  emoji (side ones hidden under 640px so they never cover text). Load → `sideCannons()`, signature →
  `shower()`; star/emoji confetti is sent at half density because it reads heavier.
- Use `backdrop-filter` **without** the `-webkit-` duplicate: the minifier otherwise drops the standard
  property and Chrome shows no blur.

## Conventions

- Components are `.astro` files. Client logic goes in `<script>` tags inside components (Astro bundles them).
- Use Tailwind utilities in markup. Put custom keyframes in the component `<style>` or in `global.css`.
- To add a new mode: add an entry to `src/data/modes.ts` (see Routes).
- Before saying work is done, run `npm run build` and check it with `npm run preview` so the base path is verified.

## Roadmap

1. **Phase 0: setup (done)**: Astro + Tailwind v4 scaffold, base layout, Pages deploy workflow.
2. **Phase 1: core + modes + admin + dev review menu (done)**.
3. **Phase 2: polish**: per-mode OG images in `public/og/` (generic, no spoilers), favicon, Lighthouse > 95,
   optional Lottie hero assets (follow the `animation-curator` skill: source, render, look before shipping).
4. **Phase 3: more modes**: festivals (Diwali, Christmas, New Year, Holi, Eid), Valentine week days, etc.

## Git workflow

- Day-to-day work happens on the **`dev` branch**: commit there and test locally (desktop + phone).
- `main` deploys to GitHub Pages on every push. Merge `dev` → `main` only when the user says it is ready.
- Before committing, run `npm run build` and make sure it passes.
- Remote: https://github.com/RakeshChoudhary29/Celebration-Website

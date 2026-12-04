# Celebration Website

A static website of shareable, animated celebration pages. You open a URL, such as
`/celebrate/christmas/?to=Priya&from=Rakesh`, and get a full-screen animated greeting.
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
- **Never hard-code root-relative links** like `href="/valentine/"`. Always prefix them with
  `import.meta.env.BASE_URL`, or use the `url()` helper in `src/lib/url.ts` once it exists.
  The same applies to assets in `public/`.
- `trailingSlash: 'always'`: every link must end in `/` (for example `/celebrate/christmas/`).
- No server code, API routes or SSR. Everything must work as plain static files.
- One-time repo setup: **Settings → Pages → Source: GitHub Actions**. Pushing to `main` deploys.

## Routes

```
/                                   Home hub: cards linking to every celebration
/admin/                             Admin link generator (unlisted): pick an occasion, enter To/From/message, copy or share the link

/celebrate/                         Festival index
/celebrate/christmas/               Merry Christmas: falling snow, twinkling lights, gift-box reveal
/celebrate/new-year/                Happy New Year: countdown + fireworks (canvas-confetti)
/celebrate/diwali/                  Happy Diwali: diyas glow, sparkles, rangoli spin
/celebrate/birthday/                Happy Birthday: cake + candles you can blow out (click), confetti
/celebrate/holi/                    Happy Holi: colour splashes on tap

/valentine/                         Valentine hub: the Valentine week timeline (Feb 7–14)
/valentine/rose-day/                Feb 7: petals drifting down
/valentine/propose-day/             Feb 8: ring box opens
/valentine/chocolate-day/           Feb 9
/valentine/teddy-day/               Feb 10
/valentine/promise-day/             Feb 11
/valentine/hug-day/                 Feb 12
/valentine/kiss-day/                Feb 13
/valentine/valentines-day/          Feb 14: floating hearts, typewriter love note, heart burst
/valentine/be-my-valentine/         Interactive "Will you be my Valentine?" (the "No" button runs away; "Yes" fires a heart explosion)
```

Start with the MVP routes: `/`, `/admin/`, `/celebrate/christmas/`, `/celebrate/new-year/`,
`/valentine/`, `/valentine/valentines-day/`, `/valentine/be-my-valentine/`. Add the rest later, because each one is data plus at most one new effect.

## Personalization (URL params)

Every celebration page reads optional query params on the client:

| Param  | Example         | Effect |
|--------|-----------------|--------|
| `to`   | `?to=Priya`     | "Merry Christmas, **Priya**!" |
| `from` | `&from=Rakesh`  | Signature line: "With love, Rakesh" |
| `msg`  | `&msg=...`      | Replaces the default message (URL-encoded) |

Rules:
- Insert values with `textContent` **only**, never `innerHTML` (XSS safety). Trim them and cap
  `to`/`from` at 40 chars and `msg` at 280 chars.
- With no params, show a generic greeting such as "Merry Christmas!" so the page still works.
- Open Graph tags are static, because a static host cannot personalize link previews. Use a nice
  per-occasion `og:image` in `public/og/`.
- The `/admin/` page builds these links. See the next section.

## Admin link generator (`/admin/`)

A simple page for making personalized links to send to people.

- **Form:** occasion dropdown (grouped Celebrate / Valentine, filled from `celebrations.ts`), `To`,
  `From`, an optional custom message with a character counter, and a "Use a default message" picker.
- **Live preview:** a small iframe or mini card showing the greeting exactly as the recipient will see it.
- **Output:** the full absolute URL, built from `Astro.site` + `BASE_URL` + route, with params added via
  `URLSearchParams`. Buttons: **Copy link**, **Open**, **Share** (`navigator.share()`), **WhatsApp**
  (`https://wa.me/?text=...`), and an optional **QR code** (`qrcode` npm package, rendered on the client).
- **Recent links:** the last ~20 generated links are kept in `localStorage` (this browser only),
  with a clear button. All `localStorage` access is wrapped in try/catch.
- **Not linked** from any public page. It has `<meta name="robots" content="noindex, nofollow">` and is excluded from any sitemap.
- **Security note:** GitHub Pages is static, so `/admin/` **cannot be truly protected**. Anyone who
  knows the URL can open it, which is harmless because it only builds links. A client-side passcode
  (`PUBLIC_ADMIN_PASSCODE`, checked in JS) may be added as a light deterrent, but it must never be
  treated as real auth or used to guard anything sensitive. If real protection is ever needed, put
  the site behind Cloudflare Access or move the admin page to a separate host.

## Architecture (data-driven)

New celebrations should be **data, not new pages**.

```
src/
├── data/
│   └── celebrations.ts          # registry: one entry per occasion (see shape below)
├── layouts/
│   ├── BaseLayout.astro         # <head>, fonts, global.css
│   └── CelebrationLayout.astro  # full-screen stage: background, effect, greeting, share bar
├── components/
│   ├── Greeting.astro           # headline + message + signature, personalized on the client
│   ├── ShareBar.astro           # copy link / native share / WhatsApp
│   ├── CelebrationCard.astro    # card used on hub pages
│   └── effects/                 # one component per animation, used by key
│       ├── Snowfall.astro
│       ├── Fireworks.astro
│       ├── FloatingHearts.astro
│       ├── PetalFall.astro
│       ├── Sparkles.astro
│       └── ConfettiBurst.astro
├── lib/
│   ├── personalize.ts           # read + sanitize ?to/&from/&msg, fill [data-slot] elements
│   └── url.ts                   # url(path) → prefixes BASE_URL, ensures trailing slash
├── pages/
│   ├── index.astro
│   ├── admin.astro               # link generator (unlisted, noindex)
│   ├── celebrate/
│   │   ├── index.astro
│   │   └── [slug].astro         # getStaticPaths() from celebrations where group === 'celebrate'
│   └── valentine/
│       ├── index.astro
│       ├── [slug].astro         # getStaticPaths() from celebrations where group === 'valentine'
│       └── be-my-valentine.astro # bespoke interactive page
└── styles/global.css            # Tailwind import + @theme tokens + reduced-motion rule
public/
├── og/                          # social preview images per occasion
└── audio/                       # optional background music (muted by default, tap to play)
```

Shape of the celebration registry:

```ts
export interface Celebration {
  slug: string;                 // 'christmas'
  group: 'celebrate' | 'valentine';
  title: string;                // 'Merry Christmas'
  emoji: string;                // '🎄'
  date?: string;                // 'Dec 25' (used for display and ordering)
  headline: string;             // 'Merry Christmas{to}!', where {to} becomes ", Priya" or ""
  messages: string[];           // default messages; one is picked at random or cycled
  effect: 'snow' | 'fireworks' | 'hearts' | 'petals' | 'sparkles' | 'confetti';
  theme: { from: string; via?: string; to: string; accent: string }; // gradient + accent colours
  ogImage?: string;
}
```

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
- **Audio**: never autoplay. Show an optional 🔈 toggle.

## Conventions

- Components are `.astro` files. Client logic goes in `<script>` tags inside components (Astro bundles them).
- Use Tailwind utilities in markup. Put custom keyframes in the component `<style>` or in `global.css`.
- To add a new occasion: add an entry to `src/data/celebrations.ts`. Create a new effect component only if the existing ones do not fit.
- Before saying work is done, run `npm run build` and check it with `npm run preview` so the base path is verified.

## Roadmap

1. **Phase 0: setup (done)**: Astro + Tailwind v4 scaffold, base layout, Pages deploy workflow.
2. **Phase 1: core**: `url.ts`, `personalize.ts`, `celebrations.ts`, `CelebrationLayout`, `Greeting`, `ShareBar`.
3. **Phase 2: MVP celebrations**: Christmas (snow), New Year (fireworks), Valentine's Day (hearts), Be My Valentine (interactive).
4. **Phase 3: hubs + creator**: home hub, `/celebrate/`, `/valentine/` week timeline, `/admin/` link generator.
5. **Phase 4: polish**: OG images, a 404 page (`src/pages/404.astro`, which GitHub Pages serves automatically), favicon, optional music, Lighthouse score above 95.
6. **Phase 5: more occasions**: Diwali, Birthday, Holi, Valentine week days, Eid, Thanksgiving, and so on.

## Git workflow

- Work directly on `main`. Commit and push to `origin main` without asking. Every push deploys to GitHub Pages.
- Before pushing, run `npm run build` and make sure it passes.
- Remote: https://github.com/RakeshChoudhary29/Celebration-Website

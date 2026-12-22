# Celebration Website 🎉

Private, animated celebration pages: lucky charm, a secret "I love you" proposal, "Be my Valentine?",
birthday, sorry, miss you, anniversary, friendship and good luck. Each page lives at a hard-to-guess
link, reads the recipient's name from the URL and plays a full-screen animation.

Built with **Astro 7 + Tailwind CSS v4**, deployed to **GitHub Pages**. No server, no database.

---

## 🔗 Links

**Live site:** https://rakeshchoudhary29.github.io/Celebration-Website/ (the home page lists nothing on purpose)

| Page | Live link | Local link (`npm run dev`) |
|---|---|---|
| ⚙ **Admin link studio** | [/admin-kw5bzmu2/](https://rakeshchoudhary29.github.io/Celebration-Website/admin-kw5bzmu2/) | http://localhost:4321/Celebration-Website/admin-kw5bzmu2/ |
| 🍀 Lucky charm | [/7gft6t9t/](https://rakeshchoudhary29.github.io/Celebration-Website/7gft6t9t/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/7gft6t9t/?to=Priya+Sharma&from=Rakesh |
| 💌 Lucky charm → I love you | [/28kfkfnv/](https://rakeshchoudhary29.github.io/Celebration-Website/28kfkfnv/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/28kfkfnv/?to=Priya+Sharma&from=Rakesh |
| 💘 Be my Valentine? | [/cwjyghvr/](https://rakeshchoudhary29.github.io/Celebration-Website/cwjyghvr/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/cwjyghvr/?to=Priya+Sharma&from=Rakesh |
| 🎂 Happy Birthday | [/yutb6zyn/](https://rakeshchoudhary29.github.io/Celebration-Website/yutb6zyn/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/yutb6zyn/?to=Priya+Sharma&from=Rakesh |
| 🥺 I'm sorry | [/6bne2mr4/](https://rakeshchoudhary29.github.io/Celebration-Website/6bne2mr4/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/6bne2mr4/?to=Priya+Sharma&from=Rakesh |
| 🌙 I miss you | [/8ebnmtfv/](https://rakeshchoudhary29.github.io/Celebration-Website/8ebnmtfv/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/8ebnmtfv/?to=Priya+Sharma&from=Rakesh |
| 💞 Happy Anniversary | [/uswvxga9/](https://rakeshchoudhary29.github.io/Celebration-Website/uswvxga9/?to=Priya+Sharma&from=Rakesh&since=2022-02-14) | http://localhost:4321/Celebration-Website/uswvxga9/?to=Priya+Sharma&from=Rakesh&since=2022-02-14 |
| 🫶 Thanks, friend | [/3wqutvm8/](https://rakeshchoudhary29.github.io/Celebration-Website/3wqutvm8/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/3wqutvm8/?to=Priya+Sharma&from=Rakesh |
| ⭐ Good luck | [/4m9vwg7t/](https://rakeshchoudhary29.github.io/Celebration-Website/4m9vwg7t/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/4m9vwg7t/?to=Priya+Sharma&from=Rakesh |
| 🎅 Dancing Santa | [/nk4t8wqs/](https://rakeshchoudhary29.github.io/Celebration-Website/nk4t8wqs/) | http://localhost:4321/Celebration-Website/nk4t8wqs/ |
| 🎄 Merry Christmas | [/hq7x3mzd/](https://rakeshchoudhary29.github.io/Celebration-Website/hq7x3mzd/?to=Priya+Sharma&from=Rakesh) | http://localhost:4321/Celebration-Website/hq7x3mzd/?to=Priya+Sharma&from=Rakesh |

Live links work only after `dev` is merged into `main` and deployed.

### URL parameters

| Param | Example | What it does |
|---|---|---|
| `to` | `?to=Priya+Sharma` | Recipient's name (spaces are fine, they become `+`). Max 40 chars. |
| `from` | `&from=Rakesh` | Your name in the signature. Max 40 chars. |
| `msg` | `&msg=Your+own+words` | Replaces the default message. Max 280 chars. |
| `since` | `&since=2022-02-14` | Anniversary page only: start date for the "together for" counter. |

All are optional. Without them every page still shows a generic greeting. The easiest way to make a
link is the **admin link studio**: pick a page, type the names, then Copy / WhatsApp / Share / QR code.

---

## 🚀 Run it locally

Needs **Node 22.23.4 or newer** (see `.nvmrc`).

```sh
npm install
npm run dev
```

Then open **http://localhost:4321/Celebration-Website/**

> **Node too old?** Check with `node -v`. If it is below 22.23.4, either upgrade Node or run Astro through a
> newer Node without installing it:
> `npx -y node@22.23 node_modules/astro/bin/astro.mjs dev`

### 👀 Review every page (local only)

In `npm run dev` the home page turns into a **review menu**:

- Every page as a card, with **With names** (Priya Sharma / Rakesh) or **Blank** buttons.
- A button to the admin link studio.
- On every celebration page, a **DEV pill (top-left)**: ← Prev / Next →, jump to any page, sample-names
  toggle, ↻ Replay, ⚙ Admin.

None of this is in the deployed site: it is rendered only when `import.meta.env.DEV` is true.

### 📱 Review on your phone

1. Phone and computer on the **same Wi-Fi**.
2. Run `npm run dev`: a **QR code is printed right in the terminal**. Scan it with the phone camera.
3. The dev home page (http://localhost:4321/Celebration-Website/) shows the same QR code in a "Review on your phone" card.
4. On any page: DEV pill → **📱 Open this page on my phone** shows a QR code for exactly that page
   (names included).
5. In dev, the admin builds links on your Wi-Fi address too, so its QR code, Open and WhatsApp buttons work
   from the phone.

Not opening on the phone? Windows Firewall may be blocking Node: allow **Node.js** on **Private networks**
(Windows Security → Firewall → Allow an app), then restart `npm run dev`. If the computer has several
network adapters, the card lists other addresses to try.

### Other commands

```sh
npm run build     # static build into ./dist (run this before committing)
npm run preview   # serve ./dist like GitHub Pages would (no dev menu), also reachable from the phone
```

---

## 🗺️ Code map

```
src/
├── data/modes.ts                  ← START HERE: every page (slug, headline, messages, colours, effects)
├── pages/
│   ├── [slug].astro               ← one route for every page, picks the scene per mode
│   ├── index.astro                ← dev: review menu + phone QR · prod: neutral landing
│   ├── admin-kw5bzmu2/index.astro ← link studio (form, live preview, copy/share/QR, recent links)
│   └── 404.astro
├── layouts/
│   ├── BaseLayout.astro           ← <head>, fonts, noindex
│   └── CelebrationLayout.astro    ← background, particle canvas, tap-anywhere bursts, DEV pill
├── components/
│   ├── Greeting.astro             ← glass card: headline + typed message + signature
│   ├── DevNav.astro               ← DEV pill (local only)
│   └── scenes/
│       ├── SimpleScene.astro      ← lucky, good luck, friendship, miss you, anniversary (+counter)
│       ├── ProposeScene.astro     ← lucky charm → "one more thing" → I love you
│       ├── ValentineScene.astro   ← runaway "No" button
│       ├── BirthdayScene.astro    ← SVG cake + candles
│       └── SorryScene.astro       ← "Forgive me?"
├── lib/
│   ├── stage.ts                   ← page brain: params, particles, bursts, typing choreography
│   ├── particles.ts               ← canvas sparkles / hearts / stars / balloons / snow
│   ├── bursts.ts                  ← confetti & heart explosions (canvas-confetti)
│   ├── personalize.ts             ← reads + cleans ?to / from / msg / since
│   ├── url.ts                     ← adds the /Celebration-Website/ base path
│   ├── lan.ts, devPhone.ts        ← dev only: Wi-Fi address for the phone QR codes (in the browser)
└── styles/global.css              ← theme, glass card, animations, responsive sizing
integrations/phone-qr.mjs          ← prints the phone QR code in the terminal on `npm run dev`
```

### How a page works

1. `[slug].astro` finds the mode in `modes.ts` and renders its scene inside `CelebrationLayout`.
2. The layout embeds **only that mode's** messages/effects as JSON (other links never leak into a page).
3. On load, `stage.ts` reads the URL params, fills the name slots (plain text only, never HTML), starts the
   particle canvas and listens for taps.
4. The headline rises in, the message types out, then the signature and buttons appear.
   Bespoke scenes (proposal, Valentine, birthday, sorry) add their own interactions on top.

### Look & feel

Each page has one colour family (`theme` in `modes.ts`): a bright spotlight behind the card fading to
dark edges, a slowly rotating glowing border, a breathing halo, themed emoji floating around the card
(`decor`), welcome confetti from both bottom corners, and a soft confetti shower when the signature appears
(colours from `theme.confetti`).

### Add a new page

1. Add an entry to `src/data/modes.ts` with a new random 8-character slug.
2. If it is a plain greeting it works straight away (`SimpleScene`). For something interactive, add
   `src/components/scenes/<Name>Scene.astro` and route it in `src/pages/[slug].astro`.
3. Check it in the dev menu at phone, tablet and laptop sizes and on a real phone, then add it to the links table above.

---

## 📐 Responsive

Every page is checked at 320, 375 and 414 px phones, landscape phones, 768/1024 px tablets and 1366/1920 px
laptops. Sizes use `clamp()` on both width and height, so the card fits without scrolling. Landscape
phones switch to a two-column card. Details: "Responsive rules" in [CLAUDE.md](CLAUDE.md).

## 🌿 Branches & deploy

- **`dev`**: everyday work and local testing.
- **`main`**: every push deploys to GitHub Pages via `.github/workflows/deploy.yml`. Merge `dev` → `main` when happy.
- One-time repo setting: **Settings → Pages → Source: GitHub Actions**.

## 🔒 Privacy note

Links are random and unlisted, pages are `noindex`, and link previews just say "A little surprise for you ✨".
This is **hidden, not secure**: the repo is public and the admin page has no password. It only builds links, so that is fine.

More detail for contributors and AI assistants: [CLAUDE.md](CLAUDE.md).

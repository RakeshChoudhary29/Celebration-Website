// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site: https://<user>.github.io/<repo>/
// Override in CI via SITE_URL / BASE_PATH env vars if the repo name changes.
const SITE_URL = process.env.SITE_URL ?? 'https://rakeshchoudhary29.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/Celebration-Website';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  // Our own DEV review menu (src/components/DevNav.astro) replaces Astro's toolbar.
  devToolbar: { enabled: false },
  // Listen on the local network in `npm run dev` so a phone on the same Wi-Fi can open it
  // (scan the QR code on the dev home page). Has no effect on the static build.
  server: { host: true },
  vite: {
    plugins: [tailwindcss()],
  },
});

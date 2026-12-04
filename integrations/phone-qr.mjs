// @ts-check
/**
 * Dev-only Astro integration: when `npm run dev` (or `npm run preview`) starts, print a QR code in the
 * terminal for the site on this computer's Wi-Fi address, so a phone on the same network can scan it.
 */
import { networkInterfaces } from 'node:os';
import QRCode from 'qrcode';

const VIRTUAL = /vethernet|virtualbox|vmware|hyper-v|wsl|docker|loopback|bluetooth|tailscale|zerotier|vpn|utun|npcap/i;

function bestLanIp() {
  /** @type {{ ip: string, score: number }[]} */
  const found = [];
  for (const [name, addrs] of Object.entries(networkInterfaces())) {
    for (const a of addrs ?? []) {
      if (a.family !== 'IPv4' || a.internal) continue;
      let score = /^192\.168\./.test(a.address) ? 3 : /^10\./.test(a.address) ? 2 : /^172\.(1[6-9]|2\d|3[01])\./.test(a.address) ? 1 : 0;
      if (/wi-?fi|wlan|wireless|en0/i.test(name)) score += 2;
      if (VIRTUAL.test(name)) score -= 10;
      found.push({ ip: a.address, score });
    }
  }
  return found.sort((x, y) => y.score - x.score)[0]?.ip;
}

/** @returns {import('astro').AstroIntegration} */
export default function phoneQr() {
  let base = '/';
  return {
    name: 'phone-qr',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.replace(/\/?$/, '/');
      },
      'astro:server:start': async ({ address }) => {
        const ip = bestLanIp();
        if (!ip) return;
        const url = `http://${ip}:${address.port}${base}`;
        const qr = await QRCode.toString(url, { type: 'terminal', small: true });
        // Print after Astro's own startup banner.
        setTimeout(() => {
          console.log(`\n  📱 Scan to open on your phone (same Wi-Fi):\n`);
          console.log(qr.trimEnd().replace(/^/gm, '  '));
          console.log(`  ${url}\n`);
        }, 400);
      },
    },
  };
}

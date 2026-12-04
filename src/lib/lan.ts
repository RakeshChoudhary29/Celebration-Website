/**
 * DEV ONLY (server side): find this computer's Wi-Fi / Ethernet IPv4 address so a phone on
 * the same network can open the dev server. Never import from client code.
 */
import { networkInterfaces } from 'node:os';

const VIRTUAL = /vethernet|virtualbox|vmware|hyper-v|wsl|docker|loopback|bluetooth|tailscale|zerotier|vpn|utun|npcap/i;

/** Best-first list of LAN IPv4 addresses. */
export function lanAddresses(): string[] {
  const found: { ip: string; score: number }[] = [];
  for (const [name, addrs] of Object.entries(networkInterfaces())) {
    for (const a of addrs ?? []) {
      if (a.family !== 'IPv4' || a.internal) continue;
      let score = 0;
      if (/^192\.168\./.test(a.address)) score += 3;
      else if (/^10\./.test(a.address)) score += 2;
      else if (/^172\.(1[6-9]|2\d|3[01])\./.test(a.address)) score += 1;
      if (/wi-?fi|wlan|wireless|en0/i.test(name)) score += 2;
      if (VIRTUAL.test(name)) score -= 10;
      found.push({ ip: a.address, score });
    }
  }
  return found.sort((x, y) => y.score - x.score).map((f) => f.ip);
}

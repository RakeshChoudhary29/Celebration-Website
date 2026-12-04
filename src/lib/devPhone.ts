/**
 * DEV ONLY (server side): the address a phone on the same Wi-Fi should open,
 * e.g. http://192.168.1.23:4321. Returns null when no LAN address is found.
 */
import { lanAddresses } from './lan';

export function lanOrigin(requestUrl: URL): { origin: string; others: string[] } | null {
  const ips = lanAddresses();
  if (!ips.length) return null;
  const port = requestUrl.port || '4321';
  return { origin: `http://${ips[0]}:${port}`, others: ips.slice(1).map((ip) => `http://${ip}:${port}`) };
}

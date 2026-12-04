/** Prefix a site path with the base path and make sure it ends in `/`. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  let p = path.replace(/^\/+/, '');
  const [pathname, rest = ''] = p.split(/(?=[?#])/, 2) as [string, string?];
  p = pathname && !pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname) ? `${pathname}/` : pathname;
  return `${base}${p}${rest}`;
}

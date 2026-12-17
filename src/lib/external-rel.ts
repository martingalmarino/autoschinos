const SITE_HOST = 'autoschinos.ar';

/** Href absoluto http(s) cuyo dominio no es autoschinos.ar (con o sin www). */
export function isExternalHref(href: string): boolean {
  const value = href.trim();
  if (!value || value.startsWith('#') || value.startsWith('?')) return false;
  if (value.startsWith('/') && !value.startsWith('//')) return false;
  if (/^(mailto:|tel:)/i.test(value)) return false;

  let url: URL;
  try {
    url = new URL(value, 'https://autoschinos.ar');
  } catch {
    return false;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  const host = url.hostname.replace(/^www\./, '');
  return host !== SITE_HOST;
}

/**
 * Conserva los tokens de rel y suma nofollow en hrefs externos.
 * Un href interno se devuelve igual, sin nofollow.
 */
export function externalRel(href: string, rel?: string): string | undefined {
  if (!isExternalHref(href)) return rel || undefined;
  const tokens = (rel ?? '').split(/\s+/).filter(Boolean);
  if (!tokens.includes('nofollow')) tokens.push('nofollow');
  return tokens.join(' ');
}

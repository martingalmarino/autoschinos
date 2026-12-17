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
 * Única excepción, el enlace del footer a Motoguía.
 * El match es el href completo: otro path del mismo dominio sigue con nofollow.
 */
export const NOFOLLOW_EXCEPTIONS = ['https://www.motoguia.com.ar/motos-chinas/'] as const;

function keepsFollow(href: string, follow: boolean | undefined): boolean {
  return follow === true && (NOFOLLOW_EXCEPTIONS as readonly string[]).includes(href);
}

/**
 * Conserva los tokens de rel y suma nofollow en hrefs externos.
 * Un href interno se devuelve igual. `follow` solo evita nofollow
 * cuando el href está en NOFOLLOW_EXCEPTIONS.
 */
export function externalRel(href: string, rel?: string, follow?: boolean): string | undefined {
  if (!isExternalHref(href)) return rel || undefined;
  if (keepsFollow(href, follow)) {
    const tokens = (rel ?? '').split(/\s+/).filter((token) => token && token !== 'nofollow');
    return tokens.join(' ') || undefined;
  }
  const tokens = (rel ?? '').split(/\s+/).filter(Boolean);
  if (!tokens.includes('nofollow')) tokens.push('nofollow');
  return tokens.join(' ');
}

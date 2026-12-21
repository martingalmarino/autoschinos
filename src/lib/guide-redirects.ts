/**
 * Guías retiradas en noviembre 2026.
 * Destino string = 301 al equivalente actual. null = 410, no hay equivalente.
 * El índice /guias sigue yendo a /blog por el redirect permanente de next.config.
 */
export const GUIDE_REDIRECTS: Record<string, string | null> = {
  'mejores-suv-chinos-argentina': '/suv-chinos-argentina',
  'mejores-suv-suv-chinos-argentina': '/suv-chinos-argentina',
  'autos-chinos-electricos-hibridos': '/calculadora-ahorro',
  'marcas-chinas-en-argentina': '/marcas',
  'precios-y-mantenimiento-autos-chinos':
    '/blog/precios-autos-chinos-argentina-noviembre-2026',
  'autos-chinos-mas-baratos-argentina': '/autos-chinos-mas-baratos-argentina',
  'autos-chinos-electricos-argentina': '/autos-chinos-electricos-argentina',
  'suv-chinos-argentina': '/suv-chinos-argentina',
  'pick-ups-chinas-argentina': '/pick-ups-chinas-argentina',
  'autos-chinos-hibridos-argentina': '/autos-chinos-hibridos-argentina',
  'autos-chinos-chicos-argentina': '/autos-chinos-chicos-argentina',
  'como-elegir-auto-chino': null,
};

export type GuideHttpResult =
  | { status: 301; destination: string }
  | { status: 410 }
  | null;

function guideSlug(pathname: string): string | undefined {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (!normalized.startsWith('/guias/')) return undefined;
  let slug = normalized.slice('/guias/'.length);
  try {
    slug = decodeURIComponent(slug);
  } catch {
    return undefined;
  }
  if (!slug || slug.includes('/')) return undefined;
  return slug;
}

/** undefined: no es una guía de detalle. null: 410. string: destino del 301. */
export function guideDestination(pathname: string): string | null | undefined {
  const slug = guideSlug(pathname);
  if (slug === undefined) return undefined;
  if (Object.prototype.hasOwnProperty.call(GUIDE_REDIRECTS, slug)) {
    return GUIDE_REDIRECTS[slug];
  }
  return null;
}

export function guideHttpResult(pathname: string): GuideHttpResult {
  const destination = guideDestination(pathname);
  if (destination === undefined) return null;
  if (destination) return { status: 301, destination };
  return { status: 410 };
}

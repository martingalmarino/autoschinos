export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://www.autoschinos.ar';

export const SITE_NAME = 'autoschinos.ar';

/** Operador editorial nombrado en /acerca-de. */
export const EDITOR_NAME = 'Martín Galmarino';
export const EDITOR_PATH = '/acerca-de';

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contacto@autoschinos.ar';

/** WhatsApp en formato internacional sin + ni espacios. Vacío = sin CTA WhatsApp. */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, '') || '';

/** Imagen Open Graph cuando la página no tiene portada, foto o logo propio. */
export const DEFAULT_OG_IMAGE = '/images/hero-bg.jpg';

export function absoluteUrl(path: string = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
}

export function ogImage(path: string = DEFAULT_OG_IMAGE): { url: string; width?: number; height?: number }[] {
  const normalized = path.startsWith('/') ? path : DEFAULT_OG_IMAGE;
  const image: { url: string; width?: number; height?: number } = { url: absoluteUrl(normalized) };
  if (normalized === DEFAULT_OG_IMAGE) {
    image.width = 1200;
    image.height = 630;
  }
  return [image];
}

export function pageTitle(title: string): string {
  return `${title} | ${SITE_NAME}`;
}

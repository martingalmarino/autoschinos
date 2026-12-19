import contentLastmod from '@/data/content-lastmod.json';
import { getSheet } from '@/data/technical';
import { editorialDateTime, postModifiedDateTime, type BlogPost } from '@/lib/blog';
import { brandPath, modelPath, type CarModel } from '@/lib/catalog';
import { loadHomeEditorial } from '@/lib/home-destacados';
import { getModelsByBrand, indexableModels } from '@/lib/models';
import type { PriceQuote } from '@/lib/technical/types';

/**
 * Fechas de última modificación para el sitemap.
 *
 * Fichas: la fecha de la lista (`fechaLista`) o, si no es un día, la que
 * figura en la vigencia o en `validoHasta`. No hay un campo de actualización
 * aparte. No se usa `consulta`: es la fecha del relevamiento, no del precio.
 * Marcas: el máximo de sus fichas indexables.
 * Blog y categorías: la nota publicada más reciente (`updated`, o la publicación).
 * Páginas estáticas: el último cambio de esa página, guardado en
 * content-lastmod.json. El build de Vercel clona el repo en superficial y
 * `git log` pondría el commit del deploy en todas las URLs, así que esa
 * fecha no se calcula ahí: ya viene escrita en el JSON, generado con un clon completo.
 * Si una ficha no tiene ninguna fecha de precio usable, cae en ese mismo JSON.
 */

const routes = contentLastmod.routes as Record<string, string>;

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export interface ContentStamp {
  at: Date;
  /** De dónde sale el día, para las pruebas. */
  fuente: string;
}

export function calendarDay(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/** El día más tardío entre UTC y Argentina, para no marcar como futuro un mediodía de hoy. */
export function todayKey(now = new Date()): string {
  return [calendarDay(now, 'UTC'), calendarDay(now, 'America/Argentina/Cordoba')].sort().at(-1) ?? '';
}

function isoDay(year: number, month: number, day: number): string | null {
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return null;
  }
  const monthText = String(month).padStart(2, '0');
  const dayText = String(day).padStart(2, '0');
  return `${year}-${monthText}-${dayText}`;
}

/** Días completos que el texto escribe. Un mes sin día no cuenta: no se inventa el día. */
export function daysIn(text: string): string[] {
  const found = new Set<string>();
  for (const match of text.matchAll(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g)) {
    const day = isoDay(Number(match[3]), Number(match[2]), Number(match[1]));
    if (day) found.add(day);
  }
  for (const match of text.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g)) {
    const day = isoDay(Number(match[1]), Number(match[2]), Number(match[3]));
    if (day) found.add(day);
  }
  const months = MONTHS.join('|');
  for (const match of text.matchAll(new RegExp(`\\b(\\d{1,2}) de (${months}) de (\\d{4})\\b`, 'gi'))) {
    const month = MONTHS.indexOf(match[2].toLowerCase()) + 1;
    const day = isoDay(Number(match[3]), month, Number(match[1]));
    if (day) found.add(day);
  }
  return [...found];
}

function latestUsable(days: string[], now: Date): string | null {
  const today = todayKey(now);
  return days.filter((day) => day <= today).sort().at(-1) ?? null;
}

function consider(
  best: { day: string; fuente: string } | null,
  day: string | null,
  fuente: string
): { day: string; fuente: string } | null {
  if (!day) return best;
  if (!best || day > best.day) return { day, fuente };
  return best;
}

function quoteStamp(quote: PriceQuote, now: Date): { day: string; fuente: string } | null {
  let best: { day: string; fuente: string } | null = null;
  best = consider(best, latestUsable(daysIn(quote.fechaLista), now), 'fecha de lista');
  best = consider(
    best,
    latestUsable([...daysIn(quote.vigencia), ...daysIn(quote.validoHasta ?? '')], now),
    'vigencia del precio'
  );
  return best;
}

function commitStamp(pathname: string): ContentStamp {
  const value = routes[pathname];
  if (!value) {
    throw new Error(`sitemap: sin fecha de precio ni commit registrado para ${pathname}`);
  }
  return { at: new Date(value), fuente: `commit registrado de ${pathname}` };
}

/** Fecha de la ficha. `now` descarta una vigencia posterior a hoy. */
export function fichaStamp(model: CarModel, now = new Date()): ContentStamp {
  const sheet = getSheet(model.id);
  let best: { day: string; fuente: string } | null = null;
  for (const quote of sheet?.precios ?? []) {
    const stamp = quoteStamp(quote, now);
    best = consider(best, stamp?.day ?? null, stamp?.fuente ?? '');
  }
  if (!best) return commitStamp(modelPath(model));
  return { at: new Date(editorialDateTime(best.day)), fuente: best.fuente };
}

export function brandStamp(brandName: string, now = new Date()): ContentStamp {
  const models = indexableModels(getModelsByBrand(brandName));
  if (!models.length) return commitStamp(brandPath(brandName));
  let best = fichaStamp(models[0], now);
  let path = modelPath(models[0]);
  for (const model of models.slice(1)) {
    const stamp = fichaStamp(model, now);
    if (stamp.at > best.at) {
      best = stamp;
      path = modelPath(model);
    }
  }
  return { at: best.at, fuente: `máximo de ${path} (${best.fuente})` };
}

function usedUpdated(post: BlogPost): boolean {
  if (!post.updated) return false;
  return postModifiedDateTime(post) === editorialDateTime(post.updated);
}

export function postStamp(post: BlogPost): ContentStamp {
  const at = new Date(postModifiedDateTime(post));
  const fuente = usedUpdated(post) ? `updated de ${post.slug}` : `publicación de ${post.slug}`;
  return { at, fuente };
}

/** La nota publicada más reciente. Las programadas no entran: `posts` ya tiene que estar filtrado. */
export function latestPostStamp(posts: BlogPost[]): ContentStamp {
  if (!posts.length) {
    throw new Error('sitemap: no hay notas publicadas para fechar el listado');
  }
  let best = postStamp(posts[0]);
  for (const post of posts.slice(1)) {
    const stamp = postStamp(post);
    if (stamp.at > best.at) best = stamp;
  }
  return best;
}

/**
 * La home combina el último cambio de la página con `actualizado` del criterio mensual.
 * Se queda con el día más nuevo que no pase de hoy.
 */
export function homePageStamp(now = new Date()): ContentStamp {
  const page = staticPageStamp('/');
  const day = latestUsable(daysIn(loadHomeEditorial()?.actualizado ?? ''), now);
  if (!day) return page;
  const at = new Date(editorialDateTime(day));
  if (at.getTime() <= page.at.getTime()) return page;
  return { at, fuente: 'actualizado de home-destacados' };
}

/** Páginas que no se arman con fichas ni notas. La fecha está documentada en content-lastmod.json. */
export function staticPageStamp(pathname: string): ContentStamp {
  const value = routes[pathname];
  if (!value) throw new Error(`sitemap: falta lastmod documentado para ${pathname}`);
  return { at: new Date(value), fuente: `página ${pathname}, último cambio registrado` };
}

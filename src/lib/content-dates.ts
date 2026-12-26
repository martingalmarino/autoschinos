import contentLastmod from '@/data/content-lastmod.json';
import { getSheet } from '@/data/technical';
import {
  editorialDateTime,
  postModifiedDateTime,
  postPublishedDateTime,
  type BlogPost,
} from '@/lib/blog';
import { brandPath, modelPath, type CarModel } from '@/lib/catalog';
import { getBrands, getModelsByBrand, indexableModels, publishedModels } from '@/lib/models';
import type { PriceQuote } from '@/lib/technical/types';

/**
 * Fechas de última modificación para el sitemap.
 *
 * Fichas: solo un campo cuyo valor entero es un día. `fechaLista` cuenta
 * cuando es la fecha de la lista. `validoHasta` cuenta cuando es AAAA-MM-DD.
 * `vigencia` es texto libre: una fecha escrita adentro de una frase no es
 * un cambio de la ficha. No se usa `consulta`.
 * Si ese día es anterior al commit registrado de la ficha, queda el commit.
 * El commit sale de content-lastmod.json: el build de Vercel clona en
 * superficial y `git log` fecharía todo con el commit del deploy.
 * Marcas: el máximo de sus fichas indexables.
 * Blog, su paginación y cada categoría: la nota publicada más reciente
 * (`updated`, o la publicación). No usan el page ni un componente compartido.
 * Páginas estáticas: el último commit de contenido de los archivos propios
 * de la ruta, listados en `page-sources.ts` y guardados en el mismo JSON.
 * La home usa `src/app/page.tsx` y `src/data/editorial/home-destacados.json`.
 * /patentamientos-autos-chinos usa su page y `src/data/patentamientos-chinos.json`.
 * Las landings del footer usan el último commit de contenido de su page y de su JSON.
 * La fecha `actualizado` del JSON no es el lastmod.
 * Ningún lastmod puede quedar posterior al instante en que se arma el sitemap:
 * si la fecha candidata es futura, queda la fecha real del cambio.
 * No entran layout, componentes compartidos, CSS, lib, configuración ni merges.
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

/**
 * Día solo cuando el campo entero es una fecha.
 * `4/12/2026`, `2026-12-04` o `4 de diciembre de 2026` cuentan.
 * Una frase que menciona un día, o un mes sin día, no cuenta.
 */
export function structuredDay(value: string): string | null {
  const text = value.trim();
  const slash = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slash) return isoDay(Number(slash[3]), Number(slash[2]), Number(slash[1]));
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return isoDay(Number(iso[1]), Number(iso[2]), Number(iso[3]));
  const months = MONTHS.join('|');
  const named = text.match(new RegExp(`^(\\d{1,2}) de (${months}) de (\\d{4})$`, 'i'));
  if (!named) return null;
  const month = MONTHS.indexOf(named[2].toLowerCase()) + 1;
  return isoDay(Number(named[3]), month, Number(named[1]));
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

function usableDay(value: string, now: Date): string | null {
  const day = structuredDay(value);
  if (!day || day > todayKey(now)) return null;
  return day;
}

function quoteStamp(quote: PriceQuote, now: Date): { day: string; fuente: string } | null {
  let best: { day: string; fuente: string } | null = null;
  best = consider(best, usableDay(quote.fechaLista, now), 'fecha de lista');
  best = consider(best, usableDay(quote.validoHasta ?? '', now), 'vigencia del precio');
  return best;
}

function commitStamp(pathname: string): ContentStamp {
  const value = routes[pathname];
  if (!value) {
    throw new Error(`sitemap: sin fecha de precio ni commit registrado para ${pathname}`);
  }
  return { at: new Date(value), fuente: `commit registrado de ${pathname}` };
}

/**
 * Si `at` ya pasó, queda esa fecha. Si es posterior a `now`, queda `realChange`.
 * Nunca reemplaza por el instante de generación.
 */
export function lastmodNotAfter(at: Date, realChange: Date, now = new Date()): Date {
  if (at.getTime() <= now.getTime()) return at;
  return realChange;
}

/** Commit registrado de la ficha: la fecha real si el día de lista todavía no llegó. */
export function fichaCommitStamp(model: CarModel): ContentStamp {
  return commitStamp(modelPath(model));
}

/** Commit registrado de la marca. */
export function brandCommitStamp(brandName: string): ContentStamp {
  return commitStamp(brandPath(brandName));
}

/** Fecha de la ficha. `now` descarta un día posterior a hoy. Si el día estructurado es anterior al commit, queda el commit. */
export function fichaStamp(model: CarModel, now = new Date()): ContentStamp {
  const path = modelPath(model);
  const commit = commitStamp(path);
  const sheet = getSheet(model.id);
  let best: { day: string; fuente: string } | null = null;
  for (const quote of sheet?.precios ?? []) {
    const stamp = quoteStamp(quote, now);
    best = consider(best, stamp?.day ?? null, stamp?.fuente ?? '');
  }
  if (!best) return commit;
  const commitDay = calendarDay(commit.at, 'America/Argentina/Cordoba');
  if (best.day < commitDay) return commit;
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

/** Instante real de publicación de la nota. `updated` sin hora no adelanta este valor. */
export function postPublishStamp(post: BlogPost): ContentStamp {
  return { at: new Date(postPublishedDateTime(post)), fuente: `publicación de ${post.slug}` };
}

/** La publicación más tardía del grupo, para no dejar un lastmod futuro de `updated` al mediodía. */
export function latestPostPublishStamp(posts: BlogPost[]): ContentStamp {
  if (!posts.length) {
    throw new Error('sitemap: no hay notas publicadas para fechar el listado');
  }
  let best = postPublishStamp(posts[0]);
  for (const post of posts.slice(1)) {
    const stamp = postPublishStamp(post);
    if (stamp.at > best.at) best = stamp;
  }
  return best;
}

/**
 * La home usa el commit de contenido de `src/app/page.tsx` y de
 * `src/data/editorial/home-destacados.json`. `actualizado` no adelanta esa fecha.
 */
export function homePageStamp(): ContentStamp {
  return staticPageStamp('/');
}

/** Páginas que no se arman con fichas ni notas. La fecha está documentada en content-lastmod.json. */
export function staticPageStamp(pathname: string): ContentStamp {
  const value = routes[pathname];
  if (!value) throw new Error(`sitemap: falta lastmod documentado para ${pathname}`);
  return { at: new Date(value), fuente: `página ${pathname}, último cambio registrado` };
}

/**
 * Última actualización de contenido del catálogo: el máximo de lastmod
 * de las fichas indexables y de las marcas que se muestran en /marcas.
 * Usa la misma fuente que el sitemap. Un día futuro no entra.
 */
export function catalogContentStamp(now = new Date()): ContentStamp {
  const models = publishedModels();
  if (!models.length) {
    throw new Error('catálogo: no hay modelos publicados para fechar la home');
  }

  let best: ContentStamp | null = null;
  const consider = (stamp: ContentStamp, real: ContentStamp) => {
    const at = lastmodNotAfter(stamp.at, real.at, now);
    if (at.getTime() > now.getTime()) return;
    if (calendarDay(at, 'America/Argentina/Cordoba') > calendarDay(now, 'America/Argentina/Cordoba')) {
      return;
    }
    if (!best || at > best.at) best = { at, fuente: stamp.fuente };
  };

  for (const model of models) {
    consider(fichaStamp(model, now), fichaCommitStamp(model));
  }
  for (const brand of getBrands()) {
    consider(brandStamp(brand.name, now), brandCommitStamp(brand.name));
  }

  if (!best) throw new Error('catálogo: no hay una fecha de contenido usable');
  return best;
}

/** Fecha visible de la home, en hora de Córdoba: «16 de diciembre de 2026». */
export function formatCatalogDate(at: Date): string {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Argentina/Cordoba',
  }).format(at);
}

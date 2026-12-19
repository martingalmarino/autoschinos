import { brandEditorial } from '@/data/editorial/brands';
import { modelEditorial } from '@/data/editorial/models';
import type { CarModel } from '@/lib/catalog';
import { brandSlug, modelPath } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import type { PublicPrice, PublicProfile } from '@/lib/technical/editorial';

const NO_PRICE_TAIL = ': ficha técnica, versiones y medidas';
const DESC_MIN = 120;
const DESC_MAX = 160;

function listedAmount(amount: string): number | undefined {
  const match = amount.match(/(?:USD|ARS)\s+([\d.]+)/);
  if (!match) return undefined;
  const value = Number(match[1].replace(/\./g, ''));
  return Number.isFinite(value) ? value : undefined;
}

function moneyFigure(amount: string): string {
  const match = amount.match(/^(USD|ARS)\s+([\d.]+)$/);
  if (!match) return amount;
  return match[1] === 'USD' ? `US$ ${match[2]}` : `ARS ${match[2]}`;
}

function priceKind(prices: PublicPrice[]): string {
  if (prices.every((price) => price.secundaria || price.listaFechada)) return 'precio de lista';
  return 'precio oficial';
}

function cheapest(prices: PublicPrice[]): PublicPrice {
  return [...prices].sort(
    (a, b) => (listedAmount(a.amount) ?? Number.POSITIVE_INFINITY) - (listedAmount(b.amount) ?? Number.POSITIVE_INFINITY)
  )[0];
}

function isUtility(model: CarModel): boolean {
  return /van|furg|utilitario|cami[oó]n|truck|pick-?up|minib[uú]s|\bbus\b/i.test(
    `${model.categoria} ${model.nombre}`
  );
}

function softenLead(value: string, brand: string): string {
  const text = value.replace(/\s+/g, ' ').trim().replace(/\.+$/, '');
  if (!text) return '';
  const [first, second = ''] = text.split(' ');
  if (first.localeCompare(brand, 'es', { sensitivity: 'accent' }) === 0) return text;
  if (/^[A-ZÁÉÍÓÚÑ0-9]{2,}/.test(first)) return text;
  if (/^[A-ZÁÉÍÓÚÑ0-9]/.test(second) && !/^(el|la|los|las)$/i.test(first)) return text;
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function detailOf(model: CarModel, profile: PublicProfile): string {
  const brand = model.brand.toLowerCase();
  const nombre = model.nombre.toLowerCase();
  const raw = (profile.descripcion ?? '')
    .replace(/^(?:el|la)\s+(.+?)\s+es\s+/i, (full, subject: string) => {
      const haystack = subject.toLowerCase();
      return haystack.includes(nombre) || haystack.includes(brand) ? '' : full;
    })
    .replace(/^(?:un|una)\s+/i, '')
    .trim();
  if (raw && !/\b(?:sin confirmar|a confirmar|pendiente|por especificar)\b/i.test(raw)) {
    return softenLead(raw, model.brand);
  }
  const categoria = profile.categoria?.trim();
  return categoria ? softenLead(categoria, model.brand) : '';
}

function sentence(value: string): string {
  const text = value.trim().replace(/[,:;]+$/g, '').trim();
  if (!text) return '';
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function joinParts(parts: string[]): string {
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

const DANGLING =
  /^(?:el|la|los|las|un|una|unos|unas|de|del|en|y|o|u|e|con|por|para|que|su|sus|al|a|se|lo|le|les|como|según|entre|sobre|hasta|desde|sin|tras|dos|tres|hay|también|junto)$/i;

function tidyClause(value: string): string {
  const words = value.trim().split(/\s+/).filter(Boolean);
  const stem = (word: string) => word.replace(/[,:;.\s]+$/g, '');
  let guard = 0;
  while (words.length > 2 && guard++ < 6) {
    const last = stem(words[words.length - 1] ?? '');
    const prev = stem(words[words.length - 2] ?? '');
    if (
      DANGLING.test(last) ||
      /^\d+(?:[.,]\d+)?$/.test(last) ||
      /^(?:tienen|tiene|es|son|está|están|rinde|incluye|ofrece|trae|suma|queda)$/i.test(last)
    ) {
      words.pop();
      continue;
    }
    if (
      /^(?:caja|versión|versiones|tracción|motor|manual)$/i.test(last) &&
      (/[,;:]$/.test(words[words.length - 2] ?? '') || /^(?:con|y|de|del|en|el|la|las|los|un|una|hay)$/i.test(prev))
    ) {
      words.pop();
      continue;
    }
    if (last !== (words[words.length - 1] ?? '')) {
      words[words.length - 1] = last;
      continue;
    }
    break;
  }
  return words.join(' ').replace(/[,:;.\s]+$/g, '').trim();
}

function capitalize(value: string): string {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function keepsClaim(detail: string, cut: string): boolean {
  const lostElectric = /el[eé]ctric|combinad/i.test(detail) && !/el[eé]ctric|combinad/i.test(cut);
  return !(lostElectric && /(?:HP|CV|kW)\b/i.test(cut));
}

function clausePrefixes(detail: string): string[] {
  const cuts = new Set<string>();
  const add = (value: string) => {
    const piece = tidyClause(value);
    if (piece.length >= 18 && keepsClaim(detail, piece)) cuts.add(piece);
  };
  add(detail);
  const boundary = /[,.]|\s+(?:y|con|de|en|para|o|según)\s+/gi;
  for (const match of detail.matchAll(boundary)) {
    add(detail.slice(0, match.index ?? 0));
  }
  let mid = detail;
  while (mid.includes(' ')) {
    mid = tidyClause(mid.replace(/\s+\S+$/, ''));
    if (mid.length >= 18 && keepsClaim(detail, mid)) cuts.add(mid);
    if (!mid.includes(' ')) break;
  }
  return [...cuts].sort((a, b) => b.length - a.length);
}

function usableFact(value: string | undefined, used: string): string | undefined {
  const text = value?.trim();
  if (!text || !text.includes(' ')) return undefined;
  if (/\b(?:sin confirmar|a confirmar|pendiente|por especificar)\b/i.test(text)) return undefined;
  if (used.toLowerCase().includes(text.toLowerCase())) return undefined;
  return text;
}

function paddingFor(profile: PublicProfile, detail: string): string[] {
  const head = profile.categoria?.split(/\s+/)[0]?.toLowerCase() ?? '';
  const categoria =
    head.length >= 4 && detail.toLowerCase().includes(head.slice(0, 5)) ? undefined : profile.categoria;
  return [categoria, ...profile.highlights]
    .map((item) => usableFact(item, detail))
    .filter((item): item is string => Boolean(item))
    .slice(0, 2);
}

function versionLabel(version: string, nombre: string): string {
  const trimmed = version.trim();
  const prefix = nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rest = trimmed.replace(new RegExp(`^${prefix}\\s+`, 'i'), '').trim();
  if (!rest || rest === trimmed || rest.length < 3) return trimmed.length <= 36 ? trimmed : '';
  return rest.length <= 36 ? rest : '';
}

function fitDescription(
  lead: string,
  detail: string,
  tail: string,
  extras: string[],
  priced: boolean
): string {
  const build = (mid: string, pads: string[], withSources: boolean) => {
    const clause = priced ? capitalize(mid) : mid;
    const closing = withSources ? tail.replace(/\.$/, ', con fuentes.') : tail;
    let text = joinParts([lead, sentence(clause), closing]);
    for (const extra of pads) {
      if (text.length >= DESC_MIN) break;
      const next = joinParts([text, sentence(extra)]);
      if (next.length <= DESC_MAX) text = next;
    }
    return text;
  };

  let best = '';
  const prefer = (text: string) => {
    if (text.length > DESC_MAX || text.length <= best.length) return;
    best = text;
  };

  for (const mid of clausePrefixes(detail)) {
    const plain = build(mid, [], false);
    if (plain.length >= DESC_MIN && plain.length <= DESC_MAX) return plain;
    prefer(plain);
    const padded = build(mid, extras, !priced);
    if (padded.length >= DESC_MIN && padded.length <= DESC_MAX) return padded;
    prefer(padded);
  }

  const empty = build('', extras, !priced);
  if (empty.length >= DESC_MIN && empty.length <= DESC_MAX) return empty;
  prefer(empty);
  return best || joinParts([lead, tail]);
}

function fuelClause(fuel: string | undefined): string | undefined {
  const word = fuel?.split('(')[0]?.trim();
  if (!word || word.length > 22 || /\b(?:sin confirmar|pendiente|por especificar)\b/i.test(word)) return undefined;
  return word.toLowerCase();
}

function ensureLength(text: string, fuel: string | undefined): string {
  if (text.length >= DESC_MIN) return text;
  const word = fuelClause(fuel);
  if (!word || text.toLowerCase().includes(word)) return text;
  const next = text.replace(/\.\s+(?=[A-ZÁÉÍÓÚÑ])/, `, ${word}. `);
  return next.length <= DESC_MAX ? next.replace(/\s+/g, ' ').trim() : text;
}

/**
 * Ficha sin texto público suficiente para la plantilla. Usa el nombre, la categoría
 * si la página la muestra, y el hecho de que la ficha publica la foto.
 */
function thinDescription(model: CarModel, profile: PublicProfile): string {
  const name = displayName(model.brand, model.nombre);
  const categoria = profile.categoria?.trim();
  const categoryLead =
    categoria && /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(categoria)
      ? categoria.charAt(0).toLowerCase() + categoria.slice(1)
      : categoria;
  const lead = categoryLead
    ? `${name} en Argentina: ${categoryLead} del catálogo de ${model.brand}.`
    : `${name} en Argentina: página del modelo en el catálogo de ${model.brand}.`;
  const tails = [
    'La ficha muestra la foto del vehículo y el nombre con el que está publicada.',
    'La ficha muestra la foto del vehículo.',
  ];
  for (const tail of tails) {
    const text = `${lead} ${tail}`;
    if (text.length >= DESC_MIN && text.length <= DESC_MAX) return text;
  }
  return `${lead} ${tails[tails.length - 1]}`;
}

/** Meta description de la ficha. El precio queda acá y no en los listados. */
export function fichaDescription(model: CarModel, profile: PublicProfile): string {
  const name = displayName(model.brand, model.nombre);
  const detail = detailOf(model, profile);
  const extras = paddingFor(profile, detail);
  const prices = profile.precios;
  if (!prices.length) {
    const tail = isUtility(model) ? 'Medidas y ficha técnica.' : 'Versiones, medidas y ficha técnica.';
    const text = ensureLength(fitDescription(`${name} en Argentina:`, detail, tail, extras, false), profile.combustible);
    return text.length >= DESC_MIN ? text : thinDescription(model, profile);
  }
  const low = cheapest(prices);
  const figure = moneyFigure(low.amount);
  const desde = prices.length > 1 ? 'desde ' : '';
  const kind = priceKind(prices);
  const tail = 'Versiones y ficha técnica.';
  const describe = (version: string) => {
    const withVersion = version ? ` (${version})` : '';
    const lead = `Precio del ${name} en Argentina: ${desde}${figure}${withVersion}, ${kind}.`;
    return fitDescription(lead, detail, tail, extras, true);
  };
  const fullVersion = low.version.trim().length <= 36 ? low.version.trim() : '';
  const shortVersion = versionLabel(low.version, model.nombre);
  const fullText = describe(fullVersion);
  const probe = detail.slice(0, 24).toLowerCase();
  const chosen =
    !probe || fullText.toLowerCase().includes(probe) || shortVersion === fullVersion
      ? fullText
      : describe(shortVersion);
  const text = ensureLength(chosen, profile.combustible);
  return text.length >= DESC_MIN ? text : thinDescription(model, profile);
}

/** Title de la ficha, sin el sufijo « | autoschinos.ar» que agrega el layout. */
export function fichaTitle(
  brand: string,
  nombre: string,
  prices: { amount: string }[] = []
): string {
  const head = displayName(brand, nombre);
  const amounts = prices
    .map((price) => listedAmount(price.amount))
    .filter((value): value is number => value != null);
  if (!amounts.length) return `${head}${NO_PRICE_TAIL}`;
  const figure = new Intl.NumberFormat('es-AR').format(Math.min(...amounts));
  if (prices.length > 1) return `${head}: desde US$ ${figure} y ficha técnica`;
  return `${head}: precio US$ ${figure} y ficha técnica`;
}

/** Next escribe este string tal cual en meta robots y no agrega googlebot. */
export const NOINDEX_FOLLOW = 'noindex,follow';

export function modelRobots(
  model: Pick<CarModel, 'noindex'>
): typeof NOINDEX_FOLLOW | undefined {
  return model.noindex === true ? NOINDEX_FOLLOW : undefined;
}

export function modelPageSeo(
  model: CarModel,
  profile: PublicProfile
): { title: string; description: string } {
  const custom = modelEditorial[model.id];
  const title = custom?.title?.trim() || fichaTitle(model.brand, model.nombre, profile.precios);
  const description = custom?.description?.trim() || fichaDescription(model, profile);
  return { title, description };
}

export function modelCrumbs(model: CarModel): { name: string; path: string }[] {
  const brand = brandSlug(model.brand);
  return [
    { name: 'Inicio', path: '/' },
    { name: 'Marcas', path: '/marcas' },
    { name: model.brand, path: `/marcas/${brand}` },
    { name: model.nombre, path: modelPath(model) },
  ];
}

export function brandPageSeo(
  slug: string,
  brandName: string
): { title: string; description: string; h1: string } {
  const custom = brandEditorial[slug];
  return {
    title: custom?.title ?? `${brandName} Argentina: Modelos y Ficha Técnica`,
    description:
      custom?.description ??
      `${brandName} en Argentina: modelos publicados en el catálogo de autos chinos, con fichas técnicas de versiones y medidas.`,
    h1: custom?.h1 ?? `Modelos ${brandName}`,
  };
}

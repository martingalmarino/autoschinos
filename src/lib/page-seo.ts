import { brandEditorial } from '@/data/editorial/brands';
import { modelEditorial } from '@/data/editorial/models';
import type { CarModel } from '@/lib/catalog';
import { brandSlug, modelPath } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import type { PublicProfile } from '@/lib/technical/editorial';

const NO_PRICE_TAIL = ': ficha técnica, versiones y medidas';

function listedAmount(amount: string): number | undefined {
  const match = amount.match(/(?:USD|ARS)\s+([\d.]+)/);
  if (!match) return undefined;
  const value = Number(match[1].replace(/\./g, ''));
  return Number.isFinite(value) ? value : undefined;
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
  const year = profile.anio ? ` ${profile.anio}` : '';
  const title = custom?.title?.trim() || fichaTitle(model.brand, model.nombre, profile.precios);
  const description =
    custom?.description?.trim() ||
    [`${displayName(model.brand, model.nombre)}${year} en Argentina.`, profile.descripcion].filter(Boolean).join(' ');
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
    title: custom?.title ?? `${brandName} Argentina: Modelos, Precios y Ficha Técnica`,
    description:
      custom?.description ??
      `Modelos ${brandName} en Argentina: precios de referencia, fichas técnicas, SUV, sedanes y pick-ups.`,
    h1: custom?.h1 ?? `Modelos ${brandName}`,
  };
}

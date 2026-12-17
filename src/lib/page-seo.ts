import { brandEditorial } from '@/data/editorial/brands';
import { modelEditorial } from '@/data/editorial/models';
import type { CarModel } from '@/lib/catalog';
import { brandSlug, modelPath } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import { SITE_NAME } from '@/lib/site';
import type { PublicProfile } from '@/lib/technical/editorial';

/** El title visible incluye " | autoschinos.ar". El texto de la ficha entra en lo que falta. */
export const FICHA_TITLE_LIMIT = 65;

const TITLE_SUFFIX = ` | ${SITE_NAME}`;

const TITLE_TAILS = [
  ' en Argentina: precio, versiones y ficha técnica',
  ' en Argentina: precio y ficha técnica',
  ': precio, versiones y ficha técnica',
  ': precio y ficha técnica',
  ' en Argentina',
];

export function fichaTitle(brand: string, nombre: string): string {
  const head = displayName(brand, nombre);
  const budget = FICHA_TITLE_LIMIT - TITLE_SUFFIX.length;
  for (const tail of TITLE_TAILS) {
    const title = `${head}${tail}`;
    if (title.length <= budget) return title;
  }
  if (head.length <= budget) return head;
  const words = head.split(' ');
  while (words.length > 1 && words.join(' ').length > budget) words.pop();
  const trimmed = words.join(' ');
  return trimmed.length <= budget ? trimmed : trimmed.slice(0, budget).trim();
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
  const title = custom?.title?.trim() || fichaTitle(model.brand, model.nombre);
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

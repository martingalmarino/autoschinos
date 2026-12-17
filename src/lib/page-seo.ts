import { brandEditorial } from '@/data/editorial/brands';
import { modelEditorial } from '@/data/editorial/models';
import type { CarModel } from '@/lib/catalog';
import type { PublicProfile } from '@/lib/technical/editorial';

export function modelPageSeo(model: CarModel, profile: PublicProfile): { title: string; description: string } {
  const custom = modelEditorial[model.id];
  const year = profile.anio ? ` ${profile.anio}` : '';
  const subject = profile.precios.length ? 'Precio y ficha técnica' : 'Ficha técnica';
  const title = custom?.title ?? `${model.brand} ${model.nombre}${year}: ${subject} en Argentina`;
  const description =
    custom?.description ??
    [`${model.brand} ${model.nombre}${year} en Argentina.`, profile.descripcion].filter(Boolean).join(' ');
  return { title, description };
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

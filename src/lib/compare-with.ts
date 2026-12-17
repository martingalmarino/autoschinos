import type { CarModel } from '@/lib/catalog';
import { segmentFamily } from '@/lib/related-models';

export const COMPARE_LIMIT = 3;

function byLabel(a: CarModel, b: CarModel): number {
  return a.brand.localeCompare(b.brand, 'es') || a.nombre.localeCompare(b.nombre, 'es');
}

function spreadBrands(models: CarModel[]): CarModel[] {
  const groups = new Map<string, CarModel[]>();
  for (const model of models) {
    const list = groups.get(model.brand) ?? [];
    list.push(model);
    groups.set(model.brand, list);
  }
  const brands = [...groups.keys()];
  const ordered: CarModel[] = [];
  while (ordered.length < models.length) {
    let added = false;
    for (const brand of brands) {
      const next = groups.get(brand)?.shift();
      if (!next) continue;
      ordered.push(next);
      added = true;
    }
    if (!added) break;
  }
  return ordered;
}

/**
 * Rivales del mismo segmento, de otras marcas, que no estén en «Modelos parecidos»
 * y que no tengan noindex. Si no hay dos, el bloque no se muestra.
 */
export function compareWith(current: CarModel, catalog: CarModel[], related: CarModel[]): CarModel[] {
  const family = segmentFamily(current.categoria);
  if (family === 'otro') return [];
  const skip = new Set(related.map((item) => item.id));
  skip.add(current.id);
  const rivals = catalog.filter(
    (item) =>
      !skip.has(item.id) &&
      item.noindex !== true &&
      item.brand !== current.brand &&
      segmentFamily(item.categoria) === family
  );
  const picked = spreadBrands([...rivals].sort(byLabel)).slice(0, COMPARE_LIMIT);
  return picked.length >= 2 ? picked : [];
}

import type { CarModel } from '@/lib/catalog';

/** Cuántas fichas muestra el bloque de modelos parecidos. */
export const RELATED_LIMIT = 4;

type SegmentFamily =
  | 'suv-compacto'
  | 'suv'
  | 'suv-mediano'
  | 'suv-grande'
  | 'suv-coupe'
  | 'suv-offroad'
  | 'sedan'
  | 'hatch'
  | 'pickup'
  | 'van'
  | 'camion'
  | 'deportivo'
  | 'otro';

const NEARBY: Record<SegmentFamily, SegmentFamily[]> = {
  'suv-compacto': ['suv', 'suv-mediano', 'hatch'],
  suv: ['suv-compacto', 'suv-mediano', 'suv-grande'],
  'suv-mediano': ['suv', 'suv-compacto', 'suv-grande', 'suv-coupe'],
  'suv-grande': ['suv-mediano', 'suv', 'suv-offroad'],
  'suv-coupe': ['suv-mediano', 'suv-compacto', 'deportivo'],
  'suv-offroad': ['suv-grande', 'pickup', 'suv-mediano'],
  sedan: ['hatch', 'suv-compacto'],
  hatch: ['sedan', 'suv-compacto', 'deportivo'],
  pickup: ['camion', 'van', 'suv-offroad'],
  van: ['pickup', 'camion'],
  camion: ['pickup', 'van'],
  deportivo: ['hatch', 'suv-coupe', 'sedan'],
  otro: [],
};

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/** Agrupa textos de categoría distintos que un lector entiende como el mismo segmento. */
export function segmentFamily(categoria: string): SegmentFamily {
  const text = fold(categoria);
  if (!text) return 'otro';
  if (text.includes('roadster') || (text.includes('deportivo') && !text.includes('suv'))) {
    return 'deportivo';
  }
  if (text.includes('mini truck') || text.includes('pick')) return 'pickup';
  if (text.includes('camion')) return 'camion';
  if (
    text.includes('van') ||
    text.includes('furgon') ||
    text.includes('minibus') ||
    text.includes('carguera') ||
    text.includes('utilitario')
  ) {
    return 'van';
  }
  if (text.includes('hatch')) return 'hatch';
  if (text.includes('sedan')) return 'sedan';
  if (text.includes('coupe')) return 'suv-coupe';
  if (text.includes('todoterreno') || text.includes('off-road') || text.includes('offroad')) {
    return 'suv-offroad';
  }
  if (text.includes('suv') || text.includes('crossover')) {
    if (text.includes('subcompacto') || text.includes('compacto')) return 'suv-compacto';
    if (text.includes('grande') || text.includes('7 plaza') || text.includes('7 asiento')) {
      return 'suv-grande';
    }
    if (text.includes('mediano') || text.includes('familiar')) return 'suv-mediano';
    if (text.includes('crossover')) return 'suv-mediano';
    return 'suv';
  }
  return 'otro';
}

function byLabel(a: CarModel, b: CarModel): number {
  return a.brand.localeCompare(b.brand, 'es') || a.nombre.localeCompare(b.nombre, 'es');
}

/** Dentro de un mismo nivel, alterna marcas para no repetir tres fichas seguidas de una sola. */
function spreadBrands(models: CarModel[]): CarModel[] {
  const groups = new Map<string, CarModel[]>();
  for (const model of [...models].sort(byLabel)) {
    const list = groups.get(model.brand) ?? [];
    list.push(model);
    groups.set(model.brand, list);
  }
  const brands = [...groups.keys()].sort((a, b) => a.localeCompare(b, 'es'));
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

function takeUnique(pools: CarModel[][], limit: number): CarModel[] {
  const picked: CarModel[] = [];
  const seen = new Set<string>();
  for (const pool of pools) {
    for (const model of spreadBrands(pool)) {
      if (seen.has(model.id)) continue;
      seen.add(model.id);
      picked.push(model);
      if (picked.length === limit) return picked;
    }
  }
  return picked;
}

/**
 * Misma marca y segmento primero, después el mismo segmento de otras marcas
 * y, si todavía faltan fichas, un segmento cercano.
 */
export function relatedModels(current: CarModel, catalog: CarModel[], limit = RELATED_LIMIT): CarModel[] {
  const others = catalog.filter((model) => model.id !== current.id);
  const family = segmentFamily(current.categoria);
  const sameSegment = (model: CarModel) =>
    family !== 'otro' && segmentFamily(model.categoria) === family;
  const nearby = family === 'otro' ? [] : NEARBY[family];

  return takeUnique(
    [
      others.filter((model) => model.brand === current.brand && sameSegment(model)),
      others.filter((model) => model.brand !== current.brand && sameSegment(model)),
      ...nearby.map((near) =>
        others.filter(
          (model) => model.brand === current.brand && segmentFamily(model.categoria) === near
        )
      ),
      ...nearby.map((near) =>
        others.filter(
          (model) => model.brand !== current.brand && segmentFamily(model.categoria) === near
        )
      ),
      others.filter((model) => model.brand === current.brand),
      others,
    ],
    limit
  );
}

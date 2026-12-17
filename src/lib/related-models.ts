import type { CarModel } from '@/lib/catalog';
import { classifyPowertrain, isPowertrainConfirmed } from '@/lib/efficiency';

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

type Energy = 'electrico' | 'hibrido' | 'combustion';

function energyOf(model: CarModel): Energy | undefined {
  if (!isPowertrainConfirmed(model.combustible)) return undefined;
  const kind = classifyPowertrain(model.combustible);
  if (kind === 'bev') return 'electrico';
  if (kind === 'hev' || kind === 'phev') return 'hibrido';
  return 'combustion';
}

/** Eléctrico e híbrido se parecen entre sí; la nafta y el diésel, no. */
function sameEnergy(a: CarModel, b: CarModel): boolean {
  const left = energyOf(a);
  const right = energyOf(b);
  if (!left || !right) return false;
  if (left === 'combustion' || right === 'combustion') return left === right;
  return true;
}

function similarPrice(a: CarModel, b: CarModel): boolean {
  const left = a.precioOrden;
  const right = b.precioOrden;
  if (!left || !right || left.moneda !== right.moneda || left.monto <= 0 || right.monto <= 0) {
    return false;
  }
  const ratio = left.monto / right.monto;
  return ratio >= 0.75 && ratio <= 1.25;
}

/** El bonus no salta de segmento: solo ordena dentro del mismo nivel. */
function affinity(current: CarModel, candidate: CarModel): number {
  return (sameEnergy(current, candidate) ? 500 : 0) + (similarPrice(current, candidate) ? 300 : 0);
}

function byAffinity(current: CarModel): (a: CarModel, b: CarModel) => number {
  return (a, b) => affinity(current, b) - affinity(current, a) || byLabel(a, b);
}

/** Dentro de un mismo nivel, alterna marcas para no repetir tres fichas seguidas de una sola. */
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

function rankedPools(current: CarModel, catalog: CarModel[]): CarModel[][] {
  const others = catalog.filter((model) => model.id !== current.id && model.noindex !== true);
  const family = segmentFamily(current.categoria);
  const sameSegment = (model: CarModel) =>
    family !== 'otro' && segmentFamily(model.categoria) === family;
  const nearby = family === 'otro' ? [] : NEARBY[family];
  const rank = byAffinity(current);
  const sortPool = (pool: CarModel[]) => [...pool].sort(rank);

  return [
    sortPool(others.filter((model) => model.brand === current.brand && sameSegment(model))),
    sortPool(others.filter((model) => model.brand !== current.brand && sameSegment(model))),
    ...nearby.map((near) =>
      sortPool(
        others.filter(
          (model) => model.brand === current.brand && segmentFamily(model.categoria) === near
        )
      )
    ),
    ...nearby.map((near) =>
      sortPool(
        others.filter(
          (model) => model.brand !== current.brand && segmentFamily(model.categoria) === near
        )
      )
    ),
    sortPool(others.filter((model) => model.brand === current.brand)),
    sortPool(others),
  ];
}

function pickRelated(current: CarModel, catalog: CarModel[], limit: number): CarModel[] {
  return takeUnique(rankedPools(current, catalog), limit);
}

function inboundCounts(lists: Map<string, CarModel[]>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const id of lists.keys()) counts.set(id, 0);
  for (const related of lists.values()) {
    for (const item of related) counts.set(item.id, (counts.get(item.id) ?? 0) + 1);
  }
  return counts;
}

/**
 * El último lugar de cada bloque se puede ceder a una ficha que nadie enlaza.
 * Los primeros lugares siguen siendo la misma marca y el mismo segmento.
 */
function balanceInbound(catalog: CarModel[], lists: Map<string, CarModel[]>, minimum: number): void {
  const used = new Set<string>();
  for (let guard = 0; guard < catalog.length * minimum; guard += 1) {
    const counts = inboundCounts(lists);
    const needy = catalog
      .filter((model) => model.noindex !== true && (counts.get(model.id) ?? 0) < minimum)
      .sort(
        (a, b) =>
          (counts.get(a.id) ?? 0) - (counts.get(b.id) ?? 0) || byLabel(a, b)
      )[0];
    if (!needy) return;

    let best: { donorId: string; score: number } | undefined;
    for (const donor of catalog) {
      if (donor.id === needy.id || used.has(`${donor.id}:${needy.id}`)) continue;
      const list = lists.get(donor.id);
      const removed = list?.[list.length - 1];
      if (!list || !removed || removed.id === needy.id) continue;
      if (list.some((item) => item.id === needy.id)) continue;
      const removedInbound = counts.get(removed.id) ?? 0;
      if (removedInbound - 1 < minimum) continue;
      if (removedInbound <= (counts.get(needy.id) ?? 0)) continue;
      const sameFamily =
        segmentFamily(donor.categoria) !== 'otro' &&
        segmentFamily(donor.categoria) === segmentFamily(needy.categoria);
      const score = (sameFamily ? 1000 : 0) + removedInbound;
      if (
        !best ||
        score > best.score ||
        (score === best.score && donor.id.localeCompare(best.donorId, 'es') < 0)
      ) {
        best = { donorId: donor.id, score };
      }
    }
    if (!best) return;
    used.add(`${best.donorId}:${needy.id}`);
    const list = lists.get(best.donorId);
    if (!list) return;
    list[list.length - 1] = needy;
  }
}

const balanced = new WeakMap<CarModel[], Map<string, CarModel[]>>();

/**
 * Misma marca y segmento primero, después el mismo segmento de otras marcas
 * y, si todavía faltan fichas, un segmento cercano. Dentro de cada nivel
 * pesan el tipo de energía y un precio parecido. Al final, ninguna ficha
 * queda sin enlaces de entrada si hay lugar para ceder.
 */
export function relatedModels(current: CarModel, catalog: CarModel[], limit = RELATED_LIMIT): CarModel[] {
  if (limit !== RELATED_LIMIT) return pickRelated(current, catalog, limit);

  let graph = balanced.get(catalog);
  if (!graph) {
    graph = new Map(catalog.map((model) => [model.id, pickRelated(model, catalog, limit)]));
    balanceInbound(catalog, graph, 2);
    balanced.set(catalog, graph);
  }
  return graph.get(current.id) ?? pickRelated(current, catalog, limit);
}

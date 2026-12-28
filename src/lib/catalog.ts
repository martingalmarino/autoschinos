import type { PublicPrice } from '@/lib/technical/editorial';
import type { ModelSheet, PriceSort, SpecSummary } from '@/lib/technical/types';

export interface CarModel {
  id: string;
  nombre: string;
  año: string;
  categoria: string;
  combustible: string;
  transmision: string;
  precio: string;
  imagen: string;
  descripcion: string;
  especificaciones: SpecSummary;
  caracteristicas: string[];
  brand: string;
  anioNota?: string;
  avisoCorto?: string;
  identidadAviso?: string;
  precioOrden: PriceSort | null;
  fichaCobertura?: ModelSheet['cobertura'];
  preciosPublicos: PublicPrice[];
  /** Sigue online, pero con noindex,follow y fuera de los feeds de indexación. */
  noindex?: boolean;
}

export interface BrandInfo {
  name: string;
  slug: string;
  modelCount: number;
}

/** Slug SEO-friendly: sin paréntesis ni caracteres especiales. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function brandSlug(brandName: string): string {
  return slugify(brandName);
}

export function modelSlug(modelName: string): string {
  return slugify(modelName);
}

export function modelPath(model: CarModel): string {
  return `/marcas/${brandSlug(model.brand)}/${modelSlug(model.nombre)}`;
}

export function brandPath(brandName: string): string {
  return `/marcas/${brandSlug(brandName)}`;
}

export interface ModelFilters {
  marca?: string;
  search?: string;
  modelo?: string;
  combustible?: string;
  transmision?: string;
  segmento?: string;
}

function matchesSegmento(categoria: string, segmento: string, ignoreCase: boolean): boolean {
  if (!ignoreCase) return categoria.includes(segmento);
  return categoria.toLowerCase().includes(segmento.toLowerCase());
}

export function filterModels(models: CarModel[], filters: ModelFilters): CarModel[] {
  const segmento = filters.segmento;
  const ignoreSegmentoCase = Boolean(
    segmento && !models.some((model) => model.categoria.includes(segmento))
  );
  return models.filter((model) => {
    const marcaMatch =
      !filters.marca || model.brand.toLowerCase() === filters.marca.toLowerCase();
    const searchMatch =
      !filters.search ||
      model.brand.toLowerCase().includes(filters.search.toLowerCase()) ||
      model.nombre.toLowerCase().includes(filters.search.toLowerCase());
    const modeloMatch =
      !filters.modelo ||
      model.nombre.toLowerCase() === filters.modelo.toLowerCase() ||
      modelSlug(model.nombre) === slugify(filters.modelo);
    const combustibleMatch =
      !filters.combustible || model.combustible.includes(filters.combustible);
    const transmisionMatch =
      !filters.transmision || model.transmision.includes(filters.transmision);
    const segmentoMatch = !segmento || matchesSegmento(model.categoria, segmento, ignoreSegmentoCase);
    return marcaMatch && searchMatch && modeloMatch && combustibleMatch && transmisionMatch && segmentoMatch;
  });
}

export type SortOption = 'precio' | 'recientes' | 'marca-asc' | 'marca-desc';

/** El listado no muestra precios: un orden por precio quedaría sin el dato que lo explica. */
export function catalogSort(value: string | null | undefined): Exclude<SortOption, 'precio'> {
  if (value === 'recientes' || value === 'marca-asc' || value === 'marca-desc') return value;
  return 'marca-asc';
}

export function sortModels(models: CarModel[], sort: SortOption = 'marca-asc'): CarModel[] {
  const copy = [...models];
  switch (sort) {
    case 'recientes':
      return copy.sort((a, b) => Number(b.año) - Number(a.año));
    case 'marca-desc':
      return copy.sort(
        (a, b) => b.brand.localeCompare(a.brand, 'es') || a.nombre.localeCompare(b.nombre, 'es')
      );
    case 'precio':
      return copy.sort((a, b) => {
        const pa = a.precioOrden;
        const pb = b.precioOrden;
        if (!pa && !pb) return a.nombre.localeCompare(b.nombre, 'es');
        if (!pa) return 1;
        if (!pb) return -1;
        if (pa.moneda !== pb.moneda) return pa.moneda < pb.moneda ? -1 : 1;
        return pa.monto - pb.monto;
      });
    case 'marca-asc':
    default:
      return copy.sort(
        (a, b) => a.brand.localeCompare(b.brand, 'es') || a.nombre.localeCompare(b.nombre, 'es')
      );
  }
}

export const CARS_PER_PAGE = 9;

export interface CatalogQuery {
  marca: string;
  search: string;
  modelo: string;
  combustible: string;
  transmision: string;
  segmento: string;
  sort: Exclude<SortOption, 'precio'>;
  page: number;
}

function queryValue(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return (raw || '').trim();
}

export function parseCatalogQuery(
  params: Record<string, string | string[] | undefined>
): CatalogQuery {
  const parsed = Number(queryValue(params.page) || '1');
  const page = Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1;
  return {
    marca: queryValue(params.marca),
    search: queryValue(params.search),
    modelo: queryValue(params.modelo),
    combustible: queryValue(params.combustible),
    transmision: queryValue(params.transmision),
    segmento: queryValue(params.segmento),
    sort: catalogSort(queryValue(params.sort)),
    page,
  };
}

export function catalogPageData(models: CarModel[], query: CatalogQuery) {
  const filtered = sortModels(filterModels(models, query), query.sort);
  const totalPages = Math.max(1, Math.ceil(filtered.length / CARS_PER_PAGE));
  const page = Math.min(query.page, totalPages);
  const pageItems = filtered.slice((page - 1) * CARS_PER_PAGE, page * CARS_PER_PAGE);
  const indexModels = sortModels(models, 'marca-asc');
  return { filtered, totalPages, page, pageItems, indexModels };
}

/** URL rastreable del catálogo. La página 1 y el orden por marca no llevan query. */
export function catalogHref(
  query: Partial<CatalogQuery> & Pick<CatalogQuery, 'sort' | 'page'>
): string {
  const params = new URLSearchParams();
  const set = (key: string, value: string | undefined) => {
    if (value) params.set(key, value);
  };
  set('marca', query.marca);
  set('search', query.search);
  set('modelo', query.modelo);
  set('combustible', query.combustible);
  set('transmision', query.transmision);
  set('segmento', query.segmento);
  if (query.sort && query.sort !== 'marca-asc') params.set('sort', query.sort);
  if (query.page > 1) params.set('page', String(query.page));
  const qs = params.toString();
  return qs ? `/catalogo?${qs}` : '/catalogo';
}

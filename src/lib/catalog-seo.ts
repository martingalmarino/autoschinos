import type { Metadata } from 'next';
import {
  CARS_PER_PAGE,
  filterModels,
  parseCatalogQuery,
  type CatalogQuery,
} from '@/lib/catalog';
import { catalogFilterOptions } from '@/lib/catalog-options';
import { publishedModels } from '@/lib/models';
import { NOINDEX_FOLLOW } from '@/lib/page-seo';
import { absoluteUrl, ogImage } from '@/lib/site';

export type CatalogSearchParams = Record<string, string | string[] | undefined>;

const CATALOG_TITLE = 'Catálogo Autos Chinos Argentina: Precios y Fichas 2026';
const CATALOG_DESCRIPTION =
  'Catálogo de autos chinos en Argentina: fichas técnicas de SUV, sedanes, pick-ups, eléctricos e híbridos, con filtros por marca y segmento.';
const CATALOG_OG_TITLE =
  'Catálogo Autos Chinos Argentina: Precios y Fichas 2026 | autoschinos.ar';

const FILTER_KEYS = [
  'marca',
  'search',
  'modelo',
  'combustible',
  'transmision',
  'segmento',
  'sort',
] as const;

const KNOWN_KEYS = new Set<string>([...FILTER_KEYS, 'page']);
const SUV_REDIRECT_KEYS = new Set(['segmento', 'page']);
const CAMPAIGN_KEYS = new Set(['gclid', 'fbclid', 'msclkid']);
const SUV_LANDING_PATH = '/suv-chinos-argentina';

function firstValue(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return (raw || '').trim();
}

function presentKeys(params: CatalogSearchParams): string[] {
  return Object.keys(params).filter((key) => firstValue(params[key]) !== '');
}

function presentKnownKeys(params: CatalogSearchParams): string[] {
  return presentKeys(params).filter((key) => KNOWN_KEYS.has(key));
}

function isCampaignKey(key: string): boolean {
  return key.startsWith('utm_') || CAMPAIGN_KEYS.has(key);
}

function campaignSearchFromEntries(entries: Iterable<[string, string]>): string {
  const kept = new URLSearchParams();
  for (const [key, value] of entries) {
    if (isCampaignKey(key)) kept.append(key, value);
  }
  return kept.toString();
}

function campaignSearchFromParams(params: CatalogSearchParams): string {
  const entries: [string, string][] = [];
  for (const key of Object.keys(params)) {
    const raw = params[key];
    if (Array.isArray(raw)) {
      for (const value of raw) entries.push([key, value]);
    } else if (raw !== undefined) {
      entries.push([key, raw]);
    }
  }
  return campaignSearchFromEntries(entries);
}

function isSuvOnlyCatalog(params: CatalogSearchParams): boolean {
  if (firstValue(params.segmento).toLowerCase() !== 'suv') return false;
  const extras = presentKnownKeys(params).filter((key) => !SUV_REDIRECT_KEYS.has(key));
  return extras.length === 0;
}

/** Catálogo filtrado solo por el segmento SUV, con o sin page. */
export function catalogSuvRedirectPath(params: CatalogSearchParams): string | null {
  if (!isSuvOnlyCatalog(params)) return null;
  return SUV_LANDING_PATH;
}

/** Location del 301 SUV: landing y, si hay, solo parámetros de campaña en el orden original. */
export function catalogSuvRedirectLocation(
  params: CatalogSearchParams,
  searchParams?: URLSearchParams
): string | null {
  if (!isSuvOnlyCatalog(params)) return null;
  const search = searchParams
    ? campaignSearchFromEntries(searchParams.entries())
    : campaignSearchFromParams(params);
  return search ? `${SUV_LANDING_PATH}?${search}` : SUV_LANDING_PATH;
}

export function catalogPageParam(
  raw: string
): { ok: true; page: number; present: boolean } | { ok: false } {
  if (!raw) return { ok: true, page: 1, present: false };
  if (!/^[1-9]\d*$/.test(raw)) return { ok: false };
  return { ok: true, page: Number(raw), present: true };
}

function knownValue(value: string, options: string[]): boolean {
  const needle = value.toLowerCase();
  return options.some((option) => option.toLowerCase() === needle);
}

function filterValueExists(
  key: (typeof FILTER_KEYS)[number],
  value: string,
  models: ReturnType<typeof publishedModels>
): boolean {
  const options = catalogFilterOptions(models);
  if (key === 'marca') return knownValue(value, options.marcas);
  if (key === 'combustible') {
    return (
      knownValue(value, options.combustibles) ||
      filterModels(models, { combustible: value }).length > 0
    );
  }
  if (key === 'transmision') {
    return (
      knownValue(value, options.transmisiones) ||
      filterModels(models, { transmision: value }).length > 0
    );
  }
  if (key === 'segmento') return filterModels(models, { segmento: value }).length > 0;
  if (key === 'modelo') return filterModels(models, { modelo: value }).length > 0;
  if (key === 'sort') {
    return value === 'recientes' || value === 'marca-asc' || value === 'marca-desc' || value === 'precio';
  }
  return true;
}

export type CatalogRequest =
  | { status: 404 }
  | {
      status: 200;
      query: CatalogQuery;
      paginationOnly: boolean;
      hasFilters: boolean;
    };

export function resolveCatalogRequest(params: CatalogSearchParams): CatalogRequest {
  const models = publishedModels();
  const pageRaw = firstValue(params.page);
  const page = catalogPageParam(pageRaw);
  if (!page.ok) return { status: 404 };

  const sortRaw = firstValue(params.sort);
  if (sortRaw && !filterValueExists('sort', sortRaw, models)) return { status: 404 };

  for (const key of FILTER_KEYS) {
    if (key === 'sort' || key === 'search') continue;
    const value = firstValue(params[key]);
    if (value && !filterValueExists(key, value, models)) return { status: 404 };
  }

  const query = parseCatalogQuery({ ...params, page: String(page.page) });
  const filtered = filterModels(models, query);
  const totalPages = Math.max(1, Math.ceil(filtered.length / CARS_PER_PAGE));
  if (page.page > totalPages) return { status: 404 };

  const filterKeys = presentKnownKeys(params).filter((key) => key !== 'page');
  const hasFilters = filterKeys.length > 0;
  const paginationOnly = page.present && !hasFilters;
  return { status: 200, query: { ...query, page: page.page }, paginationOnly, hasFilters };
}

function catalogCanonicalPath(request: Extract<CatalogRequest, { status: 200 }>): string | null {
  if (request.hasFilters) return null;
  if (request.paginationOnly && request.query.page > 1) {
    return `/catalogo?page=${request.query.page}`;
  }
  return '/catalogo';
}

export function catalogMetadata(params: CatalogSearchParams): Metadata {
  const request = resolveCatalogRequest(params);
  const base: Metadata = {
    title: CATALOG_TITLE,
    description: CATALOG_DESCRIPTION,
    openGraph: {
      title: CATALOG_OG_TITLE,
      url: absoluteUrl('/catalogo'),
      images: ogImage(),
    },
  };

  if (request.status === 404) {
    return { ...base, robots: NOINDEX_FOLLOW };
  }

  if (request.hasFilters) {
    return { ...base, robots: NOINDEX_FOLLOW };
  }

  const canonical = catalogCanonicalPath(request);
  return {
    ...base,
    ...(canonical ? { alternates: { canonical: absoluteUrl(canonical) } } : {}),
  };
}

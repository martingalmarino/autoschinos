import fs from 'node:fs';
import path from 'node:path';
import { isIndexableModel, type CarModel } from '@/lib/models';

/** Criterio mensual de la home. Si no está o queda vacío, la home usa el orden anterior. */
export const HOME_EDITORIAL_FILE = path.join(
  process.cwd(),
  'src/data/editorial/home-destacados.json',
);

/** Slides que la home usaba antes del criterio mensual. */
export const FALLBACK_SLIDE_IDS = [
  'chery-tiggo-4-pro-2025',
  'byd-dolphin-mini-2025',
  'mg-3-2025',
  'haval-jolion-pro-hev-2025',
  'jetour-x50-2025',
  'kaiyi-x3-pro-2026',
] as const;

const BLOCKED_IDS = new Set([
  'foton-v9-2025',
  'mg-4-2025',
  'greatwall-wingle-7-2025',
  'dongfeng-captain-d-2025',
]);

const MOTIVOS = new Set(['vendido', 'lanzamiento', 'busqueda']);

export interface HomeFuente {
  nombre: string;
  url: string;
}

export interface HomeSlidePick {
  slug: string;
  posicion: number;
  unidades: number;
  fuente: HomeFuente;
}

export interface HomeDestacadoPick {
  slug: string;
  motivo: 'vendido' | 'lanzamiento' | 'busqueda';
}

export interface HomeEditorial {
  actualizado: string;
  periodo: string;
  regla: string;
  slider: HomeSlidePick[];
  destacados: HomeDestacadoPick[];
  fuentes: string[];
}

export function isHomeEligible(model: CarModel): boolean {
  if (!isIndexableModel(model) || BLOCKED_IDS.has(model.id)) return false;
  return !`${model.id} ${model.brand} ${model.nombre}`.toLowerCase().includes('jaecoo');
}

export function parseHomeEditorial(raw: string): HomeEditorial | null {
  try {
    const data = JSON.parse(raw) as Partial<HomeEditorial>;
    if (!data || !Array.isArray(data.slider) || !Array.isArray(data.destacados)) return null;
    if (data.slider.length === 0 && data.destacados.length === 0) return null;
    return data as HomeEditorial;
  } catch {
    return null;
  }
}

export function loadHomeEditorial(file = HOME_EDITORIAL_FILE): HomeEditorial | null {
  try {
    return parseHomeEditorial(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

function modelsById(models: CarModel[]): Map<string, CarModel> {
  return new Map(models.map((model) => [model.id, model]));
}

function eligibleBySlug(models: CarModel[], slugs: string[]): CarModel[] {
  const index = modelsById(models);
  const seen = new Set<string>();
  const picked: CarModel[] = [];
  for (const slug of slugs) {
    if (seen.has(slug)) continue;
    const model = index.get(slug);
    if (!model || !isHomeEligible(model)) continue;
    seen.add(slug);
    picked.push(model);
  }
  return picked;
}

export function selectHomeSlides(models: CarModel[], editorial: HomeEditorial | null): CarModel[] {
  const picked = editorial ? eligibleBySlug(models, editorial.slider.map((item) => item.slug)) : [];
  if (picked.length > 0) return picked;
  return eligibleBySlug(models, [...FALLBACK_SLIDE_IDS]);
}

/** Pone los destacados primeros. El resto conserva el orden de `publishedModels`. */
export function orderHomeFeatured(models: CarModel[], editorial: HomeEditorial | null): CarModel[] {
  const picked = editorial
    ? eligibleBySlug(models, editorial.destacados.map((item) => item.slug))
    : [];
  if (picked.length === 0) return models;
  const seen = new Set(picked.map((model) => model.id));
  return [...picked, ...models.filter((model) => !seen.has(model.id))];
}

export function editorialIssues(editorial: HomeEditorial, models: CarModel[]): string[] {
  const issues: string[] = [];
  const index = modelsById(models);
  const seen = new Set<string>();
  const entries = [
    ...editorial.slider.map((item) => item.slug),
    ...editorial.destacados.map((item) => item.slug),
  ];

  if (!editorial.actualizado || !editorial.periodo) issues.push('faltan actualizado o periodo');
  if (!Array.isArray(editorial.fuentes) || editorial.fuentes.length === 0) issues.push('faltan fuentes');
  if (editorial.slider.length === 0) issues.push('slider vacío');
  if (editorial.destacados.length === 0) issues.push('destacados vacíos');

  for (const item of editorial.slider) {
    if (!item.fuente?.nombre || !item.fuente?.url) issues.push(`fuente incompleta: ${item.slug}`);
    if (!Number.isInteger(item.unidades) || item.unidades < 0) issues.push(`unidades inválidas: ${item.slug}`);
    if (!Number.isInteger(item.posicion) || item.posicion < 1) issues.push(`posición inválida: ${item.slug}`);
  }
  for (const item of editorial.destacados) {
    if (!MOTIVOS.has(item.motivo)) issues.push(`motivo inválido: ${item.slug}`);
  }

  for (const slug of entries) {
    if (seen.has(slug)) issues.push(`repetido: ${slug}`);
    seen.add(slug);
    const model = index.get(slug);
    if (!model) issues.push(`inexistente: ${slug}`);
    else if (!isHomeEligible(model)) issues.push(`no elegible: ${slug}`);
  }

  return issues;
}

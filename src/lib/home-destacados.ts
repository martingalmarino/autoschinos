import fs from 'node:fs';
import path from 'node:path';
import { isIndexableModel, type CarModel } from '@/lib/models';

/** Criterio mensual de la home. Sin el archivo, el slider toma modelos elegibles que tengan recorte en /home/slider. */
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
const EXCLUSION_MOTIVOS = new Set(['discontinuado', 'en revisión', 'no promocionar']);
const FECHA = /^\d{2}\/\d{2}\/\d{4}$/;
const SLIDER_IMAGE = /^\/home\/slider\/[a-z0-9-]+\.(webp|png)$/;
const SLIDER_SIZE = 6;

export interface HomeFuente {
  nombre: string;
  url: string;
}

export interface HomeSlidePick {
  slug: string;
  posicion: number;
  unidades: number;
  fuente: HomeFuente;
  /** Recorte sin fondo, solo para el slider. La ficha conserva `imagen`. */
  imagenSlider?: string;
}

export interface HomeDestacadoPick {
  slug: string;
  motivo: 'vendido' | 'lanzamiento' | 'busqueda';
}

export interface HomeExcluido {
  slug: string;
  motivo: 'discontinuado' | 'en revisión' | 'no promocionar';
  fecha: string;
}

export interface HomeEditorial {
  actualizado: string;
  periodo: string;
  regla: string;
  slider: HomeSlidePick[];
  /** Siguientes chinos del mismo informe, por si un titular no tiene recorte. */
  reservaSlider?: HomeSlidePick[];
  destacados: HomeDestacadoPick[];
  excluidos: HomeExcluido[];
  fuentes: string[];
}

export function isHomeEligible(model: CarModel, excluded: ReadonlySet<string> = new Set()): boolean {
  if (!isIndexableModel(model) || BLOCKED_IDS.has(model.id) || excluded.has(model.id)) return false;
  const label = `${model.id} ${model.brand} ${model.nombre}`.toLowerCase();
  return !label.includes('jaecoo') && !label.includes('deepal');
}

function excludedIds(editorial: HomeEditorial | null): Set<string> {
  const list = editorial?.excluidos;
  if (!Array.isArray(list)) return new Set();
  return new Set(list.map((item) => item.slug));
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

function eligibleBySlug(models: CarModel[], slugs: string[], excluded: ReadonlySet<string>): CarModel[] {
  const index = modelsById(models);
  const seen = new Set<string>();
  const picked: CarModel[] = [];
  for (const slug of slugs) {
    if (seen.has(slug)) continue;
    const model = index.get(slug);
    if (!model || !isHomeEligible(model, excluded)) continue;
    seen.add(slug);
    picked.push(model);
  }
  return picked;
}

export function sliderImageFile(src: string, publicDir = path.join(process.cwd(), 'public')): string | null {
  if (!SLIDER_IMAGE.test(src) || src.includes('..')) return null;
  const file = path.join(publicDir, src.slice(1));
  if (!file.startsWith(publicDir + path.sep)) return null;
  return file;
}

/** Un slide sin recorte local no entra. La foto de la ficha no alcanza. */
export function hasSliderCutout(
  src: string | undefined,
  publicDir = path.join(process.cwd(), 'public'),
): boolean {
  if (!src) return false;
  const file = sliderImageFile(src, publicDir);
  return Boolean(file && fs.existsSync(file));
}

function conventionalCutout(slug: string, publicDir: string): string | undefined {
  for (const ext of ['webp', 'png'] as const) {
    const src = `/home/slider/${slug}.${ext}`;
    if (hasSliderCutout(src, publicDir)) return src;
  }
  return undefined;
}

function cutoutSrc(slug: string, imagenSlider: string | undefined, publicDir: string): string | undefined {
  if (hasSliderCutout(imagenSlider, publicDir)) return imagenSlider;
  return conventionalCutout(slug, publicDir);
}

function takeCutouts(
  picked: CarModel[],
  seen: Set<string>,
  models: CarModel[],
  items: { slug: string; imagenSlider?: string }[],
  excluded: ReadonlySet<string>,
  publicDir: string,
): void {
  const index = modelsById(models);
  for (const item of items) {
    if (picked.length >= SLIDER_SIZE) return;
    if (seen.has(item.slug)) continue;
    const src = cutoutSrc(item.slug, item.imagenSlider, publicDir);
    if (!src) continue;
    const model = index.get(item.slug);
    if (!model || !isHomeEligible(model, excluded)) continue;
    seen.add(item.slug);
    picked.push({ ...model, imagen: src });
  }
}

/**
 * Arma hasta 6 slides, solo con recortes de /home/slider.
 * Primero los más patentados del criterio, después la reserva y, si faltan,
 * cualquier otro modelo elegible del catálogo que tenga recorte.
 * Si no hay suficientes, devuelve menos. Si no hay ninguno, devuelve [].
 */
export function selectHomeSlides(
  models: CarModel[],
  editorial: HomeEditorial | null,
  publicDir = path.join(process.cwd(), 'public'),
): CarModel[] {
  const excluded = excludedIds(editorial);
  const seen = new Set<string>();
  const picked: CarModel[] = [];
  if (editorial) {
    takeCutouts(picked, seen, models, editorial.slider, excluded, publicDir);
    takeCutouts(picked, seen, models, editorial.reservaSlider ?? [], excluded, publicDir);
  }
  if (picked.length < SLIDER_SIZE) {
    takeCutouts(
      picked,
      seen,
      models,
      models.map((model) => ({ slug: model.id })),
      excluded,
      publicDir,
    );
  }
  return picked;
}

/** Pone los destacados primeros. El resto conserva el orden de `publishedModels`. */
export function orderHomeFeatured(models: CarModel[], editorial: HomeEditorial | null): CarModel[] {
  const picked = editorial
    ? eligibleBySlug(
        models,
        editorial.destacados.map((item) => item.slug),
        excludedIds(editorial),
      )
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
  if (!Array.isArray(editorial.excluidos) || editorial.excluidos.length === 0) {
    issues.push('faltan excluidos');
  } else {
    const excludedSeen = new Set<string>();
    for (const item of editorial.excluidos) {
      if (!item.slug) issues.push('excluido sin slug');
      if (item.slug && excludedSeen.has(item.slug)) issues.push(`excluido repetido: ${item.slug}`);
      if (item.slug) excludedSeen.add(item.slug);
      if (!EXCLUSION_MOTIVOS.has(item.motivo)) issues.push(`motivo de exclusión inválido: ${item.slug}`);
      if (!FECHA.test(item.fecha ?? '')) issues.push(`fecha de exclusión inválida: ${item.slug}`);
      if (item.slug && !index.has(item.slug)) issues.push(`excluido inexistente: ${item.slug}`);
    }
  }

  const excluded = excludedIds(editorial);

  for (const item of editorial.slider) {
    if (!item.fuente?.nombre || !item.fuente?.url) issues.push(`fuente incompleta: ${item.slug}`);
    if (!Number.isInteger(item.unidades) || item.unidades < 0) issues.push(`unidades inválidas: ${item.slug}`);
    if (!Number.isInteger(item.posicion) || item.posicion < 1) issues.push(`posición inválida: ${item.slug}`);
    if (!item.imagenSlider) issues.push(`sin imagen recortada: ${item.slug}`);
    else if (!hasSliderCutout(item.imagenSlider)) issues.push(`recorte inexistente: ${item.slug}`);
  }
  for (const item of editorial.reservaSlider ?? []) {
    if (!item.fuente?.nombre || !item.fuente?.url) issues.push(`fuente incompleta: ${item.slug}`);
    if (!Number.isInteger(item.unidades) || item.unidades < 0) issues.push(`unidades inválidas: ${item.slug}`);
    if (!Number.isInteger(item.posicion) || item.posicion < 1) issues.push(`posición inválida: ${item.slug}`);
    if (item.slug && !index.has(item.slug)) issues.push(`inexistente: ${item.slug}`);
    else if (item.slug && index.get(item.slug) && !isHomeEligible(index.get(item.slug)!, excluded)) {
      issues.push(`no elegible: ${item.slug}`);
    }
    if (item.imagenSlider && !hasSliderCutout(item.imagenSlider)) {
      issues.push(`recorte inexistente: ${item.slug}`);
    }
  }
  for (const item of editorial.destacados) {
    if (!MOTIVOS.has(item.motivo)) issues.push(`motivo inválido: ${item.slug}`);
  }

  for (const slug of entries) {
    if (seen.has(slug)) issues.push(`repetido: ${slug}`);
    seen.add(slug);
    if (excluded.has(slug)) issues.push(`excluido: ${slug}`);
    const model = index.get(slug);
    if (!model) issues.push(`inexistente: ${slug}`);
    else if (!isHomeEligible(model, excluded)) issues.push(`no elegible: ${slug}`);
  }

  return issues;
}

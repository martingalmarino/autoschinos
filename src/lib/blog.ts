import fs from 'node:fs';
import path from 'node:path';
import { inspectImageFile } from './blog-image-file';
import { getAllModels, getBrandNames } from './models';

/**
 * Artículos del blog. Cada nota es un JSON en src/data/blog/posts/{slug}.json.
 * Sin archivos, el blog queda vacío. No hay notas de ejemplo.
 *
 * Campos: slug, title, seoTitle opcional (el title de la pestaña, si no coincide con el H1),
 * shortTitle opcional (el teaser de la home, sin importes),
 * date (YYYY-MM-DD), publishAt opcional (YYYY-MM-DDTHH:mm:ss-03:00),
 * updated opcional (YYYY-MM-DD), description, category,
 * tags opcional (obligatorio desde 2027-01-01, hora de Córdoba: con publishAt, o con date si no hay publishAt; también si hay seoTitle nuevo o imágenes en el cuerpo),
 * previewOnly opcional (la nota solo se ve en /blog/preview/{slug}),
 * series? (precios-mensuales marca el relevamiento mensual; la home
 * enlaza siempre el de fecha más nueva),
 * image { src, alt, credit, width, height },
 * sources[{ title, url? }],
 * sections[{ heading, paragraphs[]?, blocks[]? }].
 * Un bloque es paragraph, subheading, list, table, keyfacts, callout, models o image.
 * paragraphs sigue siendo válido. Una sección nueva puede usar solo blocks.
 * seoTitle, shortTitle, author, series (precios-mensuales | radar | balance-anual) y updated son opcionales.
 * image.src es local, bajo /public/blog/{slug}/, y el archivo tiene que existir.
 * El nombre del archivo tiene que coincidir con el slug.
 */
const POSTS_DIR = path.join(process.cwd(), 'src/data/blog/posts');

/** Serie del relevamiento mensual de precios. Un post de un solo modelo no entra. */
export const MONTHLY_PRICES_SERIES = 'precios-mensuales';

export interface BlogSource {
  title: string;
  url?: string;
}

export interface BlogParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface BlogSubheadingBlock {
  type: 'subheading';
  text: string;
}

export interface BlogListBlock {
  type: 'list';
  items: string[];
}

export interface BlogTableBlock {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface BlogKeyFact {
  label: string;
  value: string;
}

export interface BlogKeyFactsBlock {
  type: 'keyfacts';
  title?: string;
  items: BlogKeyFact[];
}

export interface BlogCalloutBlock {
  type: 'callout';
  title?: string;
  text: string;
}

export interface BlogModelRef {
  brand: string;
  model: string;
}

export interface BlogModelsBlock {
  type: 'models';
  title?: string;
  items: BlogModelRef[];
}

export interface BlogImageBlock {
  type: 'image';
  src: string;
  alt: string;
  credit: string;
  creditUrl?: string;
  width: number;
  height: number;
}

export type BlogBlock =
  | BlogParagraphBlock
  | BlogSubheadingBlock
  | BlogListBlock
  | BlogTableBlock
  | BlogKeyFactsBlock
  | BlogCalloutBlock
  | BlogModelsBlock
  | BlogImageBlock;

export const BLOG_SERIES = [MONTHLY_PRICES_SERIES, 'radar', 'balance-anual'] as const;
export type BlogSeries = (typeof BLOG_SERIES)[number];

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  blocks: BlogBlock[];
}

export interface BlogImage {
  src: string;
  alt: string;
  credit: string;
  width: number;
  height: number;
}

export const DEFAULT_AUTHOR = 'Redacción Autoschinos';
export const AUTHOR_ORG = 'Autoschinos';
export const MIN_COVER_WIDTH = 1200;
export const MIN_BODY_IMAGE_WIDTH = 1200;
export const MAX_BODY_IMAGE_BYTES = 250 * 1024;
export const MAX_BODY_IMAGES = 3;
export const SEO_TITLE_MIN = 60;
export const SEO_TITLE_MAX = 65;
export const H1_TITLE_MAX = 80;
export const MIN_TAGS = 3;
/** Desde esta fecha editorial rigen seoTitle, tags e imágenes en el cuerpo. */
export const NEW_POST_RULES_FROM = '2027-01-01';
/** Desde este instante, seoTitle, 3 tags e imágenes del cuerpo son obligatorios. */
export const NEW_POST_RULES_AT = '2027-01-01T00:00:00-03:00';

export interface BlogPost {
  slug: string;
  title: string;
  /** Title de metadata. Si no está, la metadata usa `title`, que también es el H1. */
  seoTitle?: string;
  /** Título del teaser de la home, sin importes. Si no está, la home usa `title`. */
  shortTitle?: string;
  date: string;
  /**
   * Instante en que la nota entra al sitio, hora de Argentina.
   * Si no está, se publica con el build. El día coincide con `date`.
   */
  publishAt?: string;
  /** Fecha editorial de un cambio de contenido. Si no está, no hubo actualización. */
  updated?: string;
  description: string;
  category: string;
  /** Marca, modelo y tema u organismo. */
  tags?: string[];
  /**
   * Si es true, el loader la saca de listados, sitemap, categorías, tags,
   * related y conteos. Solo `/blog/preview/{slug}` la muestra, y esa ruta
   * no existe en producción.
   */
  previewOnly?: boolean;
  image: BlogImage;
  sources: BlogSource[];
  sections: BlogSection[];
  author?: string;
  series?: BlogSeries;
  relatedModels?: string[];
}

/** La home no muestra importes. La bajada del post sí puede traer el precio. */
export function homeTeaserDescription(description: string): string {
  return description
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => !/US\$|\bUSD\b/.test(sentence))
    .join(' ');
}

/** Lo que pinta una tarjeta del teaser. Sin el título completo ni el resto de la nota. */
export interface HomeTeaserPost {
  slug: string;
  title: string;
  shortTitle?: string;
  description: string;
  category: string;
  date: string;
  image: Pick<BlogImage, 'src' | 'alt'>;
}

/** Cuántas notas muestra el teaser de la home. */
export const HOME_TEASER_LIMIT = 3;

export function homeTeaserTitle(post: Pick<BlogPost, 'title' | 'shortTitle'>): string {
  return post.shortTitle ?? post.title;
}

export function postSeoTitle(post: Pick<BlogPost, 'title' | 'seoTitle'>): string {
  return post.seoTitle ?? post.title;
}

export function toHomeTeaserPosts(posts: readonly BlogPost[]): HomeTeaserPost[] {
  return posts.map((post) => ({
    slug: post.slug,
    title: homeTeaserTitle(post),
    description: homeTeaserDescription(post.description),
    category: post.category,
    date: post.date,
    image: { src: post.image.src, alt: post.image.alt },
  }));
}

export function homeTeaserPosts(posts: readonly BlogPost[]): HomeTeaserPost[] {
  return toHomeTeaserPosts(posts).slice(0, HOME_TEASER_LIMIT);
}

/** Mediodía en Argentina, para que el día calendario no cambie al pasar a UTC. */
export function editorialDateTime(date: string): string {
  return `${date}T12:00:00-03:00`;
}

/** Hora de publicación. Con `publishAt`, ese instante; si no, el mediodía del día editorial. */
export function postPublishedDateTime(post: Pick<BlogPost, 'date' | 'publishAt'>): string {
  return post.publishAt ?? editorialDateTime(post.date);
}

export function postModifiedDate(post: Pick<BlogPost, 'date' | 'updated'>): string {
  return post.updated ?? post.date;
}

/** `dateModified` no puede quedar antes de la publicación. */
export function postModifiedDateTime(post: Pick<BlogPost, 'date' | 'updated' | 'publishAt'>): string {
  if (!post.updated) return postPublishedDateTime(post);
  const updatedAt = editorialDateTime(post.updated);
  const publishedAt = postPublishedDateTime(post);
  return updatedAt > publishedAt ? updatedAt : publishedAt;
}

/**
 * Reloj de las notas. `BLOG_AS_OF` (ISO 8601) fija el instante en local y en los tests:
 * el repo no tiene borradores ni un preview público de notas programadas.
 */
export function blogNow(): number {
  const raw = process.env.BLOG_AS_OF;
  if (!raw) return Date.now();
  const parsed = Date.parse(raw);
  if (Number.isNaN(parsed)) throw new Error(`BLOG_AS_OF inválido: ${raw}`);
  return parsed;
}

export function isPostLive(post: Pick<BlogPost, 'publishAt' | 'previewOnly'>, now = blogNow()): boolean {
  if (post.previewOnly) return false;
  if (!post.publishAt) return true;
  return Date.parse(post.publishAt) <= now;
}

export function charLength(value: string): number {
  return [...value.normalize('NFC')].length;
}

export function bodyImagesOf(post: Pick<BlogPost, 'sections'>): BlogImageBlock[] {
  return post.sections.flatMap((section) =>
    section.blocks.filter((block): block is BlogImageBlock => block.type === 'image')
  );
}

export function usesNewPostRules(
  post: Pick<BlogPost, 'date' | 'publishAt' | 'previewOnly' | 'tags' | 'sections'>
): boolean {
  if (post.previewOnly) return true;
  if (post.date >= NEW_POST_RULES_FROM) return true;
  if (post.publishAt && post.publishAt.slice(0, 10) >= NEW_POST_RULES_FROM) return true;
  if (post.tags && post.tags.length > 0) return true;
  if (bodyImagesOf(post).length > 0) return true;
  return false;
}

const SPANISH_ALT =
  /[áéíóúñüÁÉÍÓÚÑÜ]|\b(el|la|los|las|un|una|unos|unas|de|del|en|con|por|para|visto|vista|frente|costado|sobre|desde|hacia)\b/i;

export function assertSpanishAlt(alt: string, file: string, field: string): void {
  if (!alt.trim()) throw new Error(`${file}: falta ${field}`);
  if (!SPANISH_ALT.test(alt)) {
    throw new Error(`${file}: ${field} tiene que estar en español`);
  }
}

const PUBLISH_AT = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})-03:00$/;

function parsePublishAt(value: unknown, date: string, file: string): string | undefined {
  if (value == null) return undefined;
  const raw = requiredString(value, 'publishAt', file);
  const match = raw.match(PUBLISH_AT);
  if (!match) throw new Error(`${file}: publishAt tiene que ser YYYY-MM-DDTHH:mm:ss-03:00`);
  const [, day, hh, mm, ss] = match;
  parseIsoDate(day, 'publishAt', file);
  if (Number(hh) > 23 || Number(mm) > 59 || Number(ss) > 59) {
    throw new Error(`${file}: publishAt no es una hora válida`);
  }
  if (day !== date) throw new Error(`${file}: publishAt tiene que caer en date`);
  if (Number.isNaN(Date.parse(raw))) throw new Error(`${file}: publishAt inválido`);
  return raw;
}

function parseIsoDate(value: unknown, field: string, file: string): string {
  const date = requiredString(value, field, file);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    throw new Error(`${file}: ${field} tiene que ser YYYY-MM-DD`);
  }
  const [year, month, day] = date.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (utc.toISOString().slice(0, 10) !== date) {
    throw new Error(`${file}: ${field} no es un día válido`);
  }
  return date;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown, field: string, file: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${file}: falta ${field}`);
  }
  return value.trim();
}

function requiredPositiveInt(value: unknown, field: string, file: string): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
    throw new Error(`${file}: falta ${field}`);
  }
  return value;
}

function parseImage(raw: unknown, file: string, slug: string): BlogImage {
  if (!isRecord(raw)) throw new Error(`${file}: falta image`);
  const src = requiredString(raw.src, 'image.src', file);
  const folder = `/blog/${slug}/`;
  if (
    !src.startsWith(folder) ||
    src.includes('..') ||
    !/^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*\.(webp|jpe?g)$/.test(src)
  ) {
    throw new Error(`${file}: image.src tiene que estar en ${folder}`);
  }
  const width = requiredPositiveInt(raw.width, 'image.width', file);
  if (width < MIN_COVER_WIDTH) {
    throw new Error(`${file}: image.width tiene que ser de al menos ${MIN_COVER_WIDTH} px`);
  }
  return {
    src,
    alt: requiredString(raw.alt, 'image.alt', file),
    credit: requiredString(raw.credit, 'image.credit', file),
    width,
    height: requiredPositiveInt(raw.height, 'image.height', file),
  };
}

export function publishedImagePath(src: string): string {
  const relative = src.replace(/^\/+/, '');
  if (!relative || relative.split('/').includes('..')) {
    throw new Error(`image.src inválida: ${src}`);
  }
  return path.join(process.cwd(), 'public', relative);
}

export function assertPublishedImage(post: Pick<BlogPost, 'image'>, file: string): void {
  const filePath = publishedImagePath(post.image.src);
  if (!fs.existsSync(filePath)) {
    throw new Error(`${file}: no existe public${post.image.src}`);
  }
}

export function assertPublishedBodyImages(post: Pick<BlogPost, 'slug' | 'sections'>, file: string): void {
  const images = bodyImagesOf(post);
  if (images.length > MAX_BODY_IMAGES) {
    throw new Error(`${file}: como máximo ${MAX_BODY_IMAGES} imágenes en el cuerpo`);
  }
  for (const image of images) {
    const filePath = publishedImagePath(image.src);
    if (!fs.existsSync(filePath)) {
      throw new Error(`${file}: no existe public${image.src}`);
    }
    const info = inspectImageFile(filePath);
    if (info.width < MIN_BODY_IMAGE_WIDTH) {
      throw new Error(`${file}: ${image.src} tiene que medir al menos ${MIN_BODY_IMAGE_WIDTH} px de ancho`);
    }
    if (info.bytes >= MAX_BODY_IMAGE_BYTES) {
      throw new Error(`${file}: ${image.src} tiene que pesar menos de 250 KB`);
    }
    if (info.width !== image.width || info.height !== image.height) {
      throw new Error(`${file}: ${image.src} no coincide con width/height del JSON`);
    }
  }
}

function parseStringList(value: unknown, file: string, field: string): string[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${file}: ${field} vacío`);
  }
  return value.map((item, index) => requiredString(item, `${field}[${index}]`, file));
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function optionalString(value: unknown, field: string, file: string): string | undefined {
  if (value == null) return undefined;
  return requiredString(value, field, file);
}

function parseKeyFacts(raw: Record<string, unknown>, file: string, where: string): BlogKeyFactsBlock {
  if (!Array.isArray(raw.items) || raw.items.length === 0) {
    throw new Error(`${file}: ${where}.items vacío`);
  }
  const items = raw.items.map((item, index) => {
    if (!isRecord(item)) throw new Error(`${file}: ${where}.items[${index}] inválido`);
    return {
      label: requiredString(item.label, `${where}.items[${index}].label`, file),
      value: requiredString(item.value, `${where}.items[${index}].value`, file),
    };
  });
  return {
    type: 'keyfacts',
    title: optionalString(raw.title, `${where}.title`, file),
    items,
  };
}

function parseModels(raw: Record<string, unknown>, file: string, where: string): BlogModelsBlock {
  if (!Array.isArray(raw.items) || raw.items.length === 0) {
    throw new Error(`${file}: ${where}.items vacío`);
  }
  const items = raw.items.map((item, index) => {
    if (!isRecord(item)) throw new Error(`${file}: ${where}.items[${index}] inválido`);
    const brand = requiredString(item.brand, `${where}.items[${index}].brand`, file);
    const model = requiredString(item.model, `${where}.items[${index}].model`, file);
    if (!SLUG.test(brand) || !SLUG.test(model)) {
      throw new Error(`${file}: ${where}.items[${index}] tiene que usar el slug de la ficha`);
    }
    return { brand, model };
  });
  return {
    type: 'models',
    title: optionalString(raw.title, `${where}.title`, file),
    items,
  };
}

function parseRelatedModels(raw: unknown, file: string): string[] | undefined {
  if (raw == null) return undefined;
  if (!Array.isArray(raw)) throw new Error(`${file}: relatedModels inválido`);
  const seen = new Set<string>();
  return raw.map((item, index) => {
    const id = requiredString(item, `relatedModels[${index}]`, file);
    if (!SLUG.test(id)) throw new Error(`${file}: relatedModels[${index}] inválido`);
    if (seen.has(id)) throw new Error(`${file}: relatedModels[${index}] repetido`);
    seen.add(id);
    return id;
  });
}

function parseImageBlock(raw: Record<string, unknown>, file: string, where: string, slug: string): BlogImageBlock {
  const src = requiredString(raw.src, `${where}.src`, file);
  const folder = `/blog/${slug}/`;
  if (
    !src.startsWith(folder) ||
    src.includes('..') ||
    !/^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*\.(webp|jpe?g)$/.test(src)
  ) {
    throw new Error(`${file}: ${where}.src tiene que estar en ${folder}`);
  }
  const width = requiredPositiveInt(raw.width, `${where}.width`, file);
  if (width < MIN_BODY_IMAGE_WIDTH) {
    throw new Error(`${file}: ${where}.width tiene que ser de al menos ${MIN_BODY_IMAGE_WIDTH} px`);
  }
  const alt = requiredString(raw.alt, `${where}.alt`, file);
  assertSpanishAlt(alt, file, `${where}.alt`);
  const credit = requiredString(raw.credit, `${where}.credit`, file);
  const creditUrl = optionalString(raw.creditUrl, `${where}.creditUrl`, file);
  if (creditUrl && !/^https?:\/\//i.test(creditUrl) && !(creditUrl.startsWith('/') && !creditUrl.startsWith('//'))) {
    throw new Error(`${file}: ${where}.creditUrl inválida`);
  }
  return {
    type: 'image',
    src,
    alt,
    credit,
    ...(creditUrl ? { creditUrl } : {}),
    width,
    height: requiredPositiveInt(raw.height, `${where}.height`, file),
  };
}

function parseBlock(raw: unknown, file: string, where: string, slug: string): BlogBlock {
  if (!isRecord(raw)) throw new Error(`${file}: ${where} inválido`);
  const type = requiredString(raw.type, `${where}.type`, file);
  if (type === 'paragraph' || type === 'subheading') {
    return { type, text: requiredString(raw.text, `${where}.text`, file) };
  }
  if (type === 'list') {
    return { type, items: parseStringList(raw.items, file, `${where}.items`) };
  }
  if (type === 'table') {
    const headers = parseStringList(raw.headers, file, `${where}.headers`);
    if (!Array.isArray(raw.rows) || raw.rows.length === 0) {
      throw new Error(`${file}: ${where}.rows vacío`);
    }
    const rows = raw.rows.map((row, rowIndex) => {
      if (!Array.isArray(row) || row.length !== headers.length) {
        throw new Error(`${file}: ${where}.rows[${rowIndex}] no coincide con headers`);
      }
      return row.map((cell, cellIndex) =>
        requiredString(cell, `${where}.rows[${rowIndex}][${cellIndex}]`, file)
      );
    });
    return {
      type,
      headers,
      rows,
      caption: raw.caption == null ? undefined : requiredString(raw.caption, `${where}.caption`, file),
      note: raw.note == null ? undefined : requiredString(raw.note, `${where}.note`, file),
    };
  }
  if (type === 'keyfacts') return parseKeyFacts(raw, file, where);
  if (type === 'callout') {
    return {
      type,
      title: optionalString(raw.title, `${where}.title`, file),
      text: requiredString(raw.text, `${where}.text`, file),
    };
  }
  if (type === 'models') return parseModels(raw, file, where);
  if (type === 'image') return parseImageBlock(raw, file, where, slug);
  throw new Error(`${file}: ${where}.type inválido`);
}

function parseSection(raw: unknown, file: string, index: number, slug: string): BlogSection {
  if (!isRecord(raw)) throw new Error(`${file}: sections[${index}] inválida`);
  const heading = requiredString(raw.heading, `sections[${index}].heading`, file);
  const hasParagraphs = raw.paragraphs != null;
  const hasBlocks = raw.blocks != null;
  if (!hasParagraphs && !hasBlocks) {
    throw new Error(`${file}: sections[${index}] sin paragraphs ni blocks`);
  }
  const paragraphs = hasParagraphs
    ? parseStringList(raw.paragraphs, file, `sections[${index}].paragraphs`)
    : [];
  const blocks = parseBlocks(hasBlocks ? raw.blocks : [], file, index, slug);
  if (paragraphs.length === 0 && blocks.length === 0) {
    throw new Error(`${file}: sections[${index}] sin paragraphs ni blocks`);
  }
  return { heading, paragraphs, blocks };
}

function parseBlocks(raw: unknown, file: string, index: number, slug: string): BlogBlock[] {
  if (!Array.isArray(raw)) throw new Error(`${file}: sections[${index}].blocks inválido`);
  return raw.map((block, blockIndex) => parseBlock(block, file, `sections[${index}].blocks[${blockIndex}]`, slug));
}

function parseTags(raw: unknown, file: string): string[] | undefined {
  if (raw == null) return undefined;
  if (!Array.isArray(raw)) throw new Error(`${file}: tags inválido`);
  const seen = new Set<string>();
  return raw.map((item, index) => {
    const tag = requiredString(item, `tags[${index}]`, file);
    const key = tag.toLocaleLowerCase('es');
    if (seen.has(key)) throw new Error(`${file}: tags[${index}] repetido`);
    seen.add(key);
    return tag;
  });
}

function catalogBrandAndModelNames(): string[] {
  const names = new Set<string>();
  for (const brand of getBrandNames()) names.add(brand);
  for (const model of getAllModels()) names.add(model.nombre);
  return [...names];
}

function seoTitleStartsWithCatalogBrandOrModel(seoTitle: string): boolean {
  const title = seoTitle.normalize('NFC').toLocaleLowerCase('es');
  return catalogBrandAndModelNames().some((name) =>
    title.startsWith(name.normalize('NFC').toLocaleLowerCase('es'))
  );
}

export function requiresJanuaryPostFields(post: Pick<BlogPost, 'date' | 'publishAt'>): boolean {
  if (post.publishAt) return Date.parse(post.publishAt) >= Date.parse(NEW_POST_RULES_AT);
  return post.date >= NEW_POST_RULES_FROM;
}

function isMonthlyPricesPost(post: Pick<BlogPost, 'category' | 'series'>): boolean {
  return post.category === 'Precios' && post.series === MONTHLY_PRICES_SERIES;
}

/** seoTitle fijo de un relevamiento mensual: «Precios de autos chinos en Argentina, {mes} {año}». */
export function monthlyPricesSeoTitle(date: string): string {
  const [year, month] = date.split('-').map(Number);
  const monthName = new Intl.DateTimeFormat('es-AR', {
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
  return `Precios de autos chinos en Argentina, ${monthName} ${year}`;
}

function assertSeoTitle(post: BlogPost, file: string): void {
  const seoTitle = post.seoTitle;
  if (!seoTitle) return;
  if (isMonthlyPricesPost(post)) {
    const expected = monthlyPricesSeoTitle(post.date);
    if (seoTitle !== expected) {
      throw new Error(`${file}: seoTitle de un post mensual de precios tiene que ser «${expected}»`);
    }
    return;
  }
  const length = charLength(seoTitle);
  if (length < SEO_TITLE_MIN || length > SEO_TITLE_MAX) {
    throw new Error(
      `${file}: seoTitle tiene que tener entre ${SEO_TITLE_MIN} y ${SEO_TITLE_MAX} caracteres, sin contar « | autoschinos.ar»`
    );
  }
  if (!seoTitleStartsWithCatalogBrandOrModel(seoTitle)) {
    throw new Error(`${file}: seoTitle tiene que empezar por una marca o un modelo del catálogo`);
  }
}

function assertNewPostRules(post: BlogPost, file: string): void {
  const images = bodyImagesOf(post);
  if (requiresJanuaryPostFields(post)) {
    if (charLength(post.title) > H1_TITLE_MAX) {
      throw new Error(`${file}: title (H1) tiene que tener como máximo ${H1_TITLE_MAX} caracteres`);
    }
    if (!post.seoTitle) throw new Error(`${file}: falta seoTitle`);
    assertSeoTitle(post, file);
    if (!post.tags || post.tags.length < MIN_TAGS) {
      throw new Error(`${file}: tags tiene que tener al menos ${MIN_TAGS} ítems`);
    }
    if (images.length < 1 || images.length > MAX_BODY_IMAGES) {
      throw new Error(`${file}: el cuerpo tiene que tener entre 1 y ${MAX_BODY_IMAGES} imágenes`);
    }
    return;
  }

  if (!usesNewPostRules(post)) return;
  if (charLength(post.title) > H1_TITLE_MAX) {
    throw new Error(`${file}: title (H1) tiene que tener como máximo ${H1_TITLE_MAX} caracteres`);
  }
  if (images.length > MAX_BODY_IMAGES) {
    throw new Error(`${file}: como máximo ${MAX_BODY_IMAGES} imágenes en el cuerpo`);
  }
  const needsTags =
    Boolean(post.seoTitle) || images.length > 0 || post.date >= NEW_POST_RULES_FROM || Boolean(post.previewOnly);
  if (needsTags && (!post.tags || post.tags.length < MIN_TAGS)) {
    throw new Error(`${file}: tags tiene que tener al menos ${MIN_TAGS} ítems`);
  }
  if (post.seoTitle) assertSeoTitle(post, file);
}

export function parsePost(raw: unknown, file: string): BlogPost {
  if (!isRecord(raw)) throw new Error(`${file}: el artículo tiene que ser un objeto`);

  const slug = requiredString(raw.slug, 'slug', file);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${file}: slug inválido`);
  }

  const date = parseIsoDate(raw.date, 'date', file);
  const publishAt = parsePublishAt(raw.publishAt, date, file);
  const updated = raw.updated == null ? undefined : parseIsoDate(raw.updated, 'updated', file);
  if (updated && updated < date) {
    throw new Error(`${file}: updated no puede ser anterior a date`);
  }
  const author = optionalString(raw.author, 'author', file);
  const seriesValue = optionalString(raw.series, 'series', file);
  if (seriesValue && !BLOG_SERIES.includes(seriesValue as BlogSeries)) {
    throw new Error(`${file}: series inválida`);
  }
  const series = seriesValue as BlogSeries | undefined;
  const relatedModels = parseRelatedModels(raw.relatedModels, file);

  if (!Array.isArray(raw.sources)) throw new Error(`${file}: falta sources`);
  const sources = raw.sources.map((source, index) => {
    if (!isRecord(source)) throw new Error(`${file}: sources[${index}] inválida`);
    const title = requiredString(source.title, `sources[${index}].title`, file);
    const url = source.url == null ? undefined : requiredString(source.url, `sources[${index}].url`, file);
    if (url && !/^https?:\/\//i.test(url)) throw new Error(`${file}: sources[${index}].url inválida`);
    return { title, url };
  });

  if (!Array.isArray(raw.sections) || raw.sections.length === 0) {
    throw new Error(`${file}: falta sections`);
  }
  const sections = raw.sections.map((section, index) => parseSection(section, file, index, slug));

  const postTitle = requiredString(raw.title, 'title', file);
  const seoTitle = optionalString(raw.seoTitle, 'seoTitle', file);
  const shortTitle = optionalString(raw.shortTitle, 'shortTitle', file);
  const tags = parseTags(raw.tags, file);
  if (raw.previewOnly != null && raw.previewOnly !== true && raw.previewOnly !== false) {
    throw new Error(`${file}: previewOnly tiene que ser true o false`);
  }
  const previewOnly = raw.previewOnly === true;

  const post: BlogPost = {
    slug,
    title: postTitle,
    ...(seoTitle ? { seoTitle } : {}),
    ...(shortTitle ? { shortTitle } : {}),
    date,
    publishAt,
    updated,
    description: requiredString(raw.description, 'description', file),
    category: requiredString(raw.category, 'category', file),
    ...(tags ? { tags } : {}),
    ...(previewOnly ? { previewOnly: true } : {}),
    image: parseImage(raw.image, file, slug),
    sources,
    sections,
    author,
    series,
    relatedModels,
  };
  assertNewPostRules(post, file);
  return post;
}

function readPosts(): BlogPost[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith('.json'))
    .sort();

  const posts = files.map((name) => {
    const raw = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, name), 'utf8')) as unknown;
    const post = parsePost(raw, name);
    if (name !== `${post.slug}.json`) {
      throw new Error(`${name}: el archivo tiene que llamarse ${post.slug}.json`);
    }
    assertPublishedImage(post, name);
    assertPublishedBodyImages(post, name);
    return post;
  });

  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) throw new Error(`slug repetido: ${post.slug}`);
    seen.add(post.slug);
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'es'));
}

function listedPosts(): BlogPost[] {
  return readPosts().filter((post) => post.previewOnly !== true);
}

/** Todas las notas del disco, también las que todavía no llegaron a su hora. Sin las de previewOnly. */
export function getAllPosts(): BlogPost[] {
  return listedPosts();
}

/** Notas visibles en `now`. Sin argumento, usa el reloj real o `BLOG_AS_OF`. */
export function getPosts(now: number = blogNow()): BlogPost[] {
  return listedPosts().filter((post) => isPostLive(post, now));
}

export function hasPendingPosts(now: number = blogNow()): boolean {
  return listedPosts().some((post) => post.publishAt != null && Date.parse(post.publishAt) > now);
}

export function getPostBySlug(slug: string, now: number = blogNow()): BlogPost | undefined {
  return getPosts(now).find((post) => post.slug === slug);
}

/** Nota para `/blog/preview/{slug}`: incluye previewOnly y, si no, respeta el reloj del preview. */
export function getPostForPreview(slug: string, now: number): BlogPost | undefined {
  const post = readPosts().find((item) => item.slug === slug);
  if (!post) return undefined;
  if (post.previewOnly) return post;
  return isPostLive(post, now) ? post : undefined;
}

export function getPreviewOnlyPosts(): BlogPost[] {
  return readPosts().filter((post) => post.previewOnly === true);
}

/** El relevamiento mensual más nuevo. La categoría Precios también cubre notas de un solo modelo. */
export function latestMonthlyPricesPost(posts: BlogPost[]): BlogPost | undefined {
  return [...posts]
    .filter((post) => post.series === MONTHLY_PRICES_SERIES)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'es'))[0];
}

export function monthlyPricesLinkText(post: BlogPost): string {
  const [year, month] = post.date.split('-').map(Number);
  const monthName = new Intl.DateTimeFormat('es-AR', {
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
  return `Precios de autos chinos en Argentina: lista actualizada de ${monthName} ${year}`;
}

export function formatPostDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

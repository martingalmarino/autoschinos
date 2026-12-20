import fs from 'node:fs';
import path from 'node:path';

/**
 * Artículos del blog. Cada nota es un JSON en src/data/blog/posts/{slug}.json.
 * Sin archivos, el blog queda vacío. No hay notas de ejemplo.
 *
 * Campos: slug, title, seoTitle opcional (el title de la pestaña, si no coincide con el H1),
 * shortTitle opcional (el teaser de la home, sin importes),
 * date (YYYY-MM-DD), publishAt opcional (YYYY-MM-DDTHH:mm:ss-03:00),
 * updated opcional (YYYY-MM-DD), description, category,
 * series? (precios-mensuales marca el relevamiento mensual; la home
 * enlaza siempre el de fecha más nueva),
 * image { src, alt, credit, width, height },
 * sources[{ title, url? }],
 * sections[{ heading, paragraphs[]?, blocks[]? }].
 * Un bloque es paragraph, subheading, list, table, keyfacts, callout o models.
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

export type BlogBlock =
  | BlogParagraphBlock
  | BlogSubheadingBlock
  | BlogListBlock
  | BlogTableBlock
  | BlogKeyFactsBlock
  | BlogCalloutBlock
  | BlogModelsBlock;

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

export function isPostLive(post: Pick<BlogPost, 'publishAt'>, now = blogNow()): boolean {
  if (!post.publishAt) return true;
  return Date.parse(post.publishAt) <= now;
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

function parseBlock(raw: unknown, file: string, where: string): BlogBlock {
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
  throw new Error(`${file}: ${where}.type inválido`);
}

function parseSection(raw: unknown, file: string, index: number): BlogSection {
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
  const blocks = parseBlocks(hasBlocks ? raw.blocks : [], file, index);
  if (paragraphs.length === 0 && blocks.length === 0) {
    throw new Error(`${file}: sections[${index}] sin paragraphs ni blocks`);
  }
  return { heading, paragraphs, blocks };
}

function parseBlocks(raw: unknown, file: string, index: number): BlogBlock[] {
  if (!Array.isArray(raw)) throw new Error(`${file}: sections[${index}].blocks inválido`);
  return raw.map((block, blockIndex) => parseBlock(block, file, `sections[${index}].blocks[${blockIndex}]`));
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
  const sections = raw.sections.map((section, index) => parseSection(section, file, index));

  const postTitle = requiredString(raw.title, 'title', file);
  const seoTitle = optionalString(raw.seoTitle, 'seoTitle', file);
  const shortTitle = optionalString(raw.shortTitle, 'shortTitle', file);

  return {
    slug,
    title: postTitle,
    ...(seoTitle ? { seoTitle } : {}),
    ...(shortTitle ? { shortTitle } : {}),
    date,
    publishAt,
    updated,
    description: requiredString(raw.description, 'description', file),
    category: requiredString(raw.category, 'category', file),
    image: parseImage(raw.image, file, slug),
    sources,
    sections,
    author,
    series,
    relatedModels,
  };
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
    return post;
  });

  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.slug)) throw new Error(`slug repetido: ${post.slug}`);
    seen.add(post.slug);
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'es'));
}

/** Todas las notas del disco, también las que todavía no llegaron a su hora. */
export function getAllPosts(): BlogPost[] {
  return readPosts();
}

/** Notas visibles en `now`. Sin argumento, usa el reloj real o `BLOG_AS_OF`. */
export function getPosts(now: number = blogNow()): BlogPost[] {
  return readPosts().filter((post) => isPostLive(post, now));
}

export function hasPendingPosts(now: number = blogNow()): boolean {
  return readPosts().some((post) => post.publishAt != null && Date.parse(post.publishAt) > now);
}

export function getPostBySlug(slug: string, now: number = blogNow()): BlogPost | undefined {
  return getPosts(now).find((post) => post.slug === slug);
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

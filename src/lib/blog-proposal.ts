import type { Metadata } from 'next';
import type { BreadcrumbItem } from '@/components/Breadcrumbs';
import {
  BLOG_SERIES,
  DEFAULT_AUTHOR,
  type BlogBlock,
  type BlogCalloutBlock,
  type BlogImage,
  type BlogKeyFactsBlock,
  type BlogPost,
  type BlogSection,
  type BlogSeries,
  blogNow,
  getPostBySlug,
  getPosts,
} from '@/lib/blog';
import { linkifyParagraph } from '@/lib/blog-links';
import { modelPath, slugify, type CarModel } from '@/lib/catalog';
import { blogPostingJsonLd, breadcrumbJsonLd } from '@/lib/json-ld';
import { getAllModels, getModelBySlugs } from '@/lib/models';
import { absoluteUrl, ogImage, pageTitle } from '@/lib/site';
import {
  BLOG_INDEX_DESCRIPTION,
  BLOG_INDEX_H1,
  BLOG_INDEX_INTRO,
  BLOG_INDEX_TITLE,
  categoryIntro,
  categoryIsIndexable,
  priceMonthLinks,
  tagGroups,
  tagIntro,
  tagIsIndexable,
} from '@/lib/blog-seo';

export const PAGE_SIZE = 3;
export const AUTHOR_NAME = DEFAULT_AUTHOR;
export { BLOG_INDEX_H1, BLOG_INDEX_INTRO, BLOG_INDEX_TITLE, categoryIsIndexable };

export const SERIES_LABEL: Record<BlogSeries, string> = {
  'precios-mensuales': 'Precios del mes',
  radar: 'Radar de novedades',
  'balance-anual': 'Balance anual',
};

/**
 * La nota de noviembre no tiene `series` en el JSON publicado.
 * El preview se lo asigna para mostrar el chip del formato, sin tocar /blog.
 */
const SERIES_PREVIEW: Record<string, BlogSeries> = {
  'precios-autos-chinos-argentina-noviembre-2026': 'precios-mensuales',
};

const LEAD_PREVIEW: Record<string, { keyfacts?: BlogKeyFactsBlock; callout?: BlogCalloutBlock }> = {
  'renault-geely-distribuidor-oficial-argentina': {
    keyfacts: {
      type: 'keyfacts',
      title: 'Datos clave',
      items: [
        { label: 'Anuncio', value: '17 de noviembre de 2026' },
        { label: 'Distribuidor anunciado', value: 'Renault Argentina' },
        { label: 'Alcance', value: 'Vehículos de nuevas energías de Geely' },
        { label: 'La otra versión', value: 'Autos Sustentables del Sur dice que su acuerdo sigue vigente' },
      ],
    },
    callout: {
      type: 'callout',
      title: 'Dos comunicados, una marca',
      text: 'Renault Argentina anunció que será el distribuidor oficial de los vehículos de nuevas energías de Geely. Autos Sustentables del Sur respondió que ese anuncio no cambia su operación ni el acuerdo con el que representa la marca desde 2024.',
    },
  },
  'precios-autos-chinos-argentina-noviembre-2026': {
    keyfacts: {
      type: 'keyfacts',
      title: 'Datos clave',
      items: [
        { label: 'Consulta', value: '16 de noviembre de 2026' },
        { label: 'Qué reúne', value: 'Precios publicados por las marcas en sus sitios' },
        { label: 'Moneda', value: 'Dólares, como informa cada marca' },
        { label: 'Al comprar', value: 'El valor final se confirma en el concesionario' },
      ],
    },
  },
  'baic-x55-ii-hybrid-argentina-lanzamiento-precio': {
    keyfacts: {
      type: 'keyfacts',
      title: 'Datos clave',
      items: [
        { label: 'Presentación', value: '4 de noviembre de 2026' },
        { label: 'Precio difundido', value: 'US$ 34.500' },
        { label: 'Mecánica', value: 'Híbrida REHEV, no enchufable' },
        { label: 'Potencia declarada', value: '215 HP' },
      ],
    },
  },
  'byd-ti7-argentina-precio-oficial': {
    keyfacts: {
      type: 'keyfacts',
      title: 'Datos clave',
      items: [
        { label: 'Lanzamiento', value: '16 de octubre de 2026' },
        { label: 'Precio de lanzamiento', value: 'US$ 59.990 a US$ 62.990' },
        { label: 'Tecnología', value: 'Super Hybrid DM-p' },
        { label: 'Carrocería', value: 'SUV híbrido enchufable' },
      ],
    },
  },
  'kaiyi-x3-pro-argentina-precio-oficial': {
    keyfacts: {
      type: 'keyfacts',
      title: 'Datos clave',
      items: [
        { label: 'Consulta', value: '11 de noviembre de 2026' },
        { label: 'Precio publicado', value: 'Desde US$ 26.000, IVA incluido' },
        { label: 'Versión', value: 'KYX3 PRO 1.5T CVT' },
        { label: 'Motor', value: 'Naftero 1.5 turbo, 145 HP' },
      ],
    },
  },
};

export interface CategoryFacet {
  slug: string;
  name: string;
  count: number;
}

export interface SeriesChip {
  id: BlogSeries;
  label: string;
}

export interface TagFacet {
  slug: string;
  name: string;
  count: number;
}

export interface IndexView {
  category?: CategoryFacet;
  tag?: TagFacet;
  facets: CategoryFacet[];
  page: number;
  totalPages: number;
  featured?: BlogPost;
  cards: BlogPost[];
  posts: BlogPost[];
}

export interface ArticleView {
  post: BlogPost;
  author: string;
  series?: SeriesChip;
  minutes: number;
  sectionIds: string[];
  leadKeyfacts: BlogKeyFactsBlock | null;
  leadCallout: BlogCalloutBlock | null;
  railModels: CarModel[];
  related: BlogPost[];
  months: { previous?: BlogPost; next?: BlogPost } | null;
}

export function seriesOf(post: BlogPost): SeriesChip | undefined {
  const id = post.series ?? SERIES_PREVIEW[post.slug];
  if (!id || !BLOG_SERIES.includes(id)) return undefined;
  return { id, label: SERIES_LABEL[id] };
}

/** La página de categoría responde 200 cuando hay al menos una nota ya publicada. */
export function categoryPageExists(slug: string, posts: BlogPost[] = getPosts()): boolean {
  return posts.some((post) => slugify(post.category) === slug);
}

/** El enlace interno existe solo si la categoría es indexable (al menos 3 notas). */
export function categoryIsLinked(slug: string, posts: BlogPost[] = getPosts()): boolean {
  const count = posts.filter((post) => slugify(post.category) === slug).length;
  return categoryIsIndexable(count);
}

export function categoryFacets(posts: BlogPost[]): CategoryFacet[] {
  const order = ['novedades', 'lanzamientos', 'precios'];
  const map = new Map<string, CategoryFacet>();
  for (const post of posts) {
    const slug = slugify(post.category);
    const current = map.get(slug);
    if (current) current.count += 1;
    else map.set(slug, { slug, name: post.category, count: 1 });
  }
  return [...map.values()].sort((a, b) => {
    const ai = order.indexOf(a.slug);
    const bi = order.indexOf(b.slug);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    return a.name.localeCompare(b.name, 'es');
  });
}

export function blogPath(options?: { category?: string; tag?: string; page?: number; slug?: string }): string {
  if (options?.slug) return `/blog/${options.slug}`;
  let path = '/blog';
  if (options?.category) path += `/categoria/${options.category}`;
  if (options?.tag) path += `/tag/${options.tag}`;
  if (options?.page && options.page > 1) path += `/page/${options.page}`;
  return path;
}

export function tagPageExists(slug: string, posts: BlogPost[] = getPosts()): boolean {
  return posts.some((post) => (post.tags ?? []).some((tag) => slugify(tag) === slug));
}

/** El enlace interno existe solo si el tag es indexable (al menos 3 notas). */
export function tagIsLinked(slug: string, posts: BlogPost[] = getPosts()): boolean {
  const count = posts.filter((post) => (post.tags ?? []).some((tag) => slugify(tag) === slug)).length;
  return tagIsIndexable(count);
}

export function imageFit(image: BlogImage): 'contain' | 'cover' {
  return image.width / image.height > 2.5 ? 'contain' : 'cover';
}

function pageCount(posts: BlogPost[]): number {
  const rest = Math.max(0, posts.length - 1);
  if (rest === 0) return 1;
  return Math.ceil(rest / PAGE_SIZE);
}

export function loadIndex(category?: string, pageRaw?: string, now = blogNow()): IndexView | null {
  const posts = getPosts(now);
  const facets = categoryFacets(posts);
  const facet = category ? facets.find((item) => item.slug === category) : undefined;
  if (category && !facet) return null;
  const page = pageRaw == null ? 1 : Number(pageRaw);
  if (!Number.isInteger(page) || page < 1) return null;
  const filtered = facet ? posts.filter((post) => slugify(post.category) === facet.slug) : posts;
  const totalPages = pageCount(filtered);
  if (page > totalPages) return null;
  const [featured, ...rest] = filtered;
  const start = (page - 1) * PAGE_SIZE;
  return {
    category: facet,
    facets,
    page,
    totalPages,
    featured: page === 1 ? featured : undefined,
    cards: rest.slice(start, start + PAGE_SIZE),
    posts,
  };
}

export function indexRoutes(posts: BlogPost[] = getPosts()): Array<{ category?: string; page?: number }> {
  const facets = categoryFacets(posts);
  const routes: Array<{ category?: string; page?: number }> = [{}];
  for (let page = 2; page <= pageCount(posts); page += 1) routes.push({ page });
  for (const facet of facets) {
    const filtered = posts.filter((post) => slugify(post.category) === facet.slug);
    routes.push({ category: facet.slug });
    for (let page = 2; page <= pageCount(filtered); page += 1) {
      routes.push({ category: facet.slug, page });
    }
  }
  return routes;
}

export function loadTagIndex(tag: string, pageRaw?: string, now = blogNow()): IndexView | null {
  const posts = getPosts(now);
  const group = tagGroups(posts).find((item) => item.slug === tag);
  if (!group) return null;
  const page = pageRaw == null ? 1 : Number(pageRaw);
  if (!Number.isInteger(page) || page < 1) return null;
  const filtered = group.posts;
  const totalPages = pageCount(filtered);
  if (page > totalPages) return null;
  const [featured, ...rest] = filtered;
  const start = (page - 1) * PAGE_SIZE;
  return {
    tag: { slug: group.slug, name: group.name, count: group.count },
    facets: categoryFacets(posts),
    page,
    totalPages,
    featured: page === 1 ? featured : undefined,
    cards: rest.slice(start, start + PAGE_SIZE),
    posts,
  };
}

export function tagRoutes(posts: BlogPost[] = getPosts()): Array<{ tag: string; page?: number }> {
  const routes: Array<{ tag: string; page?: number }> = [];
  for (const group of tagGroups(posts)) {
    routes.push({ tag: group.slug });
    for (let page = 2; page <= pageCount(group.posts); page += 1) {
      routes.push({ tag: group.slug, page });
    }
  }
  return routes;
}

export function paginatedBlogPaths(): string[] {
  return indexRoutes()
    .filter((route) => !route.category && route.page)
    .map((route) => blogPath({ page: route.page }));
}

function collectTexts(post: BlogPost): string[] {
  const texts: string[] = [post.title, post.description];
  for (const section of post.sections) {
    texts.push(section.heading, ...section.paragraphs);
    for (const block of section.blocks) texts.push(...blockTexts(block));
  }
  return texts;
}

function blockTexts(block: BlogBlock): string[] {
  if (block.type === 'paragraph' || block.type === 'subheading') return [block.text];
  if (block.type === 'callout') return block.title ? [block.title, block.text] : [block.text];
  if (block.type === 'list') return block.items;
  if (block.type === 'keyfacts') {
    return block.items.flatMap((item) => [item.label, item.value]);
  }
  if (block.type === 'models') return [];
  if (block.type === 'image') return [block.alt, block.credit];
  const texts = [...block.headers, ...block.rows.flat()];
  if (block.caption) texts.push(block.caption);
  if (block.note) texts.push(block.note);
  return texts;
}

export function sectionIds(sections: BlogSection[]): string[] {
  const used = new Set<string>();
  return sections.map((section) => {
    const base = slugify(section.heading) || 'apartado';
    let id = base;
    let n = 2;
    while (used.has(id)) {
      id = `${base}-${n}`;
      n += 1;
    }
    used.add(id);
    return id;
  });
}

function readingMinutes(post: BlogPost): number {
  const words = collectTexts(post).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function firstBlock<T extends BlogBlock['type']>(post: BlogPost, type: T): Extract<BlogBlock, { type: T }> | undefined {
  for (const section of post.sections) {
    for (const block of section.blocks) {
      if (block.type === type) return block as Extract<BlogBlock, { type: T }>;
    }
  }
  return undefined;
}

function addModel(models: CarModel[], seen: Set<string>, model: CarModel | null) {
  if (!model || seen.has(model.id)) return;
  seen.add(model.id);
  models.push(model);
}

export function blockModels(post: BlogPost): CarModel[] {
  const seen = new Set<string>();
  const models: CarModel[] = [];
  for (const section of post.sections) {
    for (const block of section.blocks) {
      if (block.type !== 'models') continue;
      for (const item of block.items) addModel(models, seen, getModelBySlugs(item.brand, item.model));
    }
  }
  return models;
}

export function linkedModels(post: BlogPost): CarModel[] {
  const seen = new Set<string>();
  const models: CarModel[] = [];
  for (const text of collectTexts(post)) {
    for (const part of linkifyParagraph(text)) {
      if (part.kind !== 'internal') continue;
      const match = part.href.match(/^\/marcas\/([a-z0-9-]+)\/([a-z0-9-]+)\/?$/);
      if (!match) continue;
      addModel(models, seen, getModelBySlugs(match[1], match[2]));
    }
  }
  return models;
}

export function modelsInPost(post: BlogPost): CarModel[] {
  const seen = new Set<string>();
  const models: CarModel[] = [];
  for (const model of [...blockModels(post), ...linkedModels(post)]) addModel(models, seen, model);
  return models;
}

export function modelById(id: string): CarModel | undefined {
  return getAllModels().find((model) => model.id === id);
}

function withoutNoindex(models: CarModel[]): CarModel[] {
  return models.filter((model) => model.noindex !== true);
}

/** Tarjetas del pie. Si la nota trae `relatedModels`, manda ese campo. */
export function mentionedModels(post: BlogPost): CarModel[] {
  if (post.relatedModels) {
    const seen = new Set<string>();
    const models: CarModel[] = [];
    for (const id of post.relatedModels) addModel(models, seen, modelById(id) ?? null);
    return withoutNoindex(models);
  }
  return withoutNoindex(modelsInPost(post));
}

export function postsAboutModel(model: CarModel, posts: BlogPost[] = getPosts()): BlogPost[] {
  return posts.filter((post) => {
    if (post.relatedModels?.includes(model.id)) return true;
    return linkedModels(post).some((item) => item.id === model.id);
  });
}

export function relatedPosts(post: BlogPost, posts: BlogPost[], limit = 3): BlogPost[] {
  const rest = posts.filter((item) => item.slug !== post.slug);
  const same = rest.filter((item) => item.category === post.category);
  const others = rest.filter((item) => item.category !== post.category);
  return [...same, ...others].slice(0, limit);
}

function sameCallout(block: BlogBlock, lead: BlogCalloutBlock): boolean {
  return block.type === 'callout' && block.title === lead.title && block.text === lead.text;
}

/**
 * El primer `keyfacts` se muestra arriba del cuerpo, después del índice.
 * El cuerpo no lo vuelve a pintar, aunque el bloque esté anidado en una sección.
 * El callout que ya está en `leadCallout` tampoco se vuelve a pintar en el cuerpo.
 */
export function blocksInArticleBody(
  blocks: BlogBlock[],
  leadKeyfacts: BlogKeyFactsBlock | null,
  leadCallout: BlogCalloutBlock | null = null
): BlogBlock[] {
  return blocks.filter((block) => {
    if (leadKeyfacts && block.type === 'keyfacts') return false;
    if (leadCallout && sameCallout(block, leadCallout)) return false;
    return true;
  });
}

/**
 * El cuerpo lee `view.post.sections`. Se saca solo el callout que ya se muestra
 * como leadCallout, para que la plantilla no lo pinte otra vez.
 */
function postWithoutLeadCallout(post: BlogPost, leadCallout: BlogCalloutBlock | null): BlogPost {
  if (!leadCallout) return post;
  let changed = false;
  const sections = post.sections.map((section) => {
    const blocks = section.blocks.filter((block) => !sameCallout(block, leadCallout));
    if (blocks.length === section.blocks.length) return section;
    changed = true;
    return { ...section, blocks };
  });
  return changed ? { ...post, sections } : post;
}

export function presentArticle(post: BlogPost): ArticleView {
  const ownKeyfacts = firstBlock(post, 'keyfacts');
  const ownCallout = firstBlock(post, 'callout');
  const extra = LEAD_PREVIEW[post.slug];
  const leadCallout = ownCallout ?? extra?.callout ?? null;
  const inlineIds = new Set(blockModels(post).map((model) => model.id));
  return {
    post: postWithoutLeadCallout(post, leadCallout),
    author: AUTHOR_NAME,
    series: seriesOf(post),
    minutes: readingMinutes(post),
    sectionIds: sectionIds(post.sections),
    leadKeyfacts: ownKeyfacts ?? extra?.keyfacts ?? null,
    leadCallout,
    railModels: withoutNoindex(
      post.relatedModels
        ? mentionedModels(post)
        : linkedModels(post).filter((model) => !inlineIds.has(model.id))
    ),
    related: relatedPosts(post, getPosts()),
    months: priceMonthLinks(post, getPosts()),
  };
}

export function indexCrumbs(view: Pick<IndexView, 'category' | 'tag'>): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: blogPath() },
  ];
  if (view.category) {
    const item: BreadcrumbItem = { name: view.category.name };
    if (categoryIsLinked(view.category.slug)) item.href = blogPath({ category: view.category.slug });
    items.push(item);
  }
  if (view.tag) {
    const item: BreadcrumbItem = { name: view.tag.name };
    if (tagIsLinked(view.tag.slug)) item.href = blogPath({ tag: view.tag.slug });
    items.push(item);
  }
  return items;
}

export function articleCrumbs(post: BlogPost, path: string, posts: BlogPost[] = getPosts()): BreadcrumbItem[] {
  const category = slugify(post.category);
  const categoryItem: BreadcrumbItem = { name: post.category };
  if (categoryIsLinked(category, posts)) categoryItem.href = blogPath({ category });
  return [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: blogPath() },
    categoryItem,
    { name: post.title, href: path },
  ];
}

/**
 * JSON-LD de la nota. La miga visible sigue sin enlace si la categoría no es
 * indexable; el schema sí lleva `item` cuando `/blog/categoria/...` responde 200.
 * Si la categoría no tiene notas publicadas (404), se omite ese nivel.
 */
export function articleSchemaCrumbs(
  post: BlogPost,
  path: string,
  posts: BlogPost[] = getPosts()
): BreadcrumbItem[] {
  const category = slugify(post.category);
  const items: BreadcrumbItem[] = [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: blogPath() },
  ];
  if (categoryPageExists(category, posts)) {
    items.push({ name: post.category, href: blogPath({ category }) });
  }
  items.push({ name: post.title, href: path });
  return items;
}

/** JSON-LD del listado. El último ítem puede ser la página actual; igual lleva URL si existe. */
export function indexSchemaCrumbs(view: Pick<IndexView, 'category' | 'tag' | 'page'>): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: blogPath() },
  ];
  if (view.category) {
    items.push({
      name: view.category.name,
      href: blogPath({
        category: view.category.slug,
        page: view.tag ? undefined : view.page,
      }),
    });
  }
  if (view.tag) {
    items.push({
      name: view.tag.name,
      href: blogPath({ tag: view.tag.slug, page: view.page }),
    });
  }
  return items;
}

export function crumbSchema(items: BreadcrumbItem[]) {
  return breadcrumbJsonLd(items.map((item) => ({ name: item.name, path: item.href })));
}

export function proposalArticleSchema(post: BlogPost, path: string, _author?: string) {
  return blogPostingJsonLd(post, path);
}

export function proposalListSchema(view: IndexView) {
  const posts = [view.featured, ...view.cards].filter((post): post is BlogPost => Boolean(post));
  const heading = view.tag?.name ?? view.category?.name;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: heading ? `${heading} · ${BLOG_INDEX_H1}` : BLOG_INDEX_H1,
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: (view.page - 1) * PAGE_SIZE + index + 1,
      url: absoluteUrl(blogPath({ slug: post.slug })),
      name: post.title,
    })),
  };
}

export function catalogHref(model: CarModel): string {
  return modelPath(model);
}

export function proposalIndexMetadata(category?: string, pageRaw?: string): Metadata {
  const view = loadIndex(category, pageRaw);
  const path = blogPath({ category: view?.category?.slug, page: view?.page });
  const name = view?.category?.name;
  const page = view && view.page > 1 ? ` · Página ${view.page}` : '';
  const title = name
    ? `${name}: notas de autos chinos en Argentina${page}`
    : pageTitle(`${BLOG_INDEX_TITLE}${page}`);
  const thin = Boolean(view?.category && !categoryIsIndexable(view.category.count));
  const description =
    name && view?.category ? categoryIntro(view.category.slug, name) : BLOG_INDEX_DESCRIPTION;
  return {
    title: { absolute: title },
    description,
    robots: thin ? { index: false, follow: true } : { index: true, follow: true },
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      images: ogImage(),
    },
    twitter: {
      title,
      description,
    },
  };
}

export function proposalTagMetadata(tag: string, pageRaw?: string): Metadata {
  const view = loadTagIndex(tag, pageRaw);
  const path = blogPath({ tag: view?.tag?.slug ?? tag, page: view?.page });
  const name = view?.tag?.name ?? tag;
  const page = view && view.page > 1 ? ` · Página ${view.page}` : '';
  const title = `${name}: notas de autos chinos en Argentina${page}`;
  const thin = Boolean(!view?.tag || !tagIsIndexable(view.tag.count));
  const description = tagIntro(name);
  return {
    title: { absolute: title },
    description,
    robots: thin ? { index: false, follow: true } : { index: true, follow: true },
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      images: ogImage(),
    },
    twitter: {
      title,
      description,
    },
  };
}

export function proposalPostMetadata(slug: string): Metadata {
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Nota' };
  const path = blogPath({ slug });
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.publishAt ?? post.date,
      images: [
        {
          url: post.image.src,
          width: post.image.width,
          height: post.image.height,
          alt: post.image.alt,
        },
      ],
    },
  };
}

export const FORMAT_SLOTS: Array<{ id: BlogSeries; title: string; text: string }> = [
  {
    id: 'precios-mensuales',
    title: 'Precios del mes',
    text: 'La lista que publica cada marca, reunida en una nota.',
  },
  {
    id: 'radar',
    title: 'Radar de novedades',
    text: 'Acuerdos, llegadas y cambios, en una nota corta.',
  },
  {
    id: 'balance-anual',
    title: 'Balance anual',
    text: 'El cierre del año: precios, lanzamientos y lo que dejó cada marca.',
  },
];

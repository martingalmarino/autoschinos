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
  getPostBySlug,
  getPosts,
} from '@/lib/blog';
import { linkifyParagraph } from '@/lib/blog-links';
import { modelPath, slugify, type CarModel } from '@/lib/catalog';
import { blogPostingJsonLd, breadcrumbJsonLd } from '@/lib/json-ld';
import { getAllModels, getModelBySlugs } from '@/lib/models';
import { absoluteUrl } from '@/lib/site';
import {
  BLOG_INDEX_H1,
  BLOG_INDEX_INTRO,
  BLOG_INDEX_TITLE,
  categoryIsIndexable,
  priceMonthLinks,
} from '@/lib/blog-seo';

export const PROPOSAL_ROOT = '/propuesta-blog';
export const VARIANTS = ['revista', 'redaccion'] as const;
export type ProposalVariant = (typeof VARIANTS)[number];
export const PAGE_SIZE = 3;
export const AUTHOR_NAME = DEFAULT_AUTHOR;
export { BLOG_INDEX_H1, BLOG_INDEX_INTRO, BLOG_INDEX_TITLE, categoryIsIndexable };
export const PROPOSAL_ROBOTS = { index: false, follow: false } as const;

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

export interface IndexView {
  variant: ProposalVariant;
  category?: CategoryFacet;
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

export function isVariant(value: string): value is ProposalVariant {
  return (VARIANTS as readonly string[]).includes(value);
}

export function seriesOf(post: BlogPost): SeriesChip | undefined {
  const id = post.series ?? SERIES_PREVIEW[post.slug];
  if (!id || !BLOG_SERIES.includes(id)) return undefined;
  return { id, label: SERIES_LABEL[id] };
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

export function variantPath(
  variant: ProposalVariant,
  options?: { category?: string; page?: number; slug?: string }
): string {
  if (options?.slug) return `${PROPOSAL_ROOT}/${variant}/nota/${options.slug}`;
  let path = `${PROPOSAL_ROOT}/${variant}`;
  if (options?.category) path += `/categoria/${options.category}`;
  if (options?.page && options.page > 1) path += `/page/${options.page}`;
  return path;
}

export function imageFit(image: BlogImage): 'contain' | 'cover' {
  return image.width / image.height > 2.5 ? 'contain' : 'cover';
}

function pageCount(posts: BlogPost[]): number {
  const rest = Math.max(0, posts.length - 1);
  if (rest === 0) return 1;
  return Math.ceil(rest / PAGE_SIZE);
}

export function loadIndex(
  variant: string,
  category?: string,
  pageRaw?: string
): IndexView | null {
  if (!isVariant(variant)) return null;
  const posts = getPosts();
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
    variant,
    category: facet,
    facets,
    page,
    totalPages,
    featured: page === 1 ? featured : undefined,
    cards: rest.slice(start, start + PAGE_SIZE),
    posts,
  };
}

export function indexRoutes(): Array<{ variant: ProposalVariant; category?: string; page?: number }> {
  const posts = getPosts();
  const facets = categoryFacets(posts);
  const routes: Array<{ variant: ProposalVariant; category?: string; page?: number }> = [];
  for (const variant of VARIANTS) {
    routes.push({ variant });
    for (let page = 2; page <= pageCount(posts); page += 1) routes.push({ variant, page });
    for (const facet of facets) {
      const filtered = posts.filter((post) => slugify(post.category) === facet.slug);
      routes.push({ variant, category: facet.slug });
      for (let page = 2; page <= pageCount(filtered); page += 1) {
        routes.push({ variant, category: facet.slug, page });
      }
    }
  }
  return routes;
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

/** Tarjetas del pie. Si la nota trae `relatedModels`, manda ese campo. */
export function mentionedModels(post: BlogPost): CarModel[] {
  if (post.relatedModels) {
    const seen = new Set<string>();
    const models: CarModel[] = [];
    for (const id of post.relatedModels) addModel(models, seen, modelById(id) ?? null);
    return models;
  }
  return modelsInPost(post);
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

export function presentArticle(post: BlogPost): ArticleView {
  const ownKeyfacts = firstBlock(post, 'keyfacts');
  const ownCallout = firstBlock(post, 'callout');
  const extra = LEAD_PREVIEW[post.slug];
  const inlineIds = new Set(blockModels(post).map((model) => model.id));
  return {
    post,
    author: post.author || AUTHOR_NAME,
    series: seriesOf(post),
    minutes: readingMinutes(post),
    sectionIds: sectionIds(post.sections),
    leadKeyfacts: ownKeyfacts ?? extra?.keyfacts ?? null,
    leadCallout: ownCallout ?? extra?.callout ?? null,
    railModels: post.relatedModels
      ? mentionedModels(post)
      : linkedModels(post).filter((model) => !inlineIds.has(model.id)),
    related: relatedPosts(post, getPosts()),
    months: priceMonthLinks(post, getPosts()),
  };
}

export function rewriteHref(href: string, variant: ProposalVariant): string {
  if (href === '/blog') return variantPath(variant);
  const match = href.match(/^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
  if (match) return variantPath(variant, { slug: match[1] });
  return href;
}

export function indexCrumbs(view: Pick<IndexView, 'variant' | 'category'>): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: variantPath(view.variant) },
  ];
  if (view.category) {
    items.push({
      name: view.category.name,
      href: variantPath(view.variant, { category: view.category.slug }),
    });
  }
  return items;
}

export function articleCrumbs(variant: ProposalVariant, post: BlogPost, path: string): BreadcrumbItem[] {
  const category = slugify(post.category);
  return [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: variantPath(variant) },
    { name: post.category, href: variantPath(variant, { category }) },
    { name: post.title, href: path },
  ];
}

export function crumbSchema(items: BreadcrumbItem[]) {
  return breadcrumbJsonLd(items.map((item) => ({ name: item.name, path: item.href })));
}

export function proposalArticleSchema(post: BlogPost, path: string, _author?: string) {
  return blogPostingJsonLd(post, path);
}

export function proposalListSchema(view: IndexView) {
  const posts = [view.featured, ...view.cards].filter((post): post is BlogPost => Boolean(post));
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: view.category ? `${view.category.name} · ${BLOG_INDEX_H1}` : BLOG_INDEX_H1,
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: (view.page - 1) * PAGE_SIZE + index + 1,
      url: absoluteUrl(variantPath(view.variant, { slug: post.slug })),
      name: post.title,
    })),
  };
}

export function catalogHref(model: CarModel): string {
  return modelPath(model);
}

const INDEX_DESCRIPTION = BLOG_INDEX_INTRO;

export function proposalIndexMetadata(variant: string, category?: string, pageRaw?: string): Metadata {
  const view = isVariant(variant) ? loadIndex(variant, category, pageRaw) : null;
  const path = isVariant(variant)
    ? variantPath(variant, { category: view?.category?.slug, page: view?.page })
    : `${PROPOSAL_ROOT}/${variant}`;
  const name = view?.category?.name;
  const page = view && view.page > 1 ? ` · Página ${view.page}` : '';
  const title = name
    ? `${name}: notas de autos chinos en Argentina${page}`
    : `${BLOG_INDEX_TITLE}${page}`;
  return {
    title: { absolute: title },
    description: name
      ? `Notas de ${name.toLowerCase()} sobre autos chinos en Argentina.`
      : INDEX_DESCRIPTION,
    robots: PROPOSAL_ROBOTS,
    alternates: { canonical: absoluteUrl(path) },
  };
}

export function proposalPostMetadata(variant: string, slug: string): Metadata {
  const post = isVariant(variant) ? getPostBySlug(slug) : undefined;
  if (!post) return { title: 'Nota', robots: PROPOSAL_ROBOTS };
  const path = variantPath(variant as ProposalVariant, { slug });
  return {
    title: post.title,
    description: post.description,
    robots: PROPOSAL_ROBOTS,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.date,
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
    text: 'La lista que publica cada marca, reunida una vez por mes.',
  },
  {
    id: 'radar',
    title: 'Radar de novedades',
    text: 'Acuerdos, llegadas y cambios, en una nota corta de la semana.',
  },
  {
    id: 'balance-anual',
    title: 'Balance anual',
    text: 'El cierre del año: precios, lanzamientos y lo que dejó cada marca.',
  },
];

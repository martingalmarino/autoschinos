import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import sitemap from '../src/app/sitemap';
import { generateMetadata as postMetadata } from '../src/app/blog/[slug]/page';
import { generateMetadata as categoryMetadata } from '../src/app/blog/categoria/[category]/page';
import BlogTeaser from '../src/components/BlogTeaser';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import { ProposalIndexBody } from '../src/components/blog-proposal/ProposalIndex';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { SOURCE_LIST_OPEN_MAX } from '../src/components/SourceList';
import {
  DEFAULT_AUTHOR,
  getAllPosts,
  getPostBySlug,
  getPosts,
  isPostLive,
  type BlogPost,
  type BlogTableBlock,
} from '../src/lib/blog';
import { linkifyParagraph } from '../src/lib/blog-links';
import { loadIndex, presentArticle } from '../src/lib/blog-proposal';
import { CATEGORY_INDEX_MIN, categoryIsIndexable, categoryPath } from '../src/lib/blog-seo';
import { displayName } from '../src/lib/display-name';
import { getAllModels, getBrandBySlug, getModelBySlugs, isIndexableModel } from '../src/lib/models';
import { previewArticleNow } from '../src/lib/preview-clock';

const DICIEMBRE = 'precios-autos-chinos-argentina-diciembre-2026';
const JOLION = 'haval-jolion-hev-vs-chery-tiggo-4-pro';
const JAC = 'jac-s2-vs-chery-tiggo-2-pro';
const SONG = 'byd-song-pro-dmi-vs-haval-h6-pro-hev';
const ELECTRICOS = 'autos-chinos-electricos-argentina';
const FURGONES = 'furgones-utilitarios-chinos-argentina';
const SEDANES = 'sedanes-chinos-argentina';
const AFTER = '2026-12-21T18:00:00-03:00';
const BEFORE_DAY = '2026-12-21T09:59:59-03:00';

const POSTS = [
  {
    slug: 'pick-ups-chinas-argentina-comparativa',
    publishAt: '2026-12-21T10:00:00-03:00',
    category: 'Comparativas',
    categorySlug: 'comparativas',
    credit: 'Imagen: Chery Argentina',
    alt: 'Chery Himla verde oliva estacionada en un campo con montañas de fondo mientras cargan fardos en la caja',
    origin: 'https://chery.com.ar/storage/uploads/version_feature_slider/6976b0e15c4918d89.46881008.webp',
    width: 1920,
    height: 1080,
    sources: 11,
  },
  {
    slug: 'autos-chinos-hibridos-enchufables-phev-argentina',
    publishAt: '2026-12-21T14:00:00-03:00',
    category: 'Guías de compra',
    categorySlug: 'guias-de-compra',
    credit: 'Imagen: Changan Argentina',
    alt: 'Changan CS55 Plus PHEV blanco circulando por una ruta con cerros verdes de fondo',
    origin: 'https://changan.com.ar/cs55-ruta.jpg',
    width: 1920,
    height: 1080,
    sources: 13,
  },
  {
    slug: 'baic-bj30-vs-haval-h6-pro-hev',
    publishAt: '2026-12-21T18:00:00-03:00',
    category: 'Comparativas',
    categorySlug: 'comparativas',
    credit: 'Imagen: BAIC Argentina',
    alt: 'BAIC BJ30 verde, visto de frente en tres cuartos sobre una explanada al atardecer',
    origin: 'https://baic.com.ar/wp-content/uploads/2025/01/BJ30_BAIC-Argentina-23.jpg',
    width: 1920,
    height: 1080,
    sources: 5,
  },
] as const;

const BANNED = [
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/marcas/jaecoo',
  '/marcas/chery/himla',
  '/marcas/jac/t9',
  '/marcas/byd/shark',
  '/marcas/byd/atto-2-dm-i',
  '/marcas/byd/seal-5-dm-i',
  '/marcas/byd/seal-u-dm-i',
  '/marcas/changan/cs55-plus',
  '/marcas/changan/eado-plus',
  '/marcas/jac/js6-phev',
  '/marcas/chery/tiggo-7-pro',
  '/marcas/deepal',
];

function bySlug(slug: string): BlogPost {
  const found = getAllPosts().find((item) => item.slug === slug);
  assert.ok(found, slug);
  return found;
}

function textsOf(item: BlogPost): string[] {
  const texts: string[] = [item.title, item.description, item.image.alt, item.image.credit];
  for (const section of item.sections) {
    texts.push(section.heading, ...section.paragraphs);
    for (const block of section.blocks) {
      if (block.type === 'paragraph' || block.type === 'subheading' || block.type === 'callout') {
        texts.push(block.text);
      } else if (block.type === 'list') texts.push(...block.items);
      else if (block.type === 'keyfacts') texts.push(...block.items.flatMap((fact) => [fact.label, fact.value]));
      else if (block.type === 'table') {
        texts.push(...block.headers, ...block.rows.flat());
        if (block.caption) texts.push(block.caption);
        if (block.note) texts.push(block.note);
      }
    }
  }
  return texts;
}

function articleHtml(item: BlogPost): string {
  return renderToStaticMarkup(
    createElement(ProposalArticleBody, {
      view: presentArticle(item),
      path: `/blog/${item.slug}`,
    })
  );
}

function decodeAttr(value: string): string {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

function anchors(html: string): Array<{ href: string; rel: string; text: string }> {
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const found: Array<{ href: string; rel: string; text: string }> = [];
  for (const match of visible.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = match[1] ?? '';
    const href = attrs.match(/(?:^|\s)href="([^"]*)"/i)?.[1];
    if (!href) continue;
    const rel = attrs.match(/(?:^|\s)rel="([^"]*)"/i)?.[1] ?? '';
    found.push({
      href: decodeAttr(href),
      rel: decodeAttr(rel),
      text: (match[2] ?? '').replace(/<[^>]+>/g, ''),
    });
  }
  return found;
}

async function withClock<T>(value: string, run: () => T | Promise<T>): Promise<T> {
  const previous = process.env.BLOG_AS_OF;
  process.env.BLOG_AS_OF = value;
  try {
    return await run();
  } finally {
    if (previous == null) delete process.env.BLOG_AS_OF;
    else process.env.BLOG_AS_OF = previous;
  }
}

function urlsAt(now: string): string[] {
  const previous = process.env.BLOG_AS_OF;
  process.env.BLOG_AS_OF = now;
  try {
    return sitemap().map((entry) => entry.url);
  } finally {
    if (previous == null) delete process.env.BLOG_AS_OF;
    else process.env.BLOG_AS_OF = previous;
  }
}

function columnCells(item: BlogPost, headerPattern: RegExp): string[] {
  const cells: string[] = [];
  for (const section of item.sections) {
    for (const block of section.blocks) {
      if (block.type !== 'table') continue;
      const table = block as BlogTableBlock;
      table.headers.forEach((header, index) => {
        if (!headerPattern.test(header)) return;
        for (const row of table.rows) cells.push(row[index] ?? '');
      });
    }
  }
  return cells;
}

function priceCells(item: BlogPost): string[] {
  return columnCells(item, /^precio(?:\s|\(|$)/i);
}

function vigenciaCells(item: BlogPost): string[] {
  return columnCells(item, /^vigencia$/i);
}

describe('Posts del 21/12', () => {
  it('queda fuera del índice, la home y el sitemap hasta su hora', () => {
    assert.equal(CATEGORY_INDEX_MIN, 3);
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      assert.equal(item.date, '2026-12-21');
      assert.equal(item.publishAt, spec.publishAt);
      assert.equal(item.category, spec.category);
      assert.equal(item.author, undefined);
      assert.ok(item.description.length >= 120 && item.description.length <= 160, `${spec.slug} ${item.description.length}`);
      const before = Date.parse(spec.publishAt) - 1000;
      assert.equal(isPostLive(item, before), false);
      assert.equal(isPostLive(item, Date.parse(spec.publishAt)), true);
      assert.equal(getPostBySlug(spec.slug, before), undefined);
      assert.equal(getPosts(before).some((entry) => entry.slug === spec.slug), false);
    }

    const earlyPosts = getPosts(Date.parse(BEFORE_DAY));
    const earlyHtml = renderToStaticMarkup(createElement(BlogTeaser, { posts: earlyPosts }));
    const earlyHome = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
    const earlyUrls = urlsAt(BEFORE_DAY);
    for (const spec of POSTS) {
      assert.equal(earlyPosts.some((entry) => entry.slug === spec.slug), false, spec.slug);
      assert.doesNotMatch(earlyHtml, new RegExp(spec.slug));
      assert.doesNotMatch(earlyHome, new RegExp(spec.slug));
      assert.equal(earlyUrls.some((url) => url.endsWith(`/blog/${spec.slug}`)), false, spec.slug);
    }

    const comparativas = loadIndex('comparativas', undefined, Date.parse(BEFORE_DAY));
    assert.ok(comparativas);
    assert.equal(comparativas.category?.count, 3);
    assert.equal(categoryIsIndexable(comparativas.category?.count ?? 0), true);
    assert.equal(earlyUrls.filter((url) => url.includes(categoryPath('comparativas'))).length, 1);
    assert.deepEqual(
      [comparativas.featured?.slug, ...comparativas.cards.map((entry) => entry.slug)].sort(),
      [JOLION, JAC, SONG].sort()
    );
    const guias = loadIndex('guias-de-compra', undefined, Date.parse(BEFORE_DAY));
    assert.ok(guias);
    assert.equal(guias.category?.count, 3);
    assert.equal(categoryIsIndexable(guias.category?.count ?? 0), true);
    assert.equal(earlyUrls.filter((url) => url.includes(categoryPath('guias-de-compra'))).length, 1);
    assert.deepEqual(
      [guias.featured?.slug, ...guias.cards.map((entry) => entry.slug)].sort(),
      [ELECTRICOS, FURGONES, SEDANES].sort()
    );
  });

  it('entra a su hora y las categorías que ya superan 3 siguen indexables', async () => {
    const at10 = POSTS[0].publishAt;
    const at14 = POSTS[1].publishAt;
    const at18 = POSTS[2].publishAt;
    const before14 = '2026-12-21T13:59:59-03:00';
    const before18 = '2026-12-21T17:59:59-03:00';

    assert.equal(getPosts(Date.parse(at10)).some((entry) => entry.slug === POSTS[0].slug), true);
    assert.equal(getPosts(Date.parse(at10)).some((entry) => entry.slug === POSTS[1].slug), false);
    assert.equal(getPosts(Date.parse(at10)).some((entry) => entry.slug === POSTS[2].slug), false);
    assert.equal(getPosts(Date.parse(before14)).some((entry) => entry.slug === POSTS[1].slug), false);
    assert.equal(getPosts(Date.parse(at14)).some((entry) => entry.slug === POSTS[1].slug), true);
    assert.equal(getPosts(Date.parse(at14)).some((entry) => entry.slug === POSTS[2].slug), false);
    assert.equal(getPosts(Date.parse(before18)).some((entry) => entry.slug === POSTS[2].slug), false);
    assert.equal(getPosts(Date.parse(at18)).some((entry) => entry.slug === POSTS[2].slug), true);

    for (const spec of POSTS) {
      const posts = getPosts(Date.parse(spec.publishAt));
      const teaser = renderToStaticMarkup(createElement(BlogTeaser, { posts }));
      assert.match(teaser, new RegExp(`href="/blog/${spec.slug}"`));
      assert.equal(urlsAt(spec.publishAt).filter((url) => url.endsWith(`/blog/${spec.slug}`)).length, 1);
      const home = await withClock(spec.publishAt, () =>
        renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }))
      );
      assert.match(home, new RegExp(`href="/blog/${DICIEMBRE}"`));
      assert.doesNotMatch(home, new RegExp(`href="/blog/${spec.slug}"`));
      const hidden = await postMetadata({ params: Promise.resolve({ slug: spec.slug }) });
      assert.equal(hidden.title, 'Artículo no encontrado');
      const shown = await withClock(spec.publishAt, () =>
        postMetadata({ params: Promise.resolve({ slug: spec.slug }) })
      );
      assert.equal(shown.title, bySlug(spec.slug).title);
      assert.equal(shown.description, bySlug(spec.slug).description);
    }

    const comparativas10 = loadIndex('comparativas', undefined, Date.parse(at10));
    assert.ok(comparativas10);
    assert.equal(comparativas10.category?.count, 4);
    assert.equal(categoryIsIndexable(comparativas10.category?.count ?? 0), true);
    assert.equal(urlsAt(at10).filter((url) => url.includes(categoryPath('comparativas'))).length, 1);
    const comparativasMeta = await withClock(at10, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'comparativas' }) })
    );
    assert.deepEqual(comparativasMeta.robots, { index: true, follow: true });
    const comparativasHtml = await withClock(at10, () =>
      renderToStaticMarkup(createElement(ProposalIndexBody, { view: comparativas10 }))
    );
    assert.match(comparativasHtml, new RegExp(`href="/blog/${POSTS[0].slug}"`));

    const comparativas18 = loadIndex('comparativas', undefined, Date.parse(at18));
    assert.ok(comparativas18);
    assert.equal(comparativas18.category?.count, 5);
    assert.equal(categoryIsIndexable(comparativas18.category?.count ?? 0), true);
    assert.equal(urlsAt(at18).filter((url) => url.includes(categoryPath('comparativas'))).length, 1);

    const guiasBefore = loadIndex('guias-de-compra', undefined, Date.parse(before14));
    assert.ok(guiasBefore);
    assert.equal(guiasBefore.category?.count, 3);
    assert.equal(categoryIsIndexable(guiasBefore.category?.count ?? 0), true);
    assert.equal(urlsAt(before14).filter((url) => url.includes(categoryPath('guias-de-compra'))).length, 1);

    const guias = loadIndex('guias-de-compra', undefined, Date.parse(at14));
    assert.ok(guias);
    assert.equal(guias.category?.count, 4);
    assert.equal(categoryIsIndexable(guias.category?.count ?? 0), true);
    assert.equal(urlsAt(at14).filter((url) => url.includes(categoryPath('guias-de-compra'))).length, 1);
    const guiasMeta = await withClock(at14, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'guias-de-compra' }) })
    );
    assert.deepEqual(guiasMeta.robots, { index: true, follow: true });
    const guiasHtml = await withClock(at14, () =>
      renderToStaticMarkup(createElement(ProposalIndexBody, { view: guias }))
    );
    assert.match(guiasHtml, new RegExp(`href="/blog/${POSTS[1].slug}"`));
  });

  it('en producción no existe antes de la hora y el preview de Vercel la muestra', () => {
    for (const spec of POSTS) {
      assert.equal(previewArticleNow(spec.publishAt, undefined), null);
      assert.equal(previewArticleNow(spec.publishAt, 'production'), null);
      assert.equal(getPostBySlug(spec.slug, previewArticleNow(undefined, 'preview')!)?.slug, spec.slug);
      const before = new Date(Date.parse(spec.publishAt) - 1000).toISOString();
      assert.equal(getPostBySlug(spec.slug, previewArticleNow(before, 'preview')!), undefined);
      assert.equal(getPostBySlug(spec.slug, previewArticleNow(spec.publishAt, 'preview')!)?.slug, spec.slug);
    }
    assert.equal(urlsAt(AFTER).some((url) => url.includes('/blog/preview/')), false);
  });

  it('publica portadas, crédito y pliega Fuentes solo cuando hay más de cinco', async () => {
    const registry = fs.readFileSync(path.join(process.cwd(), 'docs/blog/imagenes.md'), 'utf8');
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      const file = path.join(process.cwd(), 'public', item.image.src.replace(/^\//, ''));
      const meta = await sharp(file).metadata();
      assert.equal(meta.format, 'webp', spec.slug);
      assert.equal(meta.width, spec.width, spec.slug);
      assert.equal(meta.height, spec.height, spec.slug);
      assert.equal(meta.width! / meta.height!, 16 / 9, spec.slug);
      assert.ok((meta.width ?? 0) >= 1200, spec.slug);
      assert.equal(item.image.width, meta.width, spec.slug);
      assert.equal(item.image.height, meta.height, spec.slug);
      assert.equal(item.image.alt, spec.alt, spec.slug);
      assert.equal(item.image.credit, spec.credit, spec.slug);
      assert.equal(item.sources.length, spec.sources, spec.slug);
      assert.match(registry, new RegExp(`\\| ${spec.slug} \\|`));
      assert.match(registry, new RegExp(spec.origin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      assert.match(registry, new RegExp(spec.credit));

      const joined = textsOf(item).join('\n');
      assert.doesNotMatch(joined, /\bUSD\b|\bARS\b/);
      assert.doesNotMatch(joined, /sin confirmar|a confirmar|\bpendiente\b|nota interna|OBSOLETO/i);
      assert.doesNotMatch(joined, /https?:\/\/(?:www\.)?autoschinos\.ar/);
      assert.doesNotMatch(joined, /\*\*/);
      assert.doesNotMatch(joined, /esta nota|este art[ií]culo|en este blog|publicaremos|pr[oó]xima nota/i);
      const prices = priceCells(item);
      assert.ok(prices.length > 0, spec.slug);
      for (const cell of prices) assert.match(cell, /^(?:US\$|\$)\s[\d.]+$/, `${spec.slug} ${cell}`);
      const vigencia = vigenciaCells(item);
      assert.ok(vigencia.length > 0, spec.slug);
      for (const cell of vigencia) {
        assert.match(cell, /\d{2}\/\d{2}\/\d{4}/, `${spec.slug} ${cell}`);
        assert.doesNotMatch(cell, /Consultado el|\([^)]+\)/, `${spec.slug} ${cell}`);
      }

      const html = articleHtml(item);
      const titlePattern = item.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert.match(html, new RegExp(`<h1[^>]*>${titlePattern}</h1>`));
      assert.match(html, new RegExp(item.description.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      assert.match(html, new RegExp(`alt="${spec.alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
      assert.match(html, new RegExp(`width="${spec.width}"`));
      assert.match(html, new RegExp(`height="${spec.height}"`));
      assert.match(html, new RegExp(spec.credit));
      assert.match(html, /Redacción Autoschinos/);
      assert.equal(presentArticle(item).author, DEFAULT_AUTHOR);
      const marker = html.search(new RegExp(`Fuentes \\(${item.sources.length}\\)`));
      assert.notEqual(marker, -1, spec.slug);
      const details = html.slice(html.lastIndexOf('<details', marker)).match(/<details\b[^>]*>/)?.[0] ?? '';
      assert.match(details, /<details\b/);
      const folded = item.sources.length > SOURCE_LIST_OPEN_MAX;
      assert.equal(/\sopen(?:\s|=|>)/.test(details), !folded, spec.slug);
      assert.doesNotMatch(html, />https?:\/\//);
    }
  });

  it('separa el Haval H6 PRO HEV del H6 HEV', () => {
    const compare = bySlug(POSTS[2].slug);
    const compareText = textsOf(compare).join('\n');
    assert.doesNotMatch(compareText, /comercializado como/);
    assert.match(compareText, /Haval H6 PRO HEV/);
    assert.match(compareText, /US\$ 35\.500/);
    assert.match(compareText, /US\$ 35\.800/);
    assert.match(compareText, /US\$ 42\.499/);
    assert.match(compareText, /150 CV/);
    assert.match(compareText, /177 CV/);
    assert.match(compareText, /1,76 kWh/);
    const hevSentences = textsOf(compare).filter((text) => text.includes('](/marcas/haval/h6-hev)'));
    assert.equal(hevSentences.length, 1);
    const hevSentence = hevSentences[0];
    assert.match(hevSentence, /\[Haval H6 HEV\]\(\/marcas\/haval\/h6-hev\)/);
    assert.match(hevSentence, /modelo distinto/);
    assert.match(hevSentence, /147 HP/);
    assert.match(hevSentence, /174 HP/);
    assert.doesNotMatch(hevSentence, /comercializado como|H6 PRO HEV es|H6 Pro HEV/);
    const opening = textsOf(compare).find((text) => text.includes('precios de entrada casi idénticos'));
    assert.ok(opening);
    assert.equal(opening.includes('/marcas/haval/h6-hev'), false);
    assert.equal(opening.includes('Haval H6 HEV'), false);
    assert.match(opening, /Haval H6 PRO HEV/);
    assert.match(opening, /US\$ 35\.500 sugeridos para el Haval H6 PRO HEV/);
  });

  it('enlaza solo páginas internas indexables y pone nofollow en cada externo', async () => {
    const at = Date.parse(AFTER);
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      const links: Array<{ href: string; label: string; kind: string }> = [];
      for (const text of textsOf(item)) {
        for (const part of linkifyParagraph(text)) {
          if (part.kind === 'text') {
            assert.doesNotMatch(part.value, /https?:\/\//);
            continue;
          }
          assert.equal(/^https?:\/\//.test(part.label), false, part.label);
          assert.equal(part.href.includes('autoschinos.ar'), false, part.href);
          links.push({ href: part.href, label: part.label, kind: part.kind });
        }
      }
      for (const href of BANNED) {
        assert.equal(links.some((link) => link.href === href || link.href.startsWith(`${href}/`)), false, href);
      }

      const html = await withClock(spec.publishAt, () => articleHtml(item));
      const rendered = anchors(html);
      for (const link of rendered) {
        if (/^https?:\/\//.test(link.href)) {
          assert.equal(link.rel.split(/\s+/).includes('nofollow'), true, `${spec.slug} ${link.href}`);
        } else {
          assert.equal(link.rel.split(/\s+/).includes('nofollow'), false, `${spec.slug} ${link.href}`);
        }
      }
      for (const source of item.sources) {
        assert.ok(source.url, spec.slug);
        const link = rendered.find((entry) => entry.href === source.url);
        assert.ok(link, `${spec.slug} ${source.url}`);
        assert.equal(link.rel, 'noopener noreferrer nofollow', source.url);
      }

      const internal = links.filter((link) => link.kind === 'internal');
      assert.ok(internal.length > 0, spec.slug);
      for (const part of internal) {
        const renderedLink = rendered.find((entry) => entry.href === part.href);
        assert.ok(renderedLink, `${spec.slug} ${part.href}`);
        assert.equal(renderedLink.rel.includes('nofollow'), false);
        if (part.href.startsWith('/blog/')) {
          const target = part.href.slice('/blog/'.length);
          assert.equal(getPostBySlug(target, at)?.slug, target, part.href);
          continue;
        }
        if (part.href.startsWith('/marcas/')) {
          const [, brand, model] = part.href.split('/').filter(Boolean);
          assert.ok(brand, part.href);
          const brandName = getBrandBySlug(brand);
          assert.equal(brandName != null, true, part.href);
          if (model) {
            const found = getModelBySlugs(brand, model);
            assert.ok(found, part.href);
            assert.equal(isIndexableModel(found), true, part.href);
            assert.equal(part.label, displayName(found.brand, found.nombre), part.href);
          } else {
            assert.equal(part.label, brandName, part.href);
          }
          continue;
        }
        assert.equal(part.href, '/calculadora-ahorro', part.href);
        assert.equal(part.label, 'calculadora de ahorro', part.href);
        assert.equal(urlsAt(AFTER).some((url) => url.endsWith('/calculadora-ahorro')), true);
      }
    }

    const pickups = await withClock(POSTS[0].publishAt, () => articleHtml(bySlug(POSTS[0].slug)));
    assert.match(pickups, /href="\/blog\/categoria\/comparativas"/);
    const phev = await withClock(POSTS[1].publishAt, () => articleHtml(bySlug(POSTS[1].slug)));
    assert.match(phev, /href="\/blog\/categoria\/guias-de-compra"/);
    const baic = await withClock(POSTS[2].publishAt, () => articleHtml(bySlug(POSTS[2].slug)));
    assert.match(baic, /href="\/blog\/categoria\/comparativas"/);
  });
});

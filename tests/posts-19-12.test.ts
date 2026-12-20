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
} from '../src/lib/blog';
import { linkifyParagraph } from '../src/lib/blog-links';
import { loadIndex, presentArticle } from '../src/lib/blog-proposal';
import { CATEGORY_INDEX_MIN, categoryIntro, categoryIsIndexable, categoryPath } from '../src/lib/blog-seo';
import { getAllModels, getBrandBySlug, getModelBySlugs, isIndexableModel } from '../src/lib/models';

const DICIEMBRE = 'precios-autos-chinos-argentina-diciembre-2026';
const JOLION = 'haval-jolion-hev-vs-chery-tiggo-4-pro';
const AFTER = '2026-12-19T18:00:00-03:00';

const POSTS = [
  {
    slug: 'autos-chinos-electricos-argentina',
    publishAt: '2026-12-19T10:00:00-03:00',
    category: 'Guías de compra',
    categorySlug: 'guias-de-compra',
    credit: 'Imagen: BYD Argentina',
    alt: 'BYD Dolphin Mini amarillo circulando por una calle con edificios de colores',
    origin: 'https://www.byd.com/material/byd-site/ar/dolphin-mini-argentina/pdp/pc/banner01.jpg',
    width: 1920,
    height: 1080,
    sources: 16,
  },
  {
    slug: 'jac-s2-vs-chery-tiggo-2-pro',
    publishAt: '2026-12-19T14:00:00-03:00',
    category: 'Comparativas',
    categorySlug: 'comparativas',
    credit: 'Imagen: Chery Argentina',
    alt: 'Chery Tiggo 2 Pro Max plateado, visto de frente en tres cuartos, circulando por una ruta de montaña',
    origin: 'https://chery.com.ar/storage/uploads/version_feature_slider/5746b0d7e3edcf2a4.60427050.webp',
    width: 1920,
    height: 1080,
    sources: 9,
  },
  {
    slug: 'furgones-utilitarios-chinos-argentina',
    publishAt: '2026-12-19T18:00:00-03:00',
    category: 'Guías de compra',
    categorySlug: 'guias-de-compra',
    credit: 'Imagen: Foton Argentina',
    alt: 'Furgón Foton Toano blanco, visto desde arriba y de atrás, circulando por una calle arbolada',
    origin: 'https://foton.com.ar/wp-content/uploads/2026/10/2-Exterior-scaled.jpg',
    width: 2560,
    height: 1448,
    sources: 20,
  },
] as const;

const BANNED = [
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/blog/geely-icon-ex5-argentina',
  '/marcas/changan/m201-cargo-van',
  '/marcas/changan/md201-cargo-box',
  '/marcas/foton/view-cs2',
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

describe('Posts del 19/12', () => {
  it('queda fuera del índice, la home y el sitemap hasta su hora', () => {
    assert.equal(CATEGORY_INDEX_MIN, 3);
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      assert.equal(item.date, '2026-12-19');
      assert.equal(item.publishAt, spec.publishAt);
      assert.equal(item.category, spec.category);
      assert.equal(item.author, undefined);
      assert.equal(item.title.length >= 1, true);
      assert.ok(item.description.length >= 120 && item.description.length <= 160, `${spec.slug} ${item.description.length}`);
      const before = Date.parse(spec.publishAt) - 1000;
      assert.equal(isPostLive(item, before), false);
      assert.equal(isPostLive(item, Date.parse(spec.publishAt)), true);
      assert.equal(getPostBySlug(spec.slug, before), undefined);
      assert.equal(getPosts(before).some((entry) => entry.slug === spec.slug), false);
    }

    const early = '2026-12-19T09:59:59-03:00';
    const earlyPosts = getPosts(Date.parse(early));
    const earlyHtml = renderToStaticMarkup(createElement(BlogTeaser, { posts: earlyPosts }));
    const earlyHome = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
    const earlyUrls = urlsAt(early);
    for (const spec of POSTS) {
      assert.equal(earlyPosts.some((entry) => entry.slug === spec.slug), false, spec.slug);
      assert.doesNotMatch(earlyHtml, new RegExp(spec.slug));
      assert.doesNotMatch(earlyHome, new RegExp(spec.slug));
      assert.equal(earlyUrls.some((url) => url.endsWith(`/blog/${spec.slug}`)), false, spec.slug);
    }
    assert.equal(loadIndex('guias-de-compra', undefined, Date.parse(early)), null);
    assert.equal(earlyUrls.some((url) => url.includes(categoryPath('guias-de-compra'))), false);
  });

  it('entra a su hora, Guías de compra queda noindex con menos de 3 y Comparativas no cambia el umbral', async () => {
    const at10 = POSTS[0].publishAt;
    const at14 = POSTS[1].publishAt;
    const at18 = POSTS[2].publishAt;
    const before14 = '2026-12-19T13:59:59-03:00';
    const before18 = '2026-12-19T17:59:59-03:00';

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
      assert.equal(shown.title, bySlug(spec.slug).seoTitle ?? bySlug(spec.slug).title);
      assert.equal(shown.description, bySlug(spec.slug).description);
    }

    const guias10 = loadIndex('guias-de-compra', undefined, Date.parse(at10));
    assert.ok(guias10);
    assert.equal(guias10.category?.count, 1);
    assert.equal(guias10.featured?.slug, POSTS[0].slug);
    assert.equal(categoryIsIndexable(guias10.category?.count ?? 0), false);
    assert.equal(
      categoryIntro('guias-de-compra', 'Guías de compra'),
      'Notas de guías de compra sobre autos chinos en Argentina.'
    );
    assert.equal(urlsAt(at10).some((url) => url.includes(categoryPath('guias-de-compra'))), false);
    const guiasMeta = await withClock(at10, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'guias-de-compra' }) })
    );
    assert.deepEqual(guiasMeta.robots, { index: false, follow: true });

    const guias18 = loadIndex('guias-de-compra', undefined, Date.parse(at18));
    assert.ok(guias18);
    assert.equal(guias18.category?.count, 2);
    assert.equal(categoryIsIndexable(guias18.category?.count ?? 0), false);
    assert.deepEqual(
      [guias18.featured?.slug, ...guias18.cards.map((entry) => entry.slug)].sort(),
      [POSTS[0].slug, POSTS[2].slug].sort()
    );
    assert.equal(urlsAt(at18).some((url) => url.includes(categoryPath('guias-de-compra'))), false);
    const guiasHtml = await withClock(at18, () =>
      renderToStaticMarkup(createElement(ProposalIndexBody, { view: guias18 }))
    );
    assert.match(guiasHtml, new RegExp(`href="/blog/${POSTS[0].slug}"`));
    assert.match(guiasHtml, new RegExp(`href="/blog/${POSTS[2].slug}"`));
    assert.match(guiasHtml, />Guías de compra</);
    assert.match(guiasHtml, /href="\/blog\/categoria\/guias-de-compra"/);
    const guiasMeta18 = await withClock(at18, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'guias-de-compra' }) })
    );
    assert.deepEqual(guiasMeta18.robots, { index: false, follow: true });

    const comparativasBefore = loadIndex('comparativas', undefined, Date.parse(before14));
    assert.ok(comparativasBefore);
    assert.equal(comparativasBefore.category?.count, 1);
    assert.equal(comparativasBefore.featured?.slug, JOLION);
    const comparativas = loadIndex('comparativas', undefined, Date.parse(at18));
    assert.ok(comparativas);
    assert.equal(comparativas.category?.count, 2);
    assert.equal(categoryIsIndexable(comparativas.category?.count ?? 0), false);
    assert.equal(urlsAt(at18).some((url) => url.includes(categoryPath('comparativas'))), false);
    const comparativasMeta = await withClock(at18, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'comparativas' }) })
    );
    assert.deepEqual(comparativasMeta.robots, { index: false, follow: true });

    const formato = fs.readFileSync(path.join(process.cwd(), 'src/data/blog/FORMATO.md'), 'utf8');
    assert.match(formato, /`Guías de compra`/);
    assert.match(formato, /al menos 3 notas/);
  });

  it('publica portadas, crédito, fuentes plegadas y los precios en la moneda de la fuente', async () => {
    const registry = fs.readFileSync(path.join(process.cwd(), 'docs/blog/imagenes.md'), 'utf8');
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      const file = path.join(process.cwd(), 'public', item.image.src.replace(/^\//, ''));
      const meta = await sharp(file).metadata();
      assert.equal(meta.format, 'webp', spec.slug);
      assert.equal(meta.width, spec.width, spec.slug);
      assert.equal(meta.height, spec.height, spec.slug);
      assert.ok((meta.width ?? 0) >= 1200, spec.slug);
      assert.equal(item.image.width, meta.width, spec.slug);
      assert.equal(item.image.height, meta.height, spec.slug);
      assert.equal(item.image.alt, spec.alt, spec.slug);
      assert.equal(item.image.credit, spec.credit, spec.slug);
      assert.equal(item.sources.length, spec.sources, spec.slug);
      assert.equal(item.sources.length > SOURCE_LIST_OPEN_MAX, true, spec.slug);
      assert.match(registry, new RegExp(`\\| ${spec.slug} \\|`));
      assert.match(registry, new RegExp(spec.origin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      assert.match(registry, new RegExp(spec.credit));

      const joined = textsOf(item).join('\n');
      assert.doesNotMatch(joined, /\bUSD\b|\bARS\b/);
      assert.doesNotMatch(joined, /sin confirmar|a confirmar|nota interna|OBSOLETO/i);
      assert.doesNotMatch(joined, /https?:\/\/(?:www\.)?autoschinos\.ar/);

      const html = articleHtml(item);
      const titlePattern = item.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert.match(html, new RegExp(`<h1[^>]*>${titlePattern}</h1>`));
      assert.match(html, new RegExp(titlePattern));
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
      assert.equal(/\sopen(?:\s|=|>)/.test(details), false, spec.slug);
      assert.doesNotMatch(html, />https?:\/\//);
    }

    const electric = textsOf(bySlug(POSTS[0].slug)).join('\n');
    assert.match(electric, /Precio \(US\$\)/);
    assert.match(electric, /6 años o 150\.000 km/);
    assert.match(electric, /8 años o 200\.000 km, lo que ocurra primero/);

    const jac = textsOf(bySlug(POSTS[1].slug)).join('\n');
    assert.match(jac, /105 CV/);
    assert.equal(jac.includes('111 CV'), false);
    assert.match(jac, /asistente de arranque en pendiente \(HAC\)/);
    assert.match(jac, /Precio \(US\$\)/);
    assert.match(jac, /7 años o 150\.000 km/);

    const vans = textsOf(bySlug(POSTS[2].slug)).join('\n');
    assert.match(vans, /\$ 37\.900\.000/);
    assert.match(vans, /\$ 52\.700\.000/);
    assert.match(vans, /US\$ 31\.900/);
    assert.match(vans, /Los precios de KYC están en pesos/);
    assert.equal(vans.includes('US$ 37.900.000'), false);
    assert.equal(vans.includes('US$ 52.700.000'), false);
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

      const html = articleHtml(item);
      const rendered = anchors(html);
      for (const link of rendered) {
        if (/^https?:\/\//.test(link.href)) {
          assert.equal(link.rel.split(/\s+/).includes('nofollow'), true, `${spec.slug} ${link.href}`);
        } else {
          assert.equal(link.rel.split(/\s+/).includes('nofollow'), false, `${spec.slug} ${link.href}`);
        }
      }
      for (const source of item.sources) {
        if (!source.url) {
          assert.equal(html.includes(source.title), true, `${spec.slug} ${source.title}`);
          continue;
        }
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
          assert.equal(getBrandBySlug(brand) != null, true, part.href);
          if (model) {
            const found = getModelBySlugs(brand, model);
            assert.ok(found, part.href);
            assert.equal(isIndexableModel(found), true, part.href);
          }
          continue;
        }
        assert.equal(
          part.href === '/calculadora-ahorro' ||
            part.href === '/calculadora-tiempo-carga-auto-electrico' ||
            part.href === '/autos-chinos-electricos-argentina',
          true,
          part.href
        );
        assert.equal(
          urlsAt(AFTER).some((url) => url.endsWith(part.href)),
          true
        );
      }
    }

    const beforeGuides = '2026-12-19T09:59:59-03:00';
    for (const slug of [POSTS[0].slug, POSTS[2].slug]) {
      const before = await withClock(beforeGuides, () => articleHtml(bySlug(slug)));
      assert.doesNotMatch(before, /href="\/blog\/categoria\/guias-de-compra"/, slug);
    }
    const electric = await withClock(POSTS[0].publishAt, () => articleHtml(bySlug(POSTS[0].slug)));
    assert.match(electric, />Guías de compra</);
    assert.doesNotMatch(electric, /href="\/blog\/categoria\/guias-de-compra"/);
    const vans = await withClock(POSTS[2].publishAt, () => articleHtml(bySlug(POSTS[2].slug)));
    assert.match(vans, />Guías de compra</);
    assert.doesNotMatch(vans, /href="\/blog\/categoria\/guias-de-compra"/);

    const beforeCompare = '2026-12-17T13:59:59-03:00';
    const jacEarly = await withClock(beforeCompare, () => articleHtml(bySlug(POSTS[1].slug)));
    assert.doesNotMatch(jacEarly, /href="\/blog\/categoria\/comparativas"/);
    const jac = await withClock(POSTS[1].publishAt, () => articleHtml(bySlug(POSTS[1].slug)));
    assert.match(jac, />Comparativas</);
    assert.doesNotMatch(jac, /href="\/blog\/categoria\/comparativas"/);
  });
});

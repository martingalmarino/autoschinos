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
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { ProposalIndexBody } from '../src/components/blog-proposal/ProposalIndex';
import {
  DEFAULT_AUTHOR,
  getAllPosts,
  getPostBySlug,
  getPosts,
  isPostLive,
  latestMonthlyPricesPost,
  postPublishedDateTime,
} from '../src/lib/blog';
import { linkifyParagraph } from '../src/lib/blog-links';
import { articleCrumbs, loadIndex, presentArticle } from '../src/lib/blog-proposal';
import { categoryIntro, categoryIsIndexable, categoryPath } from '../src/lib/blog-seo';
import { brandPath, modelPath, slugify } from '../src/lib/catalog';
import { displayName } from '../src/lib/display-name';
import { previewArticleNow } from '../src/lib/preview-clock';
import { getAllModels, getModelBySlugs, isIndexableModel } from '../src/lib/models';
import { SOURCE_LIST_OPEN_MAX } from '../src/components/SourceList';

const SLUG = 'garantia-autos-chinos-argentina-por-marca';
const PUBLISH_AT = '2026-12-17T18:00:00-03:00';
const BEFORE = Date.parse('2026-12-17T17:59:59-03:00');
const AT = Date.parse(PUBLISH_AT);
const DECEMBER = 'precios-autos-chinos-argentina-diciembre-2026';
const CATEGORY = 'posventa';

const INTERNAL_LINKS = [
  '/marcas/chery/tiggo-7-pro',
  '/marcas/jac/js6-phev',
  '/marcas/jac/t9',
  '/marcas/changan/cs55-plus',
  '/marcas/changan/eado-plus',
  '/marcas/jac/x200',
  '/marcas/great-wall',
  '/marcas/chery/tiggo-8-pro',
  '/marcas/soueast/s06',
  '/marcas/geely',
];

const MODEL_LINKS: Array<[string, string, string, string]> = [
  ['/marcas/jac/x200', 'jac', 'x200', 'JAC X200'],
  ['/marcas/chery/tiggo-8-pro', 'chery', 'tiggo-8-pro', 'Chery Tiggo 8 Pro'],
  ['/marcas/soueast/s06', 'soueast', 's06', 'Soueast S06'],
];

const BANNED_PATHS = [
  '/marcas/jaecoo',
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
];

function post() {
  const found = getAllPosts().find((item) => item.slug === SLUG);
  assert.ok(found);
  return found;
}

function textsOf(item: ReturnType<typeof post>): string[] {
  const texts: string[] = [];
  for (const section of item.sections) {
    texts.push(...section.paragraphs);
    for (const block of section.blocks) {
      if (block.type === 'paragraph' || block.type === 'subheading' || block.type === 'callout') {
        texts.push(block.text);
      } else if (block.type === 'list') texts.push(...block.items);
      else if (block.type === 'keyfacts') texts.push(...block.items.map((fact) => fact.value));
      else if (block.type === 'table') {
        texts.push(...block.headers, ...block.rows.flat());
        if (block.caption) texts.push(block.caption);
        if (block.note) texts.push(block.note);
      }
    }
  }
  return texts;
}

function articleHtml() {
  return renderToStaticMarkup(
    createElement(ProposalArticleBody, {
      view: presentArticle(post()),
      path: `/blog/${SLUG}`,
    })
  );
}

function decodeAttr(value: string): string {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

function anchors(html: string): Array<{ href: string; rel: string }> {
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const found: Array<{ href: string; rel: string }> = [];
  for (const match of visible.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = match[1] ?? '';
    const href = attrs.match(/(?:^|\s)href="([^"]*)"/i)?.[1];
    if (!href) continue;
    const rel = attrs.match(/(?:^|\s)rel="([^"]*)"/i)?.[1] ?? '';
    found.push({ href: decodeAttr(href), rel: decodeAttr(rel) });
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

describe('Garantía de autos chinos por marca', () => {
  it('queda fuera del sitio hasta las 18:00 ART y Posventa no existe todavía', async () => {
    const item = post();
    assert.equal(item.slug, SLUG);
    assert.equal(item.date, '2026-12-17');
    assert.equal(item.publishAt, PUBLISH_AT);
    assert.equal(item.category, 'Posventa');
    assert.equal(slugify(item.category), CATEGORY);
    assert.equal(item.author, undefined);
    assert.equal(postPublishedDateTime(item), PUBLISH_AT);
    assert.equal(isPostLive(item, BEFORE), false);
    assert.equal(isPostLive(item, AT), true);
    assert.equal(getPosts(BEFORE).some((entry) => entry.slug === SLUG), false);
    assert.equal(getPosts().some((entry) => entry.slug === SLUG), false);
    assert.equal(getPostBySlug(SLUG), undefined);
    assert.equal(getPostBySlug(SLUG, BEFORE), undefined);
    assert.equal(getPostBySlug(SLUG, AT)?.slug, SLUG);
    assert.equal(latestMonthlyPricesPost(getPosts(BEFORE))?.slug, DECEMBER);
    assert.equal(latestMonthlyPricesPost(getPosts(AT))?.slug, DECEMBER);

    const hidden = loadIndex();
    assert.equal(hidden?.facets.some((facet) => facet.slug === CATEGORY), false);
    assert.equal(loadIndex(CATEGORY), null);
    assert.equal(loadIndex(CATEGORY, undefined, BEFORE), null);

    const hiddenMeta = await postMetadata({ params: Promise.resolve({ slug: SLUG }) });
    assert.equal(hiddenMeta.title, 'Artículo no encontrado');

    const urlsBefore = sitemap().map((entry) => entry.url);
    assert.equal(urlsBefore.some((url) => url.endsWith(`/blog/${SLUG}`)), false);
    assert.equal(urlsBefore.some((url) => url.includes(categoryPath(CATEGORY))), false);

    const homeBefore = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
    assert.doesNotMatch(homeBefore, new RegExp(SLUG));
    const teaserBefore = renderToStaticMarkup(createElement(BlogTeaser, { posts: getPosts() }));
    assert.doesNotMatch(teaserBefore, new RegExp(SLUG));

    const crumbsBefore = articleCrumbs(item, `/blog/${SLUG}`);
    assert.equal(crumbsBefore[2]?.name, 'Posventa');
    assert.equal(crumbsBefore[2]?.href, undefined);

    const htmlBefore = articleHtml();
    assert.match(htmlBefore, />Posventa</);
    assert.doesNotMatch(htmlBefore, new RegExp(`href="${categoryPath(CATEGORY)}"`));

    const visible = loadIndex(undefined, undefined, AT);
    assert.equal(visible?.featured?.slug, SLUG);
    const facet = visible?.facets.find((entry) => entry.slug === CATEGORY);
    assert.equal(facet?.name, 'Posventa');
    assert.equal(facet?.count, 1);
    assert.equal(categoryIsIndexable(facet?.count ?? 0), false);
    const categoryView = loadIndex(CATEGORY, undefined, AT);
    assert.ok(categoryView);
    assert.equal(categoryView.featured?.slug, SLUG);
    assert.equal(categoryView.posts.filter((entry) => entry.category === 'Posventa').length, 1);

    const crumbsAfter = articleCrumbs(item, `/blog/${SLUG}`, getPosts(AT));
    assert.equal(crumbsAfter[2]?.name, 'Posventa');
    assert.equal(crumbsAfter[2]?.href, undefined);

    await withClock(PUBLISH_AT, () => {
      const homeAfter = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
      assert.match(homeAfter, new RegExp(`href="/blog/${DECEMBER}"`));
      assert.doesNotMatch(homeAfter, new RegExp(`href="/blog/${SLUG}"`));
      const teaser = renderToStaticMarkup(createElement(BlogTeaser, { posts: getPosts() }));
      assert.match(teaser, new RegExp(`href="/blog/${SLUG}"`));
      assert.match(teaser, />Posventa</);
      const urls = sitemap().map((entry) => entry.url);
      assert.equal(urls.filter((url) => url.endsWith(`/blog/${SLUG}`)).length, 1);
      assert.equal(urls.some((url) => url.includes(categoryPath(CATEGORY))), false);
      const indexHtml = renderToStaticMarkup(createElement(ProposalIndexBody, { view: loadIndex()! }));
      assert.match(indexHtml, />Posventa</);
      assert.doesNotMatch(indexHtml, new RegExp(`href="${categoryPath(CATEGORY)}"`));
      const categoryHtml = renderToStaticMarkup(
        createElement(ProposalIndexBody, { view: loadIndex(CATEGORY)! })
      );
      assert.match(categoryHtml, /<h1[^>]*>Posventa<\/h1>/);
      assert.match(categoryHtml, new RegExp(`href="/blog/${SLUG}"`));
      assert.match(categoryHtml, /Notas de posventa sobre autos chinos en Argentina/);
    });

    const meta = await withClock(PUBLISH_AT, () =>
      postMetadata({ params: Promise.resolve({ slug: SLUG }) })
    );
    assert.equal(meta.title, item.title);
    assert.equal(meta.robots, undefined);
    const categoryMeta = await withClock(PUBLISH_AT, () =>
      categoryMetadata({ params: Promise.resolve({ category: CATEGORY }) })
    );
    assert.deepEqual(categoryMeta.robots, { index: false, follow: true });
    assert.deepEqual(categoryMeta.title, { absolute: 'Posventa: notas de autos chinos en Argentina' });
    assert.equal(categoryIntro(CATEGORY, 'Posventa'), 'Notas de posventa sobre autos chinos en Argentina.');

    assert.equal(sitemap().map((entry) => entry.url).some((url) => url.endsWith(`/blog/${SLUG}`)), false);
  });

  it('publica la portada de 1344×768, el crédito, la tabla y 24 fuentes plegadas', async () => {
    const item = post();
    const file = path.join(process.cwd(), 'public', item.image.src.replace(/^\//, ''));
    const meta = await sharp(file).metadata();
    assert.equal(meta.format, 'webp');
    assert.equal(meta.width, 1344);
    assert.equal(meta.height, 768);
    assert.equal(item.image.width, meta.width);
    assert.equal(item.image.height, meta.height);
    assert.equal(item.image.alt, 'Taller oficial de posventa con un SUV negro sobre una plataforma elevadora y un técnico revisando un auto blanco');
    assert.equal(item.image.credit, 'Imagen: GWM Argentina');
    assert.equal(item.sources.length, 24);
    assert.equal(item.sources.length > SOURCE_LIST_OPEN_MAX, true);

    const joined = textsOf(item).join('\n');
    assert.match(joined, /va de 3 a 8 años según la marca y el modelo/);
    assert.equal(joined.includes('3 a 7 años'), false);
    assert.match(joined, /8 años o 150\.000 km/);
    assert.doesNotMatch(joined, /sin confirmar|a confirmar|nota interna|OBSOLETO|pendiente/i);
    assert.doesNotMatch(joined, /\b\d+\s+fuentes\b/i);

    const registry = fs.readFileSync(path.join(process.cwd(), 'docs/blog/imagenes.md'), 'utf8');
    assert.match(registry, new RegExp(`\\| ${SLUG} \\|`));
    assert.match(registry, /https:\/\/gwm\.com\.ar\/posventa-gwm\.jpg/);
    const formato = fs.readFileSync(path.join(process.cwd(), 'src/data/blog/FORMATO.md'), 'utf8');
    assert.match(formato, /Categorías en uso: `Novedades`, `Lanzamientos`, `Precios`, `Comparativas`, `Posventa`/);

    const html = articleHtml();
    assert.match(html, /alt="Taller oficial de posventa con un SUV negro sobre una plataforma elevadora y un técnico revisando un auto blanco"/);
    assert.match(html, /width="1344"/);
    assert.match(html, /height="768"/);
    assert.match(html, /Imagen: GWM Argentina/);
    assert.match(html, /Redacción Autoschinos/);
    assert.equal(presentArticle(item).author, DEFAULT_AUTHOR);
    assert.match(html, /data-block="table"/);
    assert.match(html, /Garantía de los autos chinos en Argentina por marca y modelo/);
    assert.match(html, /Garantía del vehículo/);
    assert.match(html, /ORA 5 HEV/);
    assert.match(html, /8 años o 150\.000 km/);
    const marker = html.search(/Fuentes \(24\)/);
    assert.notEqual(marker, -1);
    const details = html.slice(html.lastIndexOf('<details', marker)).match(/<details\b[^>]*>/)?.[0] ?? '';
    assert.match(details, /<details\b/);
    assert.equal(/\sopen(?:\s|=|>)/.test(details), false);
    assert.match(html, /<summary\b/);
    assert.doesNotMatch(html, /sin confirmar|nota interna|OBSOLETO|pendiente de confirmar|a confirmar/i);
    assert.equal(html.includes(PUBLISH_AT), true);
  });

  it('enlaza fichas indexables y pone nofollow en cada enlace externo', () => {
    const item = post();
    const links: Array<{ href: string; label: string; kind: string }> = [];
    for (const text of textsOf(item)) {
      for (const part of linkifyParagraph(text)) {
        if (part.kind === 'text') {
          assert.doesNotMatch(part.value, /https?:\/\//);
          continue;
        }
        assert.equal(/^https?:\/\//.test(part.label), false, part.label);
        links.push({ href: part.href, label: part.label, kind: part.kind });
      }
    }

    const internal = links.filter((link) => link.kind === 'internal');
    assert.deepEqual(
      internal.map((link) => link.href),
      INTERNAL_LINKS
    );
    for (const href of BANNED_PATHS) {
      assert.equal(internal.some((link) => link.href === href || link.href.startsWith(`${href}/`)), false, href);
      assert.equal(textsOf(item).join('\n').includes(href), false, href);
    }

    for (const [href, brand, model, label] of MODEL_LINKS) {
      const found = getModelBySlugs(brand, model);
      assert.ok(found, href);
      assert.equal(isIndexableModel(found), true, href);
      assert.equal(found.noindex, undefined, href);
      assert.equal(modelPath(found), href);
      assert.equal(internal.find((link) => link.href === href)?.label, label);
      assert.equal(internal.find((link) => link.href === href)?.label, displayName(found.brand, found.nombre));
    }
    assert.equal(internal.find((link) => link.href === '/marcas/great-wall')?.label, 'Great Wall');
    assert.equal(internal.find((link) => link.href === '/marcas/geely')?.label, 'Geely');
    assert.equal(brandPath('Great Wall'), '/marcas/great-wall');
    assert.equal(brandPath('Geely'), '/marcas/geely');
    assert.equal(getAllModels().some((model) => modelPath(model) === '/marcas/great-wall/wingle-7' && model.noindex === true), true);

    const html = articleHtml();
    const rendered = anchors(html);
    const external = rendered.filter((link) => /^https?:\/\//.test(link.href));
    const renderedInternal = rendered.filter((link) => link.href.startsWith('/'));
    assert.ok(external.length >= item.sources.length);
    for (const link of external) {
      assert.equal(link.rel.split(/\s+/).includes('nofollow'), true, link.href);
      assert.equal(link.href.includes('autoschinos.ar'), false, link.href);
    }
    for (const link of renderedInternal) {
      assert.equal(link.rel.split(/\s+/).includes('nofollow'), false, link.href);
    }
    for (const source of item.sources) {
      assert.ok(source.url);
      const link = external.find((item) => item.href === source.url);
      assert.ok(link, source.url);
      assert.equal(link.rel, 'noopener noreferrer nofollow', source.url);
    }
    const note = item.sections
      .flatMap((section) => section.blocks)
      .find((block) => block.type === 'table' && block.note);
    assert.ok(note && note.type === 'table' && note.note);
    const noteLinks = linkifyParagraph(note.note).filter((part) => part.kind === 'external');
    assert.ok(noteLinks.length > 5);
    for (const part of noteLinks) {
      const link = external.find((item) => item.href === part.href);
      assert.ok(link, part.href);
      assert.equal(link.rel, 'noopener noreferrer nofollow', part.href);
    }
    for (const href of INTERNAL_LINKS) {
      const link = renderedInternal.find((item) => item.href === href);
      assert.ok(link, href);
      assert.equal(link.rel.includes('nofollow'), false, href);
    }
  });

  it('la ruta de preview solo adelanta el reloj con VERCEL_ENV=preview', () => {
    assert.equal(previewArticleNow(PUBLISH_AT, undefined), null);
    assert.equal(previewArticleNow(PUBLISH_AT, 'production'), null);
    assert.equal(previewArticleNow(PUBLISH_AT, 'development'), null);
    assert.equal(previewArticleNow(undefined, 'preview')! >= AT, true);
    assert.equal(previewArticleNow('no-es-una-fecha', 'preview')! >= AT, true);
    assert.equal(previewArticleNow('2026-12-17T17:59:00-03:00', 'preview'), Date.parse('2026-12-17T17:59:00-03:00'));
    assert.equal(previewArticleNow(PUBLISH_AT, 'preview'), AT);
    assert.equal(getPostBySlug(SLUG, previewArticleNow(undefined, 'preview')!)?.slug, SLUG);
    assert.equal(getPostBySlug(SLUG, previewArticleNow('2026-12-17T17:59:00-03:00', 'preview')!), undefined);
    const urls = sitemap().map((entry) => entry.url);
    assert.equal(urls.some((url) => url.includes('/blog/preview/')), false);
  });
});

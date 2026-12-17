import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import sitemap from '../src/app/sitemap';
import BlogTeaser from '../src/components/BlogTeaser';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getSheet } from '../src/data/technical';
import {
  getAllPosts,
  getPostBySlug,
  getPosts,
  isPostLive,
  latestMonthlyPricesPost,
  parsePost,
  postPublishedDateTime,
} from '../src/lib/blog';
import { linkifyParagraph } from '../src/lib/blog-links';
import { categoryIsIndexable } from '../src/lib/blog-seo';
import { loadIndex, presentArticle, proposalIndexMetadata } from '../src/lib/blog-proposal';
import { brandPath, modelPath } from '../src/lib/catalog';
import { displayName } from '../src/lib/display-name';
import { previewArticleNow } from '../src/lib/preview-clock';
import { priceMismatches } from '../src/lib/price-agreement';
import { getAllModels, getModelBySlugs } from '../src/lib/models';
import { publicProfile } from '../src/lib/technical/editorial';

const SLUG = 'haval-jolion-hev-vs-chery-tiggo-4-pro';
const PUBLISH_AT = '2026-12-17T14:00:00-03:00';
const BEFORE = Date.parse('2026-12-17T13:59:59-03:00');
const AT = Date.parse(PUBLISH_AT);
const DECEMBER = 'precios-autos-chinos-argentina-diciembre-2026';

const MODEL_LINKS: Array<[string, string, string]> = [
  ['/marcas/chery/tiggo-4-pro', 'chery', 'tiggo-4-pro'],
  ['/marcas/haval/jolion-pro-hev', 'haval', 'jolion-pro-hev'],
  ['/marcas/haval/h6', 'haval', 'h6'],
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

describe('Haval Jolion HEV vs Chery Tiggo 4 Pro', () => {
  it('queda fuera del sitio hasta las 14:00 ART y no mueve la nota de precios', () => {
    const item = post();
    assert.equal(item.date, '2026-12-17');
    assert.equal(item.publishAt, PUBLISH_AT);
    assert.equal(item.category, 'Comparativas');
    assert.equal(postPublishedDateTime(item), PUBLISH_AT);
    assert.equal(isPostLive(item, BEFORE), false);
    assert.equal(isPostLive(item, AT), true);
    assert.equal(getPosts(BEFORE).some((entry) => entry.slug === SLUG), false);
    assert.equal(getPosts().some((entry) => entry.slug === SLUG), false);
    assert.equal(getPosts(AT)[0]?.slug, SLUG);
    assert.equal(latestMonthlyPricesPost(getPosts(BEFORE))?.slug, DECEMBER);
    assert.equal(latestMonthlyPricesPost(getPosts(AT))?.slug, DECEMBER);
    assert.equal(latestMonthlyPricesPost(getPosts())?.slug, DECEMBER);

    const hidden = loadIndex();
    assert.equal(hidden?.featured?.slug, DECEMBER);
    assert.equal(hidden?.facets.some((facet) => facet.slug === 'comparativas'), false);

    const visible = loadIndex(undefined, undefined, AT);
    assert.equal(visible?.featured?.slug, SLUG);
    assert.equal(categoryIsIndexable(visible?.facets.find((facet) => facet.slug === 'comparativas')?.count ?? 0), false);

    const homeBefore = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
    assert.match(homeBefore, new RegExp(`href="/blog/${DECEMBER}"`));
    assert.match(homeBefore, /lista actualizada de diciembre 2026/);
    assert.doesNotMatch(homeBefore, new RegExp(SLUG));

    const previous = process.env.BLOG_AS_OF;
    process.env.BLOG_AS_OF = PUBLISH_AT;
    try {
      const homeAfter = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
      assert.match(homeAfter, new RegExp(`href="/blog/${DECEMBER}"`));
      assert.match(homeAfter, /lista actualizada de diciembre 2026/);
      assert.doesNotMatch(homeAfter, new RegExp(`href="/blog/${SLUG}"`));
      const teaser = renderToStaticMarkup(createElement(BlogTeaser, { posts: getPosts() }));
      assert.match(teaser, new RegExp(`href="/blog/${SLUG}"`));
      const urls = sitemap().map((entry) => entry.url);
      assert.equal(urls.filter((url) => url.endsWith(`/blog/${SLUG}`)).length, 1);
      assert.equal(urls.some((url) => url.includes('/blog/categoria/comparativas')), false);
      assert.deepEqual(proposalIndexMetadata('comparativas').robots, { index: false, follow: true });
    } finally {
      if (previous == null) delete process.env.BLOG_AS_OF;
      else process.env.BLOG_AS_OF = previous;
    }

    assert.equal(sitemap().map((entry) => entry.url).some((url) => url.endsWith(`/blog/${SLUG}`)), false);
  });

  it('rechaza un publishAt mal formado o de otro día', () => {
    const raw = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), 'src/data/blog/posts', `${SLUG}.json`), 'utf8')
    ) as Record<string, unknown>;
    assert.throws(() => parsePost({ ...raw, publishAt: '2026-12-17T14:00:00Z' }, `${SLUG}.json`), /publishAt/);
    assert.throws(() => parsePost({ ...raw, publishAt: '2026-12-18T14:00:00-03:00' }, `${SLUG}.json`), /date/);
  });

  it('publica la portada de 1920×1280, el crédito y las fuentes plegadas', async () => {
    const item = post();
    const file = path.join(process.cwd(), 'public', item.image.src.replace(/^\//, ''));
    const meta = await sharp(file).metadata();
    assert.equal(meta.format, 'webp');
    assert.equal(meta.width, 1920);
    assert.equal(meta.height, 1280);
    assert.equal(item.image.width, meta.width);
    assert.equal(item.image.height, meta.height);
    assert.equal(item.image.credit, 'Imagen: GWM Argentina');
    assert.equal(item.sources.length, 6);

    const registry = fs.readFileSync(path.join(process.cwd(), 'docs/blog/imagenes.md'), 'utf8');
    assert.match(registry, new RegExp(`\\| ${SLUG} \\|`));
    assert.match(registry, /https:\/\/gwm\.com\.ar\/jolionhev-gal4\.webp/);
    assert.match(registry, /Imagen: GWM Argentina/);
    assert.match(registry, /17\/12\/2026/);

    const html = renderToStaticMarkup(
      createElement(ProposalArticleBody, { view: presentArticle(item), path: `/blog/${SLUG}` })
    );
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
    assert.equal(h1, item.title);
    assert.match(h1, /Haval Jolion HEV/);
    assert.match(h1, /Chery Tiggo 4 Pro/);
    assert.equal(h1.includes('\u00a0'), false);
    assert.equal(h1.includes('HavalHaval') || h1.includes('CheryChery'), false);
    assert.match(html, /alt="Haval Jolion HEV gris, visto de costado, circulando por una calle entre edificios de vidrio"/);
    assert.match(html, /width="1920"/);
    assert.match(html, /height="1280"/);
    assert.match(html, /Imagen: GWM Argentina/);
    const marker = html.search(/Fuentes \(6\)/);
    assert.notEqual(marker, -1);
    const details = html.slice(html.lastIndexOf('<details', marker)).match(/<details\b[^>]*>/)?.[0] ?? '';
    assert.match(details, /<details\b/);
    assert.equal(/\sopen(?:\s|=|>)/.test(details), false);
    assert.doesNotMatch(html, /sin confirmar|nota interna|OBSOLETO|pendiente de confirmar/i);
    assert.equal(html.includes('2026-12-17T14:00:00-03:00'), true);
  });

  it('los seis enlaces internos existen, se leen con displayName y no van a una ficha noindex', () => {
    const item = post();
    const links: Array<{ href: string; label: string }> = [];
    for (const text of textsOf(item)) {
      for (const part of linkifyParagraph(text)) {
        if (part.kind === 'text') {
          assert.doesNotMatch(part.value, /https?:\/\//);
          continue;
        }
        assert.equal(part.kind, 'internal', part.href);
        assert.equal(part.label.includes('\u00a0'), false);
        assert.equal(/\s{2}/.test(part.label), false);
        links.push({ href: part.href, label: part.label });
      }
    }
    assert.deepEqual(
      links.map((link) => link.href),
      [
        '/marcas/chery/tiggo-4-pro',
        '/marcas/haval/jolion-pro-hev',
        `/blog/${DECEMBER}`,
        '/marcas/haval',
        '/marcas/chery',
        '/marcas/haval/h6',
      ]
    );

    for (const [href, brand, model] of MODEL_LINKS) {
      const found = getModelBySlugs(brand, model);
      assert.ok(found, href);
      assert.equal(found.noindex, undefined, href);
      assert.equal(modelPath(found), href);
      const link = links.find((item) => item.href === href);
      assert.equal(link?.label, displayName(found.brand, found.nombre));
      assert.match(link?.label ?? '', / /);
    }
    assert.equal(links.find((link) => link.href === '/marcas/haval')?.label, 'Haval');
    assert.equal(links.find((link) => link.href === '/marcas/chery')?.label, 'Chery');
    assert.equal(brandPath('Haval'), '/marcas/haval');
    assert.equal(brandPath('Chery'), '/marcas/chery');
    assert.equal(getPosts(AT).some((entry) => entry.slug === DECEMBER), true);

    const mismatches = priceMismatches(getAllModels(), item);
    assert.deepEqual(mismatches, []);
    const tiggo = getModelBySlugs('chery', 'tiggo-4-pro');
    const pro = getModelBySlugs('haval', 'jolion-pro-hev');
    assert.ok(tiggo && pro);
    assert.equal(publicProfile(tiggo, getSheet(tiggo.id)).precios[0]?.amount, 'USD 29.200');
    assert.equal(publicProfile(pro, getSheet(pro.id)).precios[0]?.amount, 'USD 32.990');
    assert.equal(publicProfile(pro, getSheet(pro.id)).precios[0]?.bonificado, 'USD 30.990');
    const joined = textsOf(item).join('\n');
    assert.match(joined, /28\.990/);
    assert.match(joined, /29\.200/);
    assert.match(joined, /32\.990/);
    assert.match(joined, /30\.990/);
  });

  it('la ruta de preview solo adelanta el reloj con VERCEL_ENV=preview', () => {
    assert.equal(previewArticleNow(PUBLISH_AT, undefined), null);
    assert.equal(previewArticleNow(PUBLISH_AT, 'production'), null);
    assert.equal(previewArticleNow(PUBLISH_AT, 'development'), null);
    assert.equal(previewArticleNow(undefined, 'preview')! >= AT, true);
    assert.equal(previewArticleNow('no-es-una-fecha', 'preview')! >= AT, true);
    assert.equal(previewArticleNow('2026-12-17T13:59:00-03:00', 'preview'), Date.parse('2026-12-17T13:59:00-03:00'));
    assert.equal(previewArticleNow(PUBLISH_AT, 'preview'), AT);
    assert.equal(getPostBySlug(SLUG, previewArticleNow(undefined, 'preview')!)?.slug, SLUG);
    assert.equal(getPostBySlug(SLUG, previewArticleNow('2026-12-17T13:59:00-03:00', 'preview')!), undefined);
    const urls = sitemap().map((entry) => entry.url);
    assert.equal(urls.some((url) => url.includes('/blog/preview/')), false);
  });
});

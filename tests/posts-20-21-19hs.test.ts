import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import sitemap from '../src/app/sitemap';
import { generateMetadata as postMetadata } from '../src/app/blog/[slug]/page';
import BlogTeaser from '../src/components/BlogTeaser';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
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
import { presentArticle } from '../src/lib/blog-proposal';
import { displayName } from '../src/lib/display-name';
import { getAllModels, getBrandBySlug, getModelBySlugs, isIndexableModel } from '../src/lib/models';

const DICIEMBRE = 'precios-autos-chinos-argentina-diciembre-2026';

const POSTS = [
  {
    slug: 'mg-zs-vs-kaiyi-x3-pro',
    date: '2026-12-20',
    publishAt: '2026-12-20T19:00:00-03:00',
    category: 'Comparativas',
    credit: 'Imagen: MG Motor Argentina',
    alt: 'MG ZS rojo visto de perfil y MG ZS negro visto desde atrás, frente a un edificio de chapas grises',
    origin: 'https://d32t3vbefah0xk.cloudfront.net/AR/brochure/new-mg-zs.pdf',
    width: 3000,
    height: 1687,
    sources: 4,
    required: [
      '/marcas/mg/new-mg-zs',
      '/marcas/kaiyi/x3-pro',
      '/marcas/kaiyi/x3',
      '/marcas/mg',
      '/blog/precios-autos-chinos-argentina-diciembre-2026',
    ],
  },
  {
    slug: 'byd-atto-2-dmi-vs-soueast-s06',
    date: '2026-12-21',
    publishAt: '2026-12-21T19:00:00-03:00',
    category: 'Comparativas',
    credit: 'Imagen: BYD Argentina',
    alt: 'BYD Atto 2 DM-i celeste visto de perfil frente a un edificio con paneles de colores',
    origin: 'https://www.byd.com/material/byd-site/ar/atto-2-dmi/new-product-page/banner3-pc.jpg',
    width: 1920,
    height: 1080,
    sources: 5,
    required: [
      '/marcas/byd/atto-2-dm-i',
      '/marcas/soueast/s06',
      '/marcas/changan/cs55-plus',
      '/marcas/soueast',
      '/marcas/byd',
      '/marcas/byd/song-pro-dm-i',
      '/blog/precios-autos-chinos-argentina-diciembre-2026',
    ],
  },
] as const;

const BANNED = [
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/marcas/jaecoo',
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

describe('Posts de las 19:00 del 20/12 y del 21/12', () => {
  it('queda fuera del índice, la home y el sitemap hasta su hora', () => {
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      assert.equal(item.date, spec.date);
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

    for (const spec of POSTS) {
      const before = spec.slug === POSTS[0].slug ? '2026-12-20T18:59:59-03:00' : '2026-12-21T18:59:59-03:00';
      const earlyPosts = getPosts(Date.parse(before));
      const earlyHtml = renderToStaticMarkup(createElement(BlogTeaser, { posts: earlyPosts }));
      const earlyHome = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
      const beforeUrls = urlsAt(before);
      assert.equal(earlyPosts.some((entry) => entry.slug === spec.slug), false, spec.slug);
      assert.doesNotMatch(earlyHtml, new RegExp(spec.slug));
      assert.doesNotMatch(earlyHome, new RegExp(spec.slug));
      assert.equal(beforeUrls.some((url) => url.endsWith(`/blog/${spec.slug}`)), false, spec.slug);
    }
  });

  it('entra a su hora al índice y al sitemap', async () => {
    for (const spec of POSTS) {
      const posts = getPosts(Date.parse(spec.publishAt));
      assert.equal(posts.some((entry) => entry.slug === spec.slug), true, spec.slug);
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

    assert.equal(
      getPosts(Date.parse(POSTS[0].publishAt)).some((entry) => entry.slug === POSTS[1].slug),
      false
    );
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
      assert.doesNotMatch(joined, /sin confirmar|a confirmar|pendiente|nota interna|OBSOLETO/i);
      assert.doesNotMatch(joined, /https?:\/\/(?:www\.)?autoschinos\.ar/);
      assert.doesNotMatch(joined, /\*\*/);
      assert.match(joined, /US\$ /);

      const priceTables = item.sections.flatMap((section) =>
        section.blocks.filter((block) => block.type === 'table' && block.headers.some((header) => /precio/i.test(header)))
      );
      assert.ok(priceTables.length > 0, spec.slug);
      for (const table of priceTables) {
        if (table.type !== 'table') continue;
        const priceIndex = table.headers.findIndex((header) => /precio/i.test(header));
        for (const row of table.rows) {
          assert.match(row[priceIndex] ?? '', /^(US\$|\$) /, `${spec.slug} ${row[priceIndex]}`);
        }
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

  it('enlaza solo páginas internas indexables y pone nofollow en cada externo', async () => {
    for (const spec of POSTS) {
      const at = Date.parse(spec.publishAt);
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
      for (const href of spec.required) {
        assert.equal(links.some((link) => link.href === href), true, `${spec.slug} ${href}`);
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
            const expected = displayName(found.brand, found.nombre);
            if (part.href !== '/marcas/mg/new-mg-zs') {
              assert.equal(part.label, expected, part.href);
            } else {
              assert.equal(['MG ZS', expected].includes(part.label), true, part.label);
            }
          } else {
            assert.equal(part.label, brandName, part.href);
          }
          continue;
        }
        assert.fail(`${spec.slug} ${part.href}`);
      }
    }

    const mg = await withClock(POSTS[0].publishAt, () => articleHtml(bySlug(POSTS[0].slug)));
    assert.match(mg, /href="\/blog\/categoria\/comparativas"/);
    const byd = await withClock(POSTS[1].publishAt, () => articleHtml(bySlug(POSTS[1].slug)));
    assert.match(byd, /href="\/blog\/categoria\/comparativas"/);
  });
});

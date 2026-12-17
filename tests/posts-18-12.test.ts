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
import RichText from '../src/components/blog-proposal/RichText';
import { SOURCE_LIST_OPEN_MAX } from '../src/components/SourceList';
import {
  blogPostHrefIsLive,
  blogPostSlugFromHref,
  DEFAULT_AUTHOR,
  getAllPosts,
  getPostBySlug,
  getPosts,
  isPostLive,
  type BlogPost,
} from '../src/lib/blog';
import { linkifyParagraph } from '../src/lib/blog-links';
import { loadIndex, presentArticle } from '../src/lib/blog-proposal';
import { categoryIntro, categoryIsIndexable, categoryPath } from '../src/lib/blog-seo';
import { brandPath, modelPath } from '../src/lib/catalog';
import { displayName } from '../src/lib/display-name';
import { getAllModels, getModelBySlugs, isIndexableModel } from '../src/lib/models';

const GARANTIA = 'garantia-autos-chinos-argentina-por-marca';
const DICIEMBRE = 'precios-autos-chinos-argentina-diciembre-2026';

const POSTS = [
  {
    slug: 'consumo-autos-chinos-hibridos-argentina',
    publishAt: '2026-12-18T10:00:00-03:00',
    category: 'Consumo',
    credit: 'Imagen: Chery Argentina',
    alt: 'Chery Tiggo 4 Pro plateado, visto de costado, circulando por una autopista elevada con el skyline de una ciudad al fondo',
    origin: 'https://chery.com.ar/storage/uploads/version/1446b0dbc0ace3746.24611984.webp',
  },
  {
    slug: 'cuanto-cuesta-service-auto-chino',
    publishAt: '2026-12-18T14:00:00-03:00',
    category: 'Posventa',
    credit: 'Imagen: Deepal Argentina',
    alt: 'Deepal S05 plateado, visto de costado, sobre un fondo claro',
    origin: 'https://deepal.com.ar/s05/mantenimiento-s05.webp',
  },
  {
    slug: 'geely-icon-ex5-argentina',
    publishAt: '2026-12-18T18:00:00-03:00',
    category: 'Novedades',
    credit: 'Imagen: Geely Argentina',
    alt: 'Geely ICON plateado en vista frontal de tres cuartos, en un estudio blanco',
    origin: 'https://api.wbsuite.app/public/9b638ae47780949-compressed.webp',
  },
] as const;

const BANNED = [
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
];

const MODEL_LINKS: Array<[string, string, string, string]> = [
  ['/marcas/chery/tiggo-4-pro', 'chery', 'tiggo-4-pro', 'Chery Tiggo 4 Pro'],
  ['/marcas/chery/tiggo-8-pro', 'chery', 'tiggo-8-pro', 'Chery Tiggo 8 Pro'],
  ['/marcas/jac/x200', 'jac', 'x200', 'JAC X200'],
  ['/marcas/soueast/s06', 'soueast', 's06', 'Soueast S06'],
  ['/marcas/byd/yuan-pro', 'byd', 'yuan-pro', 'BYD Yuan Pro'],
  ['/marcas/byd/dolphin-mini', 'byd', 'dolphin-mini', 'BYD Dolphin Mini'],
  ['/marcas/ora/ora-3-good-cat', 'ora', 'ora-3-good-cat', 'ORA 3 (Good Cat)'],
];

/** El artículo nombra la versión de catálogo; el H1 de la ficha agrega el paréntesis. */
const CATALOG_NAME_LINKS: Array<[string, string, string, string]> = [
  ['/marcas/mg/new-mg-3', 'mg', 'new-mg-3', 'New MG 3'],
  ['/marcas/mg/new-mg-zs', 'mg', 'new-mg-zs', 'New MG ZS'],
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

describe('Posts del 18/12', () => {
  it('queda fuera de /blog, la home y el sitemap hasta su hora', () => {
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      assert.equal(item.date, '2026-12-18');
      assert.equal(item.publishAt, spec.publishAt);
      assert.equal(item.category, spec.category);
      assert.equal(item.author, undefined);
      const before = Date.parse(spec.publishAt) - 1000;
      assert.equal(isPostLive(item, before), false);
      assert.equal(isPostLive(item, Date.parse(spec.publishAt)), true);
      assert.equal(getPosts().some((entry) => entry.slug === spec.slug), false);
      assert.equal(getPostBySlug(spec.slug), undefined);
    }

    const early = '2026-12-18T09:59:59-03:00';
    const earlyPosts = getPosts(Date.parse(early));
    for (const spec of POSTS) {
      assert.equal(earlyPosts.some((entry) => entry.slug === spec.slug), false, spec.slug);
    }
    const earlyIndex = loadIndex(undefined, undefined, Date.parse(early));
    const earlyHtml = renderToStaticMarkup(
      createElement(BlogTeaser, { posts: earlyPosts })
    );
    const earlyHome = renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }));
    const earlyUrls = urlsAt(early);
    for (const spec of POSTS) {
      assert.equal(earlyIndex?.featured?.slug === spec.slug, false, spec.slug);
      assert.equal(earlyIndex?.cards.some((entry) => entry.slug === spec.slug), false, spec.slug);
      assert.doesNotMatch(earlyHtml, new RegExp(spec.slug));
      assert.doesNotMatch(earlyHome, new RegExp(spec.slug));
      assert.equal(earlyUrls.some((url) => url.endsWith(`/blog/${spec.slug}`)), false, spec.slug);
    }
    assert.equal(loadIndex('consumo', undefined, Date.parse(early)), null);
    assert.equal(earlyUrls.some((url) => url.includes(categoryPath('consumo'))), false);
  });

  it('entra al índice, la home y el sitemap a partir de su hora, y Consumo queda noindex', async () => {
    const at10 = '2026-12-18T10:00:00-03:00';
    const at14 = '2026-12-18T14:00:00-03:00';
    const at18 = '2026-12-18T18:00:00-03:00';

    const visibleAt = (now: string, slug: string) =>
      getPosts(Date.parse(now)).some((entry) => entry.slug === slug);

    assert.equal(visibleAt(at10, POSTS[0].slug), true);
    assert.equal(visibleAt(at10, POSTS[1].slug), false);
    assert.equal(visibleAt(at10, POSTS[2].slug), false);
    assert.equal(visibleAt(at14, POSTS[1].slug), true);
    assert.equal(visibleAt(at14, POSTS[2].slug), false);
    assert.equal(visibleAt(at18, POSTS[2].slug), true);

    for (const [now, slug] of [
      [at10, POSTS[0].slug],
      [at14, POSTS[1].slug],
      [at18, POSTS[2].slug],
    ] as const) {
      const posts = getPosts(Date.parse(now));
      const teaser = renderToStaticMarkup(createElement(BlogTeaser, { posts }));
      assert.match(teaser, new RegExp(`href="/blog/${slug}"`));
      const urls = urlsAt(now);
      assert.equal(urls.filter((url) => url.endsWith(`/blog/${slug}`)).length, 1, slug);
      const home = await withClock(now, () =>
        renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }))
      );
      assert.match(home, new RegExp(`href="/blog/${DICIEMBRE}"`));
      assert.doesNotMatch(home, new RegExp(`href="/blog/${slug}"`));
    }

    const urls10 = urlsAt(at10);
    assert.equal(urls10.some((url) => url.endsWith(`/blog/${POSTS[1].slug}`)), false);
    assert.equal(urls10.some((url) => url.endsWith(`/blog/${POSTS[2].slug}`)), false);
    const urls14 = urlsAt(at14);
    assert.equal(urls14.some((url) => url.endsWith(`/blog/${POSTS[2].slug}`)), false);
    const teaser14 = renderToStaticMarkup(createElement(BlogTeaser, { posts: getPosts(Date.parse(at14)) }));
    assert.doesNotMatch(teaser14, new RegExp(POSTS[2].slug));

    const consumo = loadIndex('consumo', undefined, Date.parse(at10));
    assert.ok(consumo);
    assert.equal(consumo.featured?.slug, POSTS[0].slug);
    assert.equal(consumo.category?.count, 1);
    assert.equal(categoryIsIndexable(consumo.category?.count ?? 0), false);
    assert.equal(categoryIntro('consumo', 'Consumo'), 'Notas de consumo sobre autos chinos en Argentina.');
    assert.equal(urlsAt(at18).some((url) => url.includes(categoryPath('consumo'))), false);

    const posventa = loadIndex('posventa', undefined, Date.parse(at14));
    assert.ok(posventa);
    assert.equal(posventa.category?.count, 2);
    assert.equal(
      posventa.posts.filter((entry) => entry.category === 'Posventa').map((entry) => entry.slug).sort().join(','),
      [GARANTIA, POSTS[1].slug].sort().join(',')
    );
    assert.equal(categoryIsIndexable(posventa.category?.count ?? 0), false);
    assert.equal(urlsAt(at14).some((url) => url.includes(categoryPath('posventa'))), false);

    const consumoMeta = await withClock(at10, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'consumo' }) })
    );
    assert.deepEqual(consumoMeta.robots, { index: false, follow: true });
    const hidden = await postMetadata({ params: Promise.resolve({ slug: POSTS[0].slug }) });
    assert.equal(hidden.title, 'Artículo no encontrado');
    const shown = await withClock(at10, () =>
      postMetadata({ params: Promise.resolve({ slug: POSTS[0].slug }) })
    );
    assert.equal(shown.title, bySlug(POSTS[0].slug).title);

    const formato = fs.readFileSync(path.join(process.cwd(), 'src/data/blog/FORMATO.md'), 'utf8');
    assert.match(formato, /`Consumo`/);
    assert.match(formato, /se muestra como enlace solo si esa nota ya está publicada/);
  });

  it('publica portadas de 1920×1080, las correcciones y las fuentes plegadas', async () => {
    const registry = fs.readFileSync(path.join(process.cwd(), 'docs/blog/imagenes.md'), 'utf8');
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      const file = path.join(process.cwd(), 'public', item.image.src.replace(/^\//, ''));
      const meta = await sharp(file).metadata();
      assert.equal(meta.format, 'webp', spec.slug);
      assert.equal(meta.width, 1920, spec.slug);
      assert.equal(meta.height, 1080, spec.slug);
      assert.ok((meta.width ?? 0) >= 1200, spec.slug);
      assert.equal(item.image.width, meta.width, spec.slug);
      assert.equal(item.image.height, meta.height, spec.slug);
      assert.equal(item.image.alt, spec.alt, spec.slug);
      assert.equal(item.image.credit, spec.credit, spec.slug);
      assert.equal(item.sources.length > SOURCE_LIST_OPEN_MAX, true, spec.slug);
      assert.match(registry, new RegExp(`\\| ${spec.slug} \\|`));
      assert.match(registry, new RegExp(spec.origin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

      const joined = textsOf(item).join('\n');
      assert.doesNotMatch(joined, /\bUSD\b|\bARS\b/);
      assert.doesNotMatch(
        joined,
        /sin confirmar|a confirmar|nota interna|OBSOLETO|\bpendiente\b|con fuentes|Nuestro objetivo|el sitio oficial lo nombra/i
      );

      const html = articleHtml(item);
      assert.match(html, new RegExp(`alt="${spec.alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
      assert.match(html, /width="1920"/);
      assert.match(html, /height="1080"/);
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

    const consumo = textsOf(bySlug(POSTS[0].slug)).join('\n');
    assert.match(consumo, /1\.5T Comfort/);
    assert.equal(consumo.includes('Versión de entrada'), false);

    const service = textsOf(bySlug(POSTS[1].slug)).join('\n');
    assert.match(
      service,
      /En GWM, Chery, Changan y Soueast, cada 10\.000 km o 12 meses, lo que ocurra primero\./
    );
    assert.match(service, /\(US\$\)/);
    assert.match(service, /\(en pesos\)/);
    assert.match(service, /Precio \(en pesos\)/);

    const geely = textsOf(bySlug(POSTS[2].slug)).join('\n');
    assert.match(geely, /Otros autos eléctricos chinos/);
    assert.equal(geely.includes('Otros SUV eléctricos chinos'), false);
    assert.equal(geely.includes('coincide con el precio de lista que publica Autocosmos'), false);
    assert.match(geely, /Precio \(US\$\)/);
  });

  it('enlaza solo páginas indexables y deja la garantía como texto hasta que sale', async () => {
    const missing = renderToStaticMarkup(
      createElement(RichText, { text: 'Ver la [nota que no existe](/blog/esta-nota-no-existe).' })
    );
    assert.equal(missing.includes('href='), false);
    assert.match(missing, /nota que no existe\./);
    assert.equal(blogPostSlugFromHref('/blog/esta-nota-no-existe'), 'esta-nota-no-existe');
    assert.equal(blogPostHrefIsLive('/blog/esta-nota-no-existe'), false);
    assert.equal(blogPostSlugFromHref('/blog/categoria/precios'), null);
    assert.equal(blogPostHrefIsLive('/marcas/chery'), true);

    const categoryLink = renderToStaticMarkup(
      createElement(RichText, { text: 'Ver [Precios](/blog/categoria/precios).' })
    );
    assert.match(categoryLink, /href="\/blog\/categoria\/precios"/);

    const liveBlog = renderToStaticMarkup(
      createElement(RichText, {
        text: 'Ver los [precios de diciembre](/blog/precios-autos-chinos-argentina-diciembre-2026).',
      })
    );
    assert.match(liveBlog, /href="\/blog\/precios-autos-chinos-argentina-diciembre-2026"/);

    const service = bySlug(POSTS[1].slug);
    const hidden = articleHtml(service);
    assert.match(hidden, /garantía de los autos chinos en Argentina/);
    assert.doesNotMatch(hidden, new RegExp(`href="/blog/${GARANTIA}"`));
    assert.equal(blogPostHrefIsLive(`/blog/${GARANTIA}`), false);

    const shown = await withClock('2026-12-18T14:00:00-03:00', () => articleHtml(service));
    assert.match(shown, new RegExp(`href="/blog/${GARANTIA}"`));
    const garantiaLink = anchors(shown).find((link) => link.href === `/blog/${GARANTIA}`);
    assert.ok(garantiaLink);
    assert.equal(garantiaLink.text, 'garantía de los autos chinos en Argentina');
    assert.equal(garantiaLink.rel.includes('nofollow'), false);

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
          links.push({ href: part.href, label: part.label, kind: part.kind });
        }
      }
      for (const href of BANNED) {
        assert.equal(links.some((link) => link.href === href || link.href.startsWith(`${href}/`)), false, href);
      }

      const html = spec.slug === service.slug ? shown : articleHtml(item);
      const rendered = anchors(html);
      for (const link of rendered) {
        if (/^https?:\/\//.test(link.href)) {
          assert.equal(link.rel.split(/\s+/).includes('nofollow'), true, `${spec.slug} ${link.href}`);
          assert.equal(link.href.includes('autoschinos.ar'), false, link.href);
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
      for (const part of links.filter((link) => link.kind === 'internal')) {
        if (part.href.startsWith('/blog/')) {
          const target = part.href.slice('/blog/'.length);
          if (target === GARANTIA && spec.slug === service.slug) continue;
          assert.equal(getPostBySlug(target, Date.parse('2026-12-18T18:00:00-03:00'))?.slug, target, part.href);
          const live = rendered.find((entry) => entry.href === part.href);
          assert.ok(live, `${spec.slug} ${part.href}`);
          assert.equal(live.rel.includes('nofollow'), false);
          continue;
        }
        const renderedLink = rendered.find((entry) => entry.href === part.href);
        assert.ok(renderedLink, `${spec.slug} ${part.href}`);
        assert.equal(renderedLink.rel.includes('nofollow'), false);
      }
    }

    const allInternal = POSTS.flatMap((spec) =>
      textsOf(bySlug(spec.slug)).flatMap((text) =>
        linkifyParagraph(text).flatMap((part) => (part.kind === 'internal' ? [part] : []))
      )
    );
    for (const [href, brand, model, label] of [...MODEL_LINKS, ...CATALOG_NAME_LINKS]) {
      const found = getModelBySlugs(brand, model);
      assert.ok(found, href);
      assert.equal(isIndexableModel(found), true, href);
      assert.equal(modelPath(found), href);
      const link = allInternal.find((item) => item.href === href);
      assert.equal(link?.label, label, href);
    }
    for (const [href, brand, model] of MODEL_LINKS) {
      const found = getModelBySlugs(brand, model);
      assert.ok(found);
      assert.equal(allInternal.find((item) => item.href === href)?.label, displayName(found.brand, found.nombre));
    }
    for (const [href, label] of [
      ['/marcas/mg', 'MG'],
      ['/marcas/chery', 'Chery'],
      ['/marcas/haval', 'Haval'],
      ['/marcas/great-wall', 'Great Wall'],
      ['/marcas/geely', 'Geely'],
    ] as const) {
      assert.equal(brandPath(label), href);
      assert.equal(allInternal.find((item) => item.href === href)?.label, label);
    }
    assert.equal(
      allInternal.find((item) => item.href === '/calculadora-ahorro')?.label,
      'calculadora de ahorro'
    );
    assert.ok(sitemap().some((entry) => entry.url.endsWith('/calculadora-ahorro')));
  });
});

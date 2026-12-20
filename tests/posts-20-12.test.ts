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
import { displayName } from '../src/lib/display-name';
import { getAllModels, getBrandBySlug, getModelBySlugs, isIndexableModel } from '../src/lib/models';

const DICIEMBRE = 'precios-autos-chinos-argentina-diciembre-2026';
const JOLION = 'haval-jolion-hev-vs-chery-tiggo-4-pro';
const JAC = 'jac-s2-vs-chery-tiggo-2-pro';
const ELECTRICOS = 'autos-chinos-electricos-argentina';
const FURGONES = 'furgones-utilitarios-chinos-argentina';
const AFTER = '2026-12-20T18:00:00-03:00';

const POSTS = [
  {
    slug: 'chery-csh-tecnologia-hibrida',
    publishAt: '2026-12-20T10:00:00-03:00',
    category: 'Tecnología',
    categorySlug: 'tecnologia',
    credit: 'Imagen: Chery Argentina',
    alt: 'Chery Arrizo 8 CSH blanco, visto de frente en tres cuartos, circulando por un puente rojo',
    origin: 'https://chery.com.ar/storage/uploads/version/2696b0e0cfcd9b933.41072491.webp',
    width: 1920,
    height: 1080,
    sources: 5,
  },
  {
    slug: 'byd-song-pro-dmi-vs-haval-h6-pro-hev',
    publishAt: '2026-12-20T14:00:00-03:00',
    category: 'Comparativas',
    categorySlug: 'comparativas',
    credit: 'Imagen: BYD Argentina',
    alt: 'BYD Song Pro DM-i azul, visto de perfil sobre fondo gris',
    origin: 'https://www.byd.com/material/byd-site/mx/byd-song-pro/PC-03-b.jpg',
    width: 1920,
    height: 1080,
    sources: 6,
  },
  {
    slug: 'sedanes-chinos-argentina',
    publishAt: '2026-12-20T18:00:00-03:00',
    category: 'Guías de compra',
    categorySlug: 'guias-de-compra',
    credit: 'Imagen: Changan Argentina',
    alt: 'Changan EADO Plus PHEV gris oscuro, visto de frente en tres cuartos, en un estudio de hormigón',
    origin: 'https://changan.com.ar/eado-principal.jpg',
    width: 1920,
    height: 1024,
    sources: 9,
  },
] as const;

const BANNED = [
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/marcas/jaecoo',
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

describe('Posts del 20/12', () => {
  it('queda fuera del índice, la home y el sitemap hasta su hora', () => {
    assert.equal(CATEGORY_INDEX_MIN, 3);
    for (const spec of POSTS) {
      const item = bySlug(spec.slug);
      assert.equal(item.date, '2026-12-20');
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

    const early = '2026-12-20T09:59:59-03:00';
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
    assert.equal(loadIndex('tecnologia', undefined, Date.parse(early)), null);
    assert.equal(earlyUrls.some((url) => url.includes(categoryPath('tecnologia'))), false);
  });

  it('entra a su hora: Tecnología queda noindex con una nota y el umbral de 3 no cambia', async () => {
    const at10 = POSTS[0].publishAt;
    const at14 = POSTS[1].publishAt;
    const at18 = POSTS[2].publishAt;
    const before14 = '2026-12-20T13:59:59-03:00';
    const before18 = '2026-12-20T17:59:59-03:00';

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

    const tecnologia = loadIndex('tecnologia', undefined, Date.parse(at10));
    assert.ok(tecnologia);
    assert.equal(tecnologia.category?.name, 'Tecnología');
    assert.equal(tecnologia.category?.count, 1);
    assert.equal(tecnologia.featured?.slug, POSTS[0].slug);
    assert.equal(categoryIsIndexable(tecnologia.category?.count ?? 0), false);
    assert.equal(categoryIntro('tecnologia', 'Tecnología'), 'Notas de tecnología sobre autos chinos en Argentina.');
    assert.equal(urlsAt(at18).some((url) => url.includes(categoryPath('tecnologia'))), false);
    const tecnologiaMeta = await withClock(at18, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'tecnologia' }) })
    );
    assert.deepEqual(tecnologiaMeta.robots, { index: false, follow: true });
    const tecnologiaHtml = await withClock(at10, () =>
      renderToStaticMarkup(createElement(ProposalIndexBody, { view: tecnologia }))
    );
    assert.match(tecnologiaHtml, new RegExp(`href="/blog/${POSTS[0].slug}"`));
    assert.match(tecnologiaHtml, />Tecnología</);
    assert.match(tecnologiaHtml, /href="\/blog\/categoria\/tecnologia"/);

    const comparativasBefore = loadIndex('comparativas', undefined, Date.parse(before14));
    assert.ok(comparativasBefore);
    assert.equal(comparativasBefore.category?.count, 2);
    assert.equal(categoryIsIndexable(comparativasBefore.category?.count ?? 0), false);
    assert.equal(urlsAt(before14).some((url) => url.includes(categoryPath('comparativas'))), false);
    assert.deepEqual(
      [comparativasBefore.featured?.slug, ...comparativasBefore.cards.map((entry) => entry.slug)].sort(),
      [JOLION, JAC].sort()
    );
    const comparativasMetaBefore = await withClock(before14, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'comparativas' }) })
    );
    assert.deepEqual(comparativasMetaBefore.robots, { index: false, follow: true });

    const comparativas = loadIndex('comparativas', undefined, Date.parse(at14));
    assert.ok(comparativas);
    assert.equal(comparativas.category?.count, 3);
    assert.equal(categoryIsIndexable(comparativas.category?.count ?? 0), true);
    assert.equal(urlsAt(at14).filter((url) => url.includes(categoryPath('comparativas'))).length, 1);
    const comparativasMeta = await withClock(at14, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'comparativas' }) })
    );
    assert.deepEqual(comparativasMeta.robots, { index: true, follow: true });

    const guiasBefore = loadIndex('guias-de-compra', undefined, Date.parse(before18));
    assert.ok(guiasBefore);
    assert.equal(guiasBefore.category?.count, 2);
    assert.equal(categoryIsIndexable(guiasBefore.category?.count ?? 0), false);
    assert.equal(urlsAt(before18).some((url) => url.includes(categoryPath('guias-de-compra'))), false);
    assert.deepEqual(
      [guiasBefore.featured?.slug, ...guiasBefore.cards.map((entry) => entry.slug)].sort(),
      [ELECTRICOS, FURGONES].sort()
    );
    const guias = loadIndex('guias-de-compra', undefined, Date.parse(at18));
    assert.ok(guias);
    assert.equal(guias.category?.count, 3);
    assert.equal(categoryIsIndexable(guias.category?.count ?? 0), true);
    assert.equal(urlsAt(at18).filter((url) => url.includes(categoryPath('guias-de-compra'))).length, 1);
    const guiasMeta = await withClock(at18, () =>
      categoryMetadata({ params: Promise.resolve({ category: 'guias-de-compra' }) })
    );
    assert.deepEqual(guiasMeta.robots, { index: true, follow: true });

    const formato = fs.readFileSync(path.join(process.cwd(), 'src/data/blog/FORMATO.md'), 'utf8');
    assert.match(formato, /`Tecnología`/);
    assert.match(formato, /al menos 3 notas/);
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

  it('separa el Haval H6 PRO HEV del H6 HEV y deja las garantías en tablas', () => {
    const compare = bySlug(POSTS[1].slug);
    const compareText = textsOf(compare).join('\n');
    assert.doesNotMatch(compareText, /comercializado como/);
    assert.match(compareText, /Haval H6 PRO HEV/);
    assert.match(compareText, /150 CV/);
    assert.match(compareText, /177 CV/);
    assert.match(compareText, /US\$ 35\.500/);
    assert.match(compareText, /1,76 kWh/);
    assert.match(compareText, /8 años o 150\.000 km/);
    const hevSentence = textsOf(compare).find((text) => text.includes('](/marcas/haval/h6-hev)'));
    assert.ok(hevSentence);
    assert.match(hevSentence, /\[Haval H6 HEV\]\(\/marcas\/haval\/h6-hev\)/);
    assert.match(hevSentence, /modelo distinto/);
    assert.match(hevSentence, /147 HP/);
    assert.match(hevSentence, /174 HP/);
    assert.doesNotMatch(hevSentence, /comercializado como/);
    const opening = textsOf(compare).find((text) => text.includes('US$ 35.490 para el Song Pro DM-i GL'));
    assert.ok(opening);
    assert.equal(opening.includes('/marcas/haval/h6-hev'), false);
    assert.equal(opening.includes('Haval H6 HEV'), false);
    assert.match(opening, /Haval H6 PRO HEV/);

    const csh = textsOf(bySlug(POSTS[0].slug)).join('\n');
    assert.match(csh, /\[Haval H6 HEV\]\(\/marcas\/haval\/h6-hev\)/);
    assert.doesNotMatch(csh, /H6 PRO HEV|H6 Pro HEV/);
    assert.match(csh, /7 años/);
    assert.match(csh, /Tren motriz, adicional/);
    const cshHev = textsOf(bySlug(POSTS[0].slug)).find((text) => text.includes('/marcas/haval/h6-hev'));
    assert.ok(cshHev);
    assert.match(cshHev, /arquitectura DHT/);
    assert.match(cshHev, /híbridos autorrecargables/);

    const sedanes = textsOf(bySlug(POSTS[2].slug)).join('\n');
    assert.match(sedanes, /Precio \(US\$\)/);
    assert.match(sedanes, /US\$ 25\.600/);
    assert.match(sedanes, /8 años/);
    assert.doesNotMatch(sedanes, /\/marcas\/haval\/h6-hev/);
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
          assert.match(html, new RegExp(`<li>${source.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</li>`), spec.slug);
          assert.equal(html.includes('href=""'), false, spec.slug);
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

    const beforeTech = '2026-12-20T09:59:59-03:00';
    const cshEarly = await withClock(beforeTech, () => articleHtml(bySlug(POSTS[0].slug)));
    assert.doesNotMatch(cshEarly, /href="\/blog\/categoria\/tecnologia"/);
    const csh = await withClock(POSTS[0].publishAt, () => articleHtml(bySlug(POSTS[0].slug)));
    assert.match(csh, />Tecnología</);
    assert.doesNotMatch(csh, /href="\/blog\/categoria\/tecnologia"/);

    const compare = await withClock(POSTS[1].publishAt, () => articleHtml(bySlug(POSTS[1].slug)));
    assert.match(compare, /href="\/blog\/categoria\/comparativas"/);
    const sedanes = await withClock(POSTS[2].publishAt, () => articleHtml(bySlug(POSTS[2].slug)));
    assert.match(sedanes, /href="\/blog\/categoria\/guias-de-compra"/);
  });
});

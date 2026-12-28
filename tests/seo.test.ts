import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CatalogListing } from '../src/components/CatalogResults';
import { ProposalIndexBody } from '../src/components/blog-proposal/ProposalIndex';
import Hero from '../src/components/Hero';
import sitemap from '../src/app/sitemap';
import { generateMetadata as blogMetadata } from '../src/app/blog/page';
import { BLOG_INDEX_DESCRIPTION, BLOG_INDEX_TITLE } from '../src/lib/blog-seo';
import { loadIndex } from '../src/lib/blog-proposal';
import { pageTitle } from '../src/lib/site';
import { editorialDateTime, getPosts, parsePost, postModifiedDate } from '../src/lib/blog';
import { lastmodNotAfter, postPublishStamp, postStamp } from '../src/lib/content-dates';
import {
  CARS_PER_PAGE,
  catalogHref,
  catalogPageData,
  modelPath,
  parseCatalogQuery,
} from '../src/lib/catalog';
import { GUIDE_REDIRECTS, guideHttpResult } from '../src/lib/guide-redirects';
import { INDEXNOW_KEY, indexNowPayload } from '../src/lib/indexnow';
import { blogPostingJsonLd } from '../src/lib/json-ld';
import { toListingCards, toSearchChoices } from '../src/lib/listing-card';
import { llmsTxt } from '../src/lib/llms';
import { getAllModels } from '../src/lib/models';

describe('catálogo en el HTML', () => {
  it('enlaza las 175 fichas y pagina con href, sin el texto de carga en cliente', () => {
    const models = getAllModels();
    const query = parseCatalogQuery({});
    const data = catalogPageData(models, query);
    assert.equal(data.indexModels.length, 175);
    assert.equal(data.pageItems.length, CARS_PER_PAGE);
    assert.ok(data.totalPages > 1);

    const html = renderToStaticMarkup(
      createElement(CatalogListing, {
        indexModels: toListingCards(data.indexModels),
        pageItems: toListingCards(data.pageItems),
        page: data.page,
        totalPages: data.totalPages,
        query: { ...query, page: data.page },
      })
    );
    assert.doesNotMatch(html, /Cargando catálogo/);
    const hrefs = new Set([...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]));
    for (const model of models) {
      assert.equal(hrefs.has(modelPath(model)), model.noindex !== true, modelPath(model));
    }
    assert.equal(hrefs.has('/catalogo?page=2'), true);
    assert.equal(hrefs.has(catalogHref({ ...query, page: 2 })), true);

    const pageTwo = catalogPageData(models, { ...query, page: 2 });
    const pageTwoHtml = renderToStaticMarkup(
      createElement(CatalogListing, {
        indexModels: toListingCards(pageTwo.indexModels),
        pageItems: toListingCards(pageTwo.pageItems),
        page: pageTwo.page,
        totalPages: pageTwo.totalPages,
        query: { ...query, page: 2 },
      })
    );
    assert.match(pageTwoHtml, /href="\/catalogo"/);
    assert.match(pageTwoHtml, /href="\/catalogo\?page=3"/);
    assert.equal(pageTwo.pageItems[0]?.id === data.pageItems[0]?.id, false);

    const suv = catalogPageData(models, parseCatalogQuery({ segmento: 'SUV' }));
    assert.ok(suv.filtered.length > 0);
    assert.ok(suv.filtered.length < models.length);
    assert.ok(suv.filtered.every((model) => model.categoria.includes('SUV')));
    assert.equal(suv.indexModels.length, models.length);

    const suvLower = catalogPageData(models, parseCatalogQuery({ segmento: 'suv' }));
    assert.deepEqual(
      suvLower.filtered.map((model) => model.id),
      suv.filtered.map((model) => model.id)
    );
  });
});

describe('payload de los listados', () => {
  it('el DTO de tarjetas y del buscador no incluye precios', () => {
    const models = getAllModels();
    const payload = JSON.stringify({
      cards: toListingCards(models),
      choices: toSearchChoices(models),
    });
    assert.equal(models.length, 175);
    assert.equal(payload.includes('USD'), false);
    assert.equal(payload.includes('precio'), false);
    assert.equal(payload.includes('preciosPublicos'), false);
    assert.equal(payload.includes('precioOrden'), false);
    assert.equal(payload.includes('especificaciones'), false);
    const tiggo = toListingCards(models).find((card) => card.id === 'chery-tiggo-2-pro-2025');
    assert.ok(tiggo);
    assert.equal(tiggo.href, modelPath(models.find((model) => model.id === tiggo.id)!));
    assert.match(tiggo.detalle || '', /Nafta/);
  });
});

describe('guías retiradas', () => {
  it('responde 301 donde hay equivalente y 410 donde no', () => {
    assert.deepEqual(guideHttpResult('/guias/mejores-suv-chinos-argentina'), {
      status: 301,
      destination: '/suv-chinos-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/mejores-suv-suv-chinos-argentina'), {
      status: 301,
      destination: '/suv-chinos-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/autos-chinos-electricos-hibridos'), {
      status: 301,
      destination: '/calculadora-ahorro',
    });
    assert.deepEqual(guideHttpResult('/guias/marcas-chinas-en-argentina'), {
      status: 301,
      destination: '/marcas',
    });
    assert.deepEqual(guideHttpResult('/guias/precios-y-mantenimiento-autos-chinos'), {
      status: 301,
      destination: '/blog/precios-autos-chinos-argentina-noviembre-2026',
    });
    assert.deepEqual(guideHttpResult('/guias/autos-chinos-mas-baratos-argentina'), {
      status: 301,
      destination: '/autos-chinos-mas-baratos-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/autos-chinos-electricos-argentina'), {
      status: 301,
      destination: '/autos-chinos-electricos-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/suv-chinos-argentina'), {
      status: 301,
      destination: '/suv-chinos-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/pick-ups-chinas-argentina'), {
      status: 301,
      destination: '/pick-ups-chinas-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/autos-chinos-hibridos-argentina'), {
      status: 301,
      destination: '/autos-chinos-hibridos-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/autos-chinos-chicos-argentina'), {
      status: 301,
      destination: '/autos-chinos-chicos-argentina',
    });
    assert.deepEqual(guideHttpResult('/guias/como-elegir-auto-chino'), { status: 410 });
    assert.deepEqual(guideHttpResult('/guias/como-elegir-auto-chino/'), { status: 410 });
    assert.deepEqual(guideHttpResult('/guias/no-existio'), { status: 410 });
    assert.equal(guideHttpResult('/guias'), null);
    assert.equal(guideHttpResult('/blog'), null);
    assert.equal(GUIDE_REDIRECTS['como-elegir-auto-chino'], null);
  });
});

describe('sitemap y schema', () => {
  it('usa lastmod de contenido y no una sola fecha de build', () => {
    const items = sitemap();
    const stamps = items.map((item) =>
      item.lastModified ? new Date(item.lastModified).toISOString() : ''
    );
    assert.equal(stamps.some((stamp) => !stamp), false);
    assert.ok(new Set(stamps).size >= 4);
    const buildish = stamps.filter((stamp) => stamp.startsWith(new Date().toISOString().slice(0, 13)));
    assert.ok(buildish.length < items.length / 2);

    const prices = items.find((item) =>
      item.url.endsWith('/blog/precios-autos-chinos-argentina-noviembre-2026')
    );
    const november = getPosts().find(
      (item) => item.slug === 'precios-autos-chinos-argentina-noviembre-2026'
    );
    assert.ok(november);
    assert.equal(
      new Date(prices?.lastModified || 0).toISOString(),
      lastmodNotAfter(postStamp(november).at, postPublishStamp(november).at).toISOString()
    );
    const home = items.find((item) => item.url.endsWith('autoschinos.ar/'));
    const blog = items.find((item) => item.url.endsWith('/blog'));
    assert.notEqual(
      new Date(home?.lastModified || 0).toISOString(),
      new Date(prices?.lastModified || 0).toISOString()
    );
    assert.notEqual(
      new Date(home?.lastModified || 0).toISOString(),
      new Date(blog?.lastModified || 0).toISOString()
    );
  });

  it('publica BlogPosting con autor organización, logo y dateModified real', () => {
    const post = getPosts().find(
      (item) => item.slug === 'precios-autos-chinos-argentina-noviembre-2026'
    );
    assert.ok(post);
    const data = blogPostingJsonLd(post);
    assert.equal(data.author['@type'], 'Organization');
    assert.equal(data.author.name, 'Autoschinos');
    assert.equal(data.author.url, 'https://www.autoschinos.ar');
    assert.equal(data.publisher['@type'], 'Organization');
    assert.equal(data.publisher.logo['@type'], 'ImageObject');
    assert.equal(data.publisher.logo.url, 'https://www.autoschinos.ar/icon-192.svg');
    assert.equal(data.datePublished, '2026-11-16T12:00:00-03:00');
    assert.equal(data.dateModified, '2026-12-26T12:00:00-03:00');
    assert.equal(postModifiedDate(post), '2026-12-26');

    assert.equal(
      blogPostingJsonLd({ ...post, updated: '2026-12-01' }).dateModified,
      '2026-12-01T12:00:00-03:00'
    );
    assert.throws(
      () =>
        parsePost(
          {
            slug: 'nota',
            title: 'Nota',
            date: '2026-11-16',
            updated: '2020-01-01',
            description: 'Resumen.',
            category: 'Precios',
            image: {
              src: '/blog/nota/portada.webp',
              alt: 'Auto',
              credit: 'Imagen: Marca',
              width: 1600,
              height: 900,
            },
            sources: [],
            sections: [{ heading: 'Apartado', paragraphs: ['Párrafo.'] }],
          },
          'nota.json'
        ),
      /updated no puede ser anterior/
    );
  });
});

describe('blog, hero, indexnow y llms.txt', () => {
  it('describe el índice y no marca lazy la primera imagen', async () => {
    const view = loadIndex();
    assert.ok(view);
    const html = renderToStaticMarkup(createElement(ProposalIndexBody, { view }));
    assert.match(html, /<h1[^>]*>Blog de autos chinos en Argentina<\/h1>/);
    assert.match(html, /lanzamientos, precios por marca y versión y novedades/i);
    const meta = blogMetadata();
    assert.equal(
      meta.title && typeof meta.title === 'object' && 'absolute' in meta.title
        ? meta.title.absolute
        : meta.title,
      pageTitle(BLOG_INDEX_TITLE)
    );
    assert.equal(meta.description, BLOG_INDEX_DESCRIPTION);

    const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
    assert.ok(images.length >= 2);
    assert.doesNotMatch(images[0], /loading="lazy"/);
    assert.match(html, /rel="preload"[\s\S]*precios-autos-chinos-argentina-diciembre-2026/);
    assert.match(images[1], /loading="lazy"/);
  });

  it('prioriza el hero como imagen y deja la clave de IndexNow servible', () => {
    const hero = renderToStaticMarkup(createElement(Hero));
    assert.match(hero, /hero-bg\.jpg/);
    assert.match(hero, /fetchpriority="high"/i);
    assert.match(hero, /rel="preload"/);
    assert.doesNotMatch(hero, /background-image/);
    assert.doesNotMatch(hero, /loading="lazy"/);

    const keyFile = fs.readFileSync(
      path.join(process.cwd(), 'public', `${INDEXNOW_KEY}.txt`),
      'utf8'
    );
    assert.equal(keyFile.trim(), INDEXNOW_KEY);
    const payload = indexNowPayload([
      'https://www.autoschinos.ar/catalogo',
      'https://www.autoschinos.ar/catalogo',
      'https://example.com/no',
    ]);
    assert.deepEqual(payload.urlList, ['https://www.autoschinos.ar/catalogo']);
    assert.equal(payload.host, 'www.autoschinos.ar');
    assert.equal(payload.keyLocation, `https://www.autoschinos.ar/${INDEXNOW_KEY}.txt`);

    const layout = fs.readFileSync(path.join(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    assert.match(layout, /adjustFontFallback:\s*true/);
    assert.match(layout, /strategy="lazyOnload"/);
    assert.doesNotMatch(layout, /strategy="afterInteractive"/);
    assert.doesNotMatch(layout, /<script[\s\S]*adsbygoogle/);
    assert.match(layout, /DeferredAdSense/);
    assert.doesNotMatch(layout, /pagead2\.googlesyndication/);

    const adsense = fs.readFileSync(
      path.join(process.cwd(), 'src/components/DeferredAdSense.tsx'),
      'utf8'
    );
    assert.match(adsense, /strategy="lazyOnload"/);
    assert.doesNotMatch(adsense, /afterInteractive/);
    assert.match(adsense, /pointerdown/);
    assert.match(adsense, /keydown/);
    assert.match(adsense, /touchstart/);
    assert.match(adsense, /scroll/);
    assert.match(adsense, /ca-pub-6771833588582297/);

    const vercel = fs.readFileSync(path.join(process.cwd(), 'vercel.json'), 'utf8');
    assert.match(vercel, /autoschinos\.ar/);
    assert.match(vercel, /"permanent": true/);
    assert.match(vercel, /www\.autoschinos\.ar/);
  });

  it('publica un llms.txt con secciones, marcas y la nota de precios', () => {
    const text = llmsTxt();
    assert.match(text, /^# autoschinos\.ar/);
    assert.match(text, /## Páginas principales/);
    assert.match(text, /## Marcas/);
    assert.match(text, /## Precios/);
    assert.match(text, /## Opcional/);
    assert.match(text, /https:\/\/www\.autoschinos\.ar\/llms-full\.txt/);
    assert.match(text, /## Cómo citar y qué fuentes usa/);
    assert.match(text, /https:\/\/www\.autoschinos\.ar\/catalogo/);
    assert.match(text, /https:\/\/www\.autoschinos\.ar\/marcas\/haval/);
    assert.match(text, /precios-autos-chinos-argentina-diciembre-2026/);
    assert.match(text, /Martín Galmarino/);
    assert.match(text, /no es concesionario/i);
    assert.doesNotMatch(text, /Cargando catálogo|BAILOUT|TODO|FIXME/);
  });
});

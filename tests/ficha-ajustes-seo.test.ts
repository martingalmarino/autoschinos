import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CatalogListing } from '../src/components/CatalogResults';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import ModelCard from '../src/components/ModelCard';
import ModelDetail from '../src/components/ModelDetail';
import { BlockView, ModelCards } from '../src/components/blog-proposal/Blocks';
import { modelEditorial } from '../src/data/editorial/models';
import { modelImageSize } from '../src/data/model-image-sizes';
import { getSheet } from '../src/data/technical';
import { getAllPosts, getPosts, latestMonthlyPricesPost } from '../src/lib/blog';
import { presentArticle } from '../src/lib/blog-proposal';
import { catalogPageData, parseCatalogQuery } from '../src/lib/catalog';
import { compareWith } from '../src/lib/compare-with';
import { getCombustionModels, getElectrifiedModels } from '../src/lib/efficiency-catalog';
import { vehicleJsonLd } from '../src/lib/json-ld';
import { modelFaqs } from '../src/lib/model-faq';
import { toListingCards, toSearchChoices } from '../src/lib/listing-card';
import {
  getAllModels,
  getBrands,
  getModelBySlugs,
  getModelsByBrand,
  getPublishedBrandNames,
  indexableModels,
  modelPath,
  type CarModel,
} from '../src/lib/models';
import { compareVersions, listedPrices, priceMismatches } from '../src/lib/price-agreement';
import { LANDING_PATHS } from '../src/lib/landings';
import { relatedModels, segmentFamily } from '../src/lib/related-models';
import { modelPageSeo } from '../src/lib/page-seo';
import { publicPrices, publicProfile } from '../src/lib/technical/editorial';
import { CONSULTA_FECHA_DIC } from '../src/lib/technical/types';

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function htmlOf(id: string): string {
  return renderToStaticMarkup(createElement(ModelDetail, { model: byId(id) }));
}

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function ownEditorialAmounts(model: CarModel): number[] {
  const sections = modelEditorial[model.id]?.sections ?? [];
  const name = fold(model.nombre);
  const amounts: number[] = [];
  for (const section of sections) {
    for (const block of section.blocks) {
      if (block.type !== 'table') continue;
      for (const row of block.rows) {
        if (!row.some((cell) => fold(cell) === name)) continue;
        for (const cell of row) {
          const match = cell.trim().match(/^(\d{1,3}(?:\.\d{3})+)$/);
          if (!match) continue;
          amounts.push(Number(match[1].replace(/\./g, '')));
        }
      }
    }
  }
  return amounts;
}

function knownInternal(path: string): boolean {
  const clean = path.split('?')[0].split('#')[0];
  if (!clean.startsWith('/') || clean.startsWith('//')) return true;
  if (clean.startsWith('/images/')) return true;
  const staticPaths = new Set([
    '/',
    '/catalogo',
    '/marcas',
    '/blog',
    '/calculadora-ahorro',
    '/calculadora-tiempo-carga-auto-electrico',
    '/acerca-de',
    '/contacto',
    '/aviso-legal',
    '/politica-privacidad',
    '/politica-cookies',
    '/terminos-condiciones',
    ...LANDING_PATHS,
  ]);
  if (staticPaths.has(clean)) return true;
  if (/^\/blog\/page\/\d+$/.test(clean)) return true;
  if (/^\/blog\/categoria\/[^/]+$/.test(clean)) return true;
  if (/^\/marcas\/[^/]+$/.test(clean)) {
    const slug = clean.split('/')[2];
    return getBrands().some((brand) => brand.slug === slug);
  }
  if (/^\/marcas\/[^/]+\/[^/]+$/.test(clean)) {
    const parts = clean.split('/');
    return Boolean(getModelBySlugs(parts[2], parts[3]));
  }
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    return getAllPosts().some((post) => post.slug === slug);
  }
  return false;
}

describe('precios de Poer Elite y Song Pro', () => {
  it('alinea la Poer Elite con la lista de diciembre y compara cada versión', () => {
    const post = latestMonthlyPricesPost(getPosts());
    assert.ok(post);
    const mismatches = priceMismatches(getAllModels(), post);
    assert.deepEqual(mismatches, [
      {
        ficha: 'baic-x55-ii-2025',
        version: 'HEV',
        fichaAmount: 36900,
        postModel: 'X55 II',
        postVersion: 'HEV',
        postAmount: 34500,
        campo: 'lista',
      },
    ]);

    const poer = publicPrices(getSheet('greatwall-poer-elite-2025'));
    assert.deepEqual(
      poer.map((price) => [price.version, price.amount, price.bonificado]),
      [
        ['Poer Elite 2WD', 'USD 28.700', 'USD 28.000'],
        ['Poer Elite 4WD', 'USD 32.700', 'USD 30.700'],
      ]
    );
    assert.equal(poer[0]?.actualizado, 'diciembre 2026');

    const rows = listedPrices(post).filter((row) => fold(row.model) === 'poer elite');
    assert.equal(rows.length, 2);
    const stale = compareVersions(
      'greatwall-poer-elite-2025',
      [
        { version: 'Poer Elite 2WD', amount: 'USD 28.730', bonificado: 'USD 28.030' },
        { version: 'Poer Elite 4WD', amount: 'USD 32.697', bonificado: 'USD 30.697' },
      ],
      rows
    );
    assert.equal(stale.length, 4);
    assert.deepEqual(
      stale.map((item) => [item.version, item.campo, item.fichaAmount, item.postAmount]),
      [
        ['Poer Elite 2WD', 'lista', 28730, 28700],
        ['Poer Elite 2WD', 'bonificado', 28030, 28000],
        ['Poer Elite 4WD', 'lista', 32697, 32700],
        ['Poer Elite 4WD', 'bonificado', 30697, 30700],
      ]
    );

    const html = htmlOf('greatwall-poer-elite-2025');
    assert.match(html, /US\$ 28\.700/);
    assert.match(html, /US\$ 32\.700/);
    assert.doesNotMatch(html, /28\.730|32\.697/);
  });

  it('pasa el precio del configurador del Song Pro a la cabecera, la tabla y las offers', () => {
    const prices = publicPrices(getSheet('byd-song-pro-dmi-2025'));
    assert.deepEqual(
      prices.map((price) => [price.version, price.amount]),
      [
        ['Song Pro GL', 'USD 35.490'],
        ['Song Pro GS, interior Gravel Beige', 'USD 36.990'],
        ['Song Pro GS, interior Black', 'USD 37.490'],
      ]
    );
    const html = htmlOf('byd-song-pro-dmi-2025');
    assert.match(html, /actualizado en diciembre 2026/);
    assert.match(html, /Configurador Song Pro/);
    const table = html.match(/<table[\s\S]*?<\/table>/)?.[0] ?? '';
    assert.match(table, /35\.490/);
    assert.match(table, /36\.990/);
    assert.match(table, /37\.490/);
    const offers = vehicleJsonLd(byId('byd-song-pro-dmi-2025'), modelPath(byId('byd-song-pro-dmi-2025'))).offers;
    const list = Array.isArray(offers) ? offers : [offers];
    const numbers = list.map((offer) => (offer as { price?: string }).price);
    assert.deepEqual(numbers, ['35490', '36990', '37490']);
    for (const offer of list) {
      assert.equal((offer as { priceValidUntil?: string }).priceValidUntil, undefined);
      assert.equal((offer as { validFrom?: string }).validFrom, '2026-12-16');
      assert.equal((offer as { availability?: string }).availability, 'https://schema.org/InStock');
    }

    for (const model of getAllModels()) {
      const editorial = ownEditorialAmounts(model);
      const structured = new Set(
        publicPrices(getSheet(model.id))
          .map((price) => price.amount.replace(/\D/g, ''))
          .map(Number)
      );
      for (const amount of editorial) {
        assert.equal(structured.has(amount), true, `${model.id} ${amount}`);
      }
    }
    assert.deepEqual(ownEditorialAmounts(byId('byd-song-pro-dmi-2025')), [35490, 36990, 37490]);
  });
});

describe('BAIC X55 II HEV', () => {
  it('publica Luxury y HEV a US$ 36.900 con Autocosmos y deja el lanzamiento como nota', () => {
    const model = byId('baic-x55-ii-2025');
    const prices = publicPrices(getSheet(model.id));
    assert.deepEqual(
      prices.map((price) => [price.version, price.amount, price.note]),
      [
        ['Luxury', 'USD 36.900', 'Consultado el 16 de diciembre de 2026'],
        ['HEV', 'USD 36.900', 'Consultado el 19 de diciembre de 2026'],
      ]
    );
    assert.match(prices[1]?.condiciones || '', /Precio de lista en dólares/);
    assert.match(prices[1]?.condiciones || '', /lanzamiento del 4 de noviembre de 2026: US\$ 34\.500/);
    assert.equal(prices[1]?.fuente, 'Catálogo de Autocosmos — BAIC X55 II');

    const seo = modelPageSeo(model, publicProfile(model, getSheet(model.id)));
    assert.equal(seo.title, 'BAIC X55 II: precio US$ 36.900 y ficha técnica');
    assert.equal(
      seo.description,
      'Precio del BAIC X55 II en Argentina: US$ 36.900 para Luxury y HEV, precio de lista. La Luxury es 1.5 turbo con DCT de 7 marchas.'
    );

    const faqs = modelFaqs(model, getSheet(model.id));
    const sale = faqs.find((item) => item.question.startsWith('¿Cuánto sale'));
    assert.match(sale?.answer || '', /HEV: US\$ 36\.900/);
    assert.match(sale?.answer || '', /Luxury: US\$ 36\.900/);
    assert.match(sale?.answer || '', /Consultado el 19 de diciembre de 2026/);

    const offers = vehicleJsonLd(model, modelPath(model)).offers;
    assert.equal(offers, undefined);
    assert.equal(JSON.stringify(vehicleJsonLd(model, modelPath(model))).includes('Offer'), false);

    const html = htmlOf(model.id);
    assert.match(html, /Catálogo de Autocosmos — BAIC X55 II/);
    assert.match(html, /Catálogo de Autocosmos/);
    assert.doesNotMatch(html, /href="[^"]*autocosmos\.com\.ar/i);
    assert.match(html, /Consultado el 19 de diciembre de 2026/);
    assert.match(html, /US\$ 34\.500/);
    assert.match(html, /rel="[^"]*nofollow/);
    assert.doesNotMatch(html, /desacuerdo|relevamiento|Autocosmos publica|HEV: USD 34\.500|desde US\$ 34\.500/);

    const post = latestMonthlyPricesPost(getPosts());
    assert.ok(post);
    const rows = listedPrices(post).filter((row) => fold(row.model) === 'x55 ii');
    const raw = compareVersions(model.id, prices, rows);
    assert.deepEqual(
      raw.map((item) => [item.version, item.fichaAmount, item.postAmount]),
      [['HEV', 36900, 34500]]
    );
    assert.equal(rows.some((row) => row.version === 'HEV' && row.amount === 34500), true);
    assert.equal(rows.some((row) => row.version === 'Luxury' && row.amount === 36900), true);
    assert.deepEqual(priceMismatches(getAllModels(), post), [
      {
        ficha: 'baic-x55-ii-2025',
        version: 'HEV',
        fichaAmount: 36900,
        postModel: 'X55 II',
        postVersion: 'HEV',
        postAmount: 34500,
        campo: 'lista',
      },
    ]);
  });
});

describe('fechas de consulta y comparar con', () => {
  it('usa el 16/12/2026 en ORA y el 20/12/2026 en Omoda', () => {
    assert.equal(CONSULTA_FECHA_DIC, '2026-12-16');
    for (const id of ['ora-3-2025']) {
      const html = htmlOf(id);
      assert.match(html, /16\/12\/2026/, id);
      assert.doesNotMatch(html, /17\/12\/2026/, id);
    }
    for (const id of ['omoda-o5-2026', 'omoda-e5-2026', 'omoda-o7-2026']) {
      const html = htmlOf(id);
      assert.match(html, /20\/12\/2026/, id);
    }
    const oraSheet = getSheet('ora-3-2025');
    assert.equal(
      oraSheet?.fuentes.find((source) => source.id === 'gwm-ora-web')?.consulta,
      '2026-12-16'
    );
    const soueast = getSheet('soueast-s06-2026');
    assert.equal(soueast?.fuentes.find((source) => source.id === 'soueast-s06-web')?.edicion, '18/12/2026');
    assert.equal(htmlOf('soueast-s06-2026').includes('17/12/2026'), false);
    for (const id of ['omoda-o5-2026', 'omoda-e5-2026', 'omoda-o7-2026']) {
      assert.equal(getSheet(id)?.fuentes.every((source) => source.consulta === '2026-12-20'), true, id);
    }
  });

  it('no enlaza noindex, no cruza segmento y no repite los parecidos', () => {
    const catalog = getAllModels();
    for (const model of catalog) {
      const related = relatedModels(model, catalog);
      const rivals = compareWith(model, catalog, related);
      const relatedIds = new Set(related.map((item) => item.id));
      const family = segmentFamily(model.categoria);
      assert.ok(rivals.length <= 3, model.id);
      if (rivals.length > 0) assert.ok(rivals.length >= 2, model.id);
      for (const rival of rivals) {
        assert.notEqual(rival.noindex, true, `${model.id} -> ${rival.id}`);
        assert.equal(relatedIds.has(rival.id), false, `${model.id} repite ${rival.id}`);
        assert.notEqual(rival.brand, model.brand, model.id);
        assert.equal(segmentFamily(rival.categoria), family, `${model.id} -> ${rival.id}`);
      }
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      if (rivals.length < 2) assert.equal(html.includes('id="comparar-con"'), false, model.id);
      else assert.match(html, /Comparar el /);
      for (const href of [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1])) {
        assert.equal(knownInternal(href), true, `${model.id} ${href}`);
      }
    }

    const compareOf = (id: string) => {
      const html = htmlOf(id);
      const start = html.indexOf('id="comparar-con"');
      if (start < 0) return '';
      return html.slice(start, html.indexOf('</section>', start));
    };
    assert.doesNotMatch(compareOf('jetour-x70-plus-2025'), /\/marcas\/dongfeng\/captain-d/);
    assert.doesNotMatch(compareOf('haval-jolion-2025'), /\/marcas\/foton\/v9/);
    assert.doesNotMatch(compareOf('dfsk-c31-2025'), /\/marcas\/foton\/v9/);
    assert.doesNotMatch(compareOf('byd-dolphin-mini-2025'), /\/marcas\/mg\/mg-4/);
    assert.doesNotMatch(compareOf('ora-3-2025'), /\/marcas\/mg\/mg-4/);
    assert.doesNotMatch(compareOf('haval-jolion-2025'), /\/marcas\/great-wall\/wingle-7/);
  });
});

describe('enlaces a fichas noindex', () => {
  it('ningún bloque generado enlaza una ficha noindex', () => {
    const catalog = getAllModels();
    const hidden = catalog.filter((model) => model.noindex === true);
    const hiddenPaths = new Set(hidden.map((model) => modelPath(model)));
    for (const id of ['foton-v9-2025', 'mg-4-2025', 'greatwall-wingle-7-2025', 'dongfeng-captain-d-2025']) {
      assert.equal(catalog.find((model) => model.id === id)?.noindex, true, id);
    }

    const assertClean = (html: string, label: string) => {
      for (const href of [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1])) {
        const path = href.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
        assert.equal(hiddenPaths.has(path), false, `${label} ${path}`);
      }
    };

    for (const model of catalog) assertClean(htmlOf(model.id), model.id);

    const listed = indexableModels(catalog);
    assert.equal(listed.length, catalog.length - hidden.length);
    assertClean(renderToStaticMarkup(createElement(FeaturedCatalog, { models: catalog })), 'home');
    for (const choice of toSearchChoices(catalog)) {
      assert.equal(hiddenPaths.has(choice.href), false, choice.href);
    }

    const query = parseCatalogQuery({});
    const data = catalogPageData(listed, query);
    assertClean(
      renderToStaticMarkup(
        createElement(CatalogListing, {
          indexModels: toListingCards(data.indexModels),
          pageItems: toListingCards(data.pageItems),
          page: data.page,
          totalPages: data.totalPages,
          query: { ...query, page: data.page },
        })
      ),
      'catalogo'
    );
    assert.equal(
      data.indexModels.some((model) => model.noindex === true),
      false
    );

    for (const brand of getPublishedBrandNames()) {
      const cards = toListingCards(getModelsByBrand(brand));
      assert.equal(cards.some((card) => hiddenPaths.has(card.href)), false, brand);
      assertClean(
        renderToStaticMarkup(
          createElement(
            'div',
            null,
            cards.map((card) => createElement(ModelCard, { key: card.id, model: card }))
          )
        ),
        brand
      );
    }

    for (const post of getPosts()) {
      const view = presentArticle(post);
      assertClean(
        renderToStaticMarkup(createElement(ModelCards, { models: view.railModels })),
        post.slug
      );
      assert.equal(view.railModels.some((model) => model.noindex === true), false, post.slug);
      for (const section of post.sections) {
        for (const block of section.blocks) {
          if (block.type !== 'models') continue;
          assertClean(renderToStaticMarkup(createElement(BlockView, { block })), `${post.slug} modelos`);
        }
      }
    }

    for (const model of [...getElectrifiedModels(), ...getCombustionModels()]) {
      assert.notEqual(model.noindex, true, model.id);
    }
  });
});

describe('faq, titles, vigencia e imágenes', () => {
  it('pone mayúscula después del punto en la FAQ de precio', () => {
    const model = byId('chery-tiggo-8-pro-2023');
    const answer = modelFaqs(model, getSheet(model.id)).find((item) => item.question.startsWith('¿Cuánto sale'));
    assert.ok(answer);
    assert.match(answer.answer, /US\$ 42\.800\. Lista del 4 de diciembre de 2026/);
    assert.doesNotMatch(answer.answer, /\. lista del/);
  });

  it('el Jolion enlaza el relevamiento de diciembre', () => {
    const html = htmlOf('haval-jolion-2025');
    assert.match(html, /href="\/blog\/precios-autos-chinos-argentina-diciembre-2026"/);
    assert.doesNotMatch(html, /precios-autos-chinos-argentina-noviembre-2026/);
  });

  it('agrega priceValidUntil solo cuando la fuente fecha el fin, y availability en cada Offer', () => {
    for (const model of getAllModels()) {
      const data = vehicleJsonLd(model, modelPath(model));
      const offers = data.offers;
      const list = offers == null ? [] : Array.isArray(offers) ? offers : [offers];
      const backed = publicPrices(getSheet(model.id)).some(
        (price) => price.validoHasta && price.secundaria !== true
      );
      if (list.length === 0) {
        assert.equal(JSON.stringify(data).includes('availability'), false, model.id);
        continue;
      }
      for (const offer of list) {
        const typed = offer as { priceValidUntil?: string; validFrom?: string; availability?: string };
        if (backed) assert.equal(typed.priceValidUntil, '2026-12-31', model.id);
        else assert.equal(typed.priceValidUntil, undefined, model.id);
        assert.ok(typed.priceValidUntil || typed.validFrom, model.id);
        assert.ok(
          typed.availability === 'https://schema.org/InStock' ||
            typed.availability === 'https://schema.org/PreOrder',
          model.id
        );
      }
    }
    const jetour = getSheet('jetour-x50-2025');
    assert.match(jetour?.precios[0]?.vigencia || '', /31\/12\/2026/);
    assert.equal(jetour?.precios[0]?.validoHasta, '2026-12-31');
  });

  it('las fotos de ficha declaran el ancho y el alto del archivo', () => {
    for (const model of getAllModels()) {
      assert.notEqual(model.imagen, '/images/models/placeholder.svg', model.id);
      const size = modelImageSize(model.imagen);
      assert.ok(size, model.imagen);
      const html = htmlOf(model.id);
      assert.match(html, new RegExp(`width="${size.width}"`));
      assert.match(html, new RegExp(`height="${size.height}"`));
    }
  });
});

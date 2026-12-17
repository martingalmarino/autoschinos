import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ModelDetail from '../src/components/ModelDetail';
import { modelEditorial } from '../src/data/editorial/models';
import { modelImageSize } from '../src/data/model-image-sizes';
import { getSheet } from '../src/data/technical';
import { getPostBySlug, getPosts, latestMonthlyPricesPost } from '../src/lib/blog';
import { compareWith } from '../src/lib/compare-with';
import { vehicleJsonLd } from '../src/lib/json-ld';
import { modelFaqs } from '../src/lib/model-faq';
import {
  getAllModels,
  getBrands,
  getModelBySlugs,
  modelPath,
  type CarModel,
} from '../src/lib/models';
import { compareVersions, listedPrices, priceMismatches } from '../src/lib/price-agreement';
import { relatedModels, segmentFamily } from '../src/lib/related-models';
import { publicPrices } from '../src/lib/technical/editorial';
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
    '/acerca-de',
    '/contacto',
    '/aviso-legal',
    '/politica-privacidad',
    '/politica-cookies',
    '/terminos-condiciones',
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
  if (clean.startsWith('/blog/')) return Boolean(getPostBySlug(clean.slice('/blog/'.length)));
  return false;
}

describe('precios de Poer Elite y Song Pro', () => {
  it('alinea la Poer Elite con la lista de diciembre y compara cada versión', () => {
    const post = latestMonthlyPricesPost(getPosts());
    assert.ok(post);
    const mismatches = priceMismatches(getAllModels(), post);
    assert.deepEqual(mismatches, []);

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
    assert.match(html, /USD 28\.700/);
    assert.match(html, /USD 32\.700/);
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
      assert.equal((offer as { availability?: string }).availability, undefined);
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

describe('fechas de consulta y comparar con', () => {
  it('usa el 16/12/2026 en ORA, Omoda y Soueast', () => {
    assert.equal(CONSULTA_FECHA_DIC, '2026-12-16');
    for (const id of ['ora-3-2025', 'omoda-o5-2026', 'omoda-e5-2026', 'omoda-o7-2026']) {
      const html = htmlOf(id);
      assert.match(html, /16\/12\/2026/, id);
      assert.doesNotMatch(html, /17\/12\/2026/, id);
    }
    const oraSheet = getSheet('ora-3-2025');
    assert.equal(
      oraSheet?.fuentes.find((source) => source.id === 'gwm-ora-web')?.consulta,
      '2026-12-16'
    );
    const soueast = getSheet('soueast-s06-2026');
    assert.equal(soueast?.fuentes.find((source) => source.id === 'soueast-s06-web')?.edicion, '16/12/2026');
    assert.equal(htmlOf('soueast-s06-2026').includes('17/12/2026'), false);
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
      if (rivals.length < 2) assert.equal(html.includes('Comparar con'), false, model.id);
      else assert.match(html, /Comparar con/);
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

describe('faq, titles, vigencia e imágenes', () => {
  it('pone mayúscula después del punto en la FAQ de precio', () => {
    const model = byId('chery-tiggo-8-pro-2023');
    const answer = modelFaqs(model, getSheet(model.id)).find((item) => item.question.startsWith('¿Cuánto sale'));
    assert.ok(answer);
    assert.match(answer.answer, /USD 42\.800\. Lista del 4 de diciembre de 2026/);
    assert.doesNotMatch(answer.answer, /\. lista del/);
  });

  it('el Jolion enlaza el relevamiento de diciembre', () => {
    const html = htmlOf('haval-jolion-2025');
    assert.match(html, /href="\/blog\/precios-autos-chinos-argentina-diciembre-2026"/);
    assert.doesNotMatch(html, /precios-autos-chinos-argentina-noviembre-2026/);
  });

  it('agrega priceValidUntil solo cuando la fuente fecha el fin, y no inventa availability', () => {
    for (const model of getAllModels()) {
      const data = vehicleJsonLd(model, modelPath(model));
      const json = JSON.stringify(data);
      assert.equal(json.includes('availability'), false, model.id);
      const offers = data.offers;
      const list = offers == null ? [] : Array.isArray(offers) ? offers : [offers];
      const backed = publicPrices(getSheet(model.id)).some((price) => price.validoHasta);
      for (const offer of list) {
        const until = (offer as { priceValidUntil?: string }).priceValidUntil;
        if (backed) assert.equal(until, '2026-12-31', model.id);
        else assert.equal(until, undefined, model.id);
      }
    }
    const jetour = getSheet('jetour-x50-2025');
    assert.match(jetour?.precios[0]?.vigencia || '', /31\/12\/2026/);
    assert.equal(jetour?.precios[0]?.validoHasta, '2026-12-31');
  });

  it('las fotos de ficha declaran el ancho y el alto del archivo, sin placeholder', () => {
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

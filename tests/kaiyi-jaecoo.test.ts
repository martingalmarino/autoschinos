import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import ModelDetail from '../src/components/ModelDetail';
import { getBrandDescription } from '../src/lib/brand-info';
import { toListingCards } from '../src/lib/listing-card';
import { llmsTxt } from '../src/lib/llms';
import {
  getAllModels,
  getModelBySlugs,
  getModelsByBrand,
  getPublishedBrandNames,
  modelPath,
} from '../src/lib/models';
import { displayName } from '../src/lib/display-name';
import { publicPrices } from '../src/lib/technical/editorial';
import { getSheet } from '../src/data/technical';

const PRECIOS = ['22.000', '26.000', '34.500', '38.000', '35.000', '154 HP'];

describe('Kaiyi y Jaecoo', () => {
  it('publica los cuatro SUV de Kaiyi y no abre Jaecoo', () => {
    assert.equal(getPublishedBrandNames().includes('Kaiyi'), true);
    assert.equal(getPublishedBrandNames().includes('Jaecoo'), false);
    assert.equal(getModelBySlugs('jaecoo', 'j7'), null);
    for (const slug of ['x3', 'x3-pro', 'x7-pro', 'x7-hybrid']) {
      const model = getModelBySlugs('kaiyi', slug);
      assert.ok(model, slug);
      assert.match(displayName(model.brand, model.nombre), /^Kaiyi /);
      assert.equal(model.noindex, undefined);
    }
    assert.match(getBrandDescription('omoda', 'Omoda'), /Jaecoo/);
    assert.doesNotMatch(getBrandDescription('omoda', 'Omoda'), /\/marcas\/jaecoo/);
  });

  it('pone el precio solo en la ficha y lo deja fuera de los listados', () => {
    const kaiyi = getModelsByBrand('Kaiyi');
    assert.equal(kaiyi.length, 4);
    const cards = JSON.stringify(toListingCards(kaiyi));
    const catalog = JSON.stringify(toListingCards(getAllModels()));
    for (const amount of ['22.000', '26.000', '34.500', '38.000']) {
      assert.equal(cards.includes(amount), false, amount);
      assert.equal(catalog.includes(amount), false, amount);
    }
    assert.equal(cards.includes('USD'), false);
    assert.equal(catalog.includes('precio'), false);

    const expected: Record<string, string> = {
      'kaiyi-x3-2026': 'USD 22.000',
      'kaiyi-x3-pro-2026': 'USD 26.000',
      'kaiyi-x7-hybrid-2026': 'USD 34.500',
      'kaiyi-x7-pro-2026': 'USD 38.000',
    };
    for (const model of kaiyi) {
      const prices = publicPrices(getSheet(model.id));
      assert.equal(prices.length, 1, model.id);
      assert.equal(prices[0]?.amount, expected[model.id], model.id);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      assert.match(html, new RegExp(expected[model.id]!.replace('USD', 'US\\$').replace('.', '\\.')));
      assert.match(html, /Imagen: Kaiyi Argentina/);
      assert.doesNotMatch(html, /sin confirmar|pendiente|35\.000|100 km|kaiyi\.cl|2 2720/i);
      if (model.id !== 'kaiyi-x7-hybrid-2026') {
        assert.doesNotMatch(html, /154 HP/);
      }
    }

    const hybrid = kaiyi.find((model) => model.id === 'kaiyi-x7-hybrid-2026');
    assert.ok(hybrid);
    const hybridHtml = renderToStaticMarkup(createElement(ModelDetail, { model: hybrid }));
    assert.match(hybridHtml, /80 km/);
    assert.match(hybridHtml, /154 HP/);
    assert.doesNotMatch(hybridHtml, /100 km|35\.000|X7 Pro Hybrid/);

    const pro = kaiyi.find((model) => model.id === 'kaiyi-x3-pro-2026');
    assert.ok(pro);
    const proHtml = renderToStaticMarkup(createElement(ModelDetail, { model: pro }));
    assert.match(proHtml, /145 HP/);
    assert.doesNotMatch(proHtml, /154 HP/);
  });

  it('incluye a Kaiyi en el sitemap y en llms.txt, y deja a Jaecoo afuera', () => {
    const urls = sitemap().map((item) => item.url);
    const llms = llmsTxt();
    for (const model of getModelsByBrand('Kaiyi')) {
      const path = modelPath(model);
      assert.equal(urls.some((url) => url.endsWith(path)), true, path);
      assert.equal(llms.includes(`https://www.autoschinos.ar${path}`), true, path);
    }
    assert.equal(urls.some((url) => url.endsWith('/marcas/kaiyi')), true);
    assert.equal(urls.some((url) => url.includes('/marcas/jaecoo')), false);
    assert.equal(llms.includes('/marcas/jaecoo'), false);
    assert.equal(llms.includes('/marcas/kaiyi'), true);
    for (const amount of PRECIOS) {
      assert.equal(llms.includes(amount), false, amount);
    }
  });
});

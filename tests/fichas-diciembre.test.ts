import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import ModelDetail from '../src/components/ModelDetail';
import { getSheet } from '../src/data/technical';
import { displayName } from '../src/lib/display-name';
import { toListingCards } from '../src/lib/listing-card';
import { llmsTxt } from '../src/lib/llms';
import { getAllModels, getModelBySlugs, modelPath } from '../src/lib/models';
import { modelPageSeo } from '../src/lib/page-seo';
import { publicPrices, publicProfile } from '../src/lib/technical/editorial';

const FICHAS = [
  ['chery', 'tiggo-4-hybrid', 'Chery Tiggo 4 Hybrid', 'USD 32.500'],
  ['haval', 'h7', 'Haval H7', 'USD 37.900'],
  ['haval', 'h7-hev', 'Haval H7 HEV', 'USD 37.900'],
  ['haval', 'jolion-hev', 'Haval Jolion HEV', 'USD 28.990'],
  ['changan', 'deepal-s05', 'Deepal S05', 'USD 33.990'],
  ['leapmotor', 'b10', 'Leapmotor B10', ''],
  ['leapmotor', 'c10', 'Leapmotor C10', ''],
  ['tank', 'tank-300', 'Tank 300', 'USD 51.900'],
  ['geely', 'icon', 'Geely ICON', 'USD 30.800'],
  ['geely', 'ex5', 'Geely EX5', ''],
  ['lynk-co', '06', 'Lynk & Co 06', ''],
  ['byd', 'ti7', 'BYD Ti7', 'USD 59.990'],
] as const;

describe('fichas de diciembre', () => {
  it('publica cada ficha, indexable y en el sitemap, con el precio solo en la ficha', () => {
    const urls = sitemap().map((item) => item.url);
    const llms = llmsTxt();
    const cards = JSON.stringify(toListingCards(getAllModels()));
    const jolion = getModelBySlugs('haval', 'jolion');
    assert.ok(jolion);
    assert.equal(publicPrices(getSheet(jolion.id)).some((price) => price.amount.includes('28.990')), false);
    assert.doesNotMatch(jolion.precio, /28\.990/);

    for (const [brand, slug, name, amount] of FICHAS) {
      const model = getModelBySlugs(brand, slug);
      assert.ok(model, `${brand}/${slug}`);
      assert.equal(model.noindex, undefined, model.id);
      assert.equal(displayName(model.brand, model.nombre), name, model.id);
      const path = modelPath(model);
      assert.equal(urls.some((url) => url.endsWith(path)), true, path);
      assert.equal(llms.includes(path), true, path);

      const prices = publicPrices(getSheet(model.id));
      const seo = modelPageSeo(model, publicProfile(model, getSheet(model.id)));
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      if (amount) {
        assert.equal(prices.some((price) => price.amount === amount), true, model.id);
        assert.ok(prices.every((price) => price.note === 'Precio publicado por la marca'), model.id);
        const visible = amount.replace(/^USD /, 'US\\$ ').replace('.', '\\.');
        assert.match(html, new RegExp(visible));
        assert.doesNotMatch(html, /\bUSD\b/);
        assert.match(html, /Precio publicado por la marca/);
        assert.match(seo.title, /US\$/);
        assert.equal(cards.includes(amount.replace('USD ', '')), false, amount);
      } else {
        assert.equal(prices.length, 0, model.id);
        assert.doesNotMatch(seo.title, /US\$|USD/);
        assert.doesNotMatch(html, /\bUSD\b|US\$/);
      }
    }

    const ti7 = publicPrices(getSheet('byd-ti7-2026'));
    assert.equal(ti7.length, 2);
    assert.equal(ti7[1]?.amount, 'USD 62.990');
    const ti7Model = getModelBySlugs('byd', 'ti7');
    assert.ok(ti7Model);
    assert.match(modelPageSeo(ti7Model, publicProfile(ti7Model, getSheet('byd-ti7-2026'))).title, /desde US\$ 59\.990/);

    const tank = publicPrices(getSheet('tank-300-2026'));
    assert.equal(tank[0]?.bonificado, 'USD 49.900');
    const tankModel = getModelBySlugs('tank', 'tank-300');
    assert.ok(tankModel);
    assert.equal(
      modelPageSeo(tankModel, publicProfile(tankModel, getSheet('tank-300-2026'))).title,
      'Tank 300: precio US$ 51.900 y ficha técnica'
    );
  });
});

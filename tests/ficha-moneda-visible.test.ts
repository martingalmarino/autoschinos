import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import JsonLd from '../src/components/JsonLd';
import ModelCard from '../src/components/ModelCard';
import ModelDetail from '../src/components/ModelDetail';
import { getSheet } from '../src/data/technical';
import { vehicleJsonLd } from '../src/lib/json-ld';
import { toListingCards, toSearchChoices } from '../src/lib/listing-card';
import { getAllModels, modelPath } from '../src/lib/models';
import { modelPageSeo } from '../src/lib/page-seo';
import { publicPrices, publicProfile } from '../src/lib/technical/editorial';

function visibleText(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function figure(amount: string): string {
  return amount.replace(/\./g, '\\.');
}

describe('moneda visible de la ficha', () => {
  it('el HTML no muestra USD y el JSON-LD conserva la moneda del precio', () => {
    for (const model of getAllModels()) {
      const sheet = getSheet(model.id);
      const prices = publicPrices(sheet);
      const detail = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const vehicle = vehicleJsonLd(model, modelPath(model));
      const html = `${detail}${renderToStaticMarkup(createElement(JsonLd, { data: vehicle }))}`;
      const visible = visibleText(html);

      assert.doesNotMatch(visible, /\bUSD\b/, model.id);
      const seo = modelPageSeo(model, publicProfile(model, sheet));
      assert.doesNotMatch(`${seo.title} ${seo.description}`, /\bUSD\b/, model.id);

      for (const price of prices) {
        assert.match(price.amount, /^(USD|ARS)\s+[\d.]+$/, model.id);
        if (price.moneda === 'ARS') {
          assert.match(price.amount, /^ARS\s+[\d.]+$/, model.id);
          assert.match(visible, new RegExp(`ARS ${figure(price.amount.slice(4))}`), model.id);
        } else {
          assert.match(price.amount, /^USD\s+[\d.]+$/, model.id);
          assert.match(visible, new RegExp(`US\\$ ${figure(price.amount.slice(4))}`), model.id);
        }
        if (price.bonificado) {
          assert.match(price.bonificado, /^(USD|ARS)\s+[\d.]+$/, model.id);
          if (price.moneda === 'ARS') {
            assert.match(price.bonificado, /^ARS\s+[\d.]+$/, model.id);
            assert.match(visible, new RegExp(`ARS ${figure(price.bonificado.slice(4))}`), model.id);
          } else {
            assert.match(price.bonificado, /^USD\s+[\d.]+$/, model.id);
            assert.match(visible, new RegExp(`US\\$ ${figure(price.bonificado.slice(4))}`), model.id);
          }
        }
      }

      const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
        (match) => JSON.parse(match[1]) as { '@type'?: string; offers?: unknown }
      );
      const offers = blocks.flatMap((block) => {
        if (block['@type'] !== 'Vehicle' || block.offers == null) return [];
        return (Array.isArray(block.offers) ? block.offers : [block.offers]) as Array<{
          priceCurrency?: string;
          price?: string;
        }>;
      });

      const official = prices.filter((price) => price.secundaria !== true && price.fuente);
      if (official.length) assert.ok(offers.length > 0, model.id);
      else assert.equal(offers.length, 0, model.id);
      for (const offer of offers) {
        assert.ok(offer.priceCurrency === 'USD' || offer.priceCurrency === 'ARS', model.id);
        assert.match(offer.price ?? '', /^\d+$/, model.id);
      }
    }
  });

  it('home, catálogo y marcas no llevan el precio en el HTML ni en el DTO', () => {
    const payload = JSON.stringify({
      cards: toListingCards(getAllModels()),
      choices: toSearchChoices(getAllModels()),
    });
    assert.doesNotMatch(payload, /\bUSD\b|US\$/);

    const home = visibleText(
      renderToStaticMarkup(createElement(FeaturedCatalog, { models: getAllModels() }))
    );
    assert.doesNotMatch(home, /\bUSD\b|US\$/);

    for (const card of toListingCards(getAllModels())) {
      const html = renderToStaticMarkup(createElement(ModelCard, { model: card }));
      assert.doesNotMatch(html, /\bUSD\b|US\$/, card.id);
    }
  });
});

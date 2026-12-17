import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import ModelCard from '../src/components/ModelCard';
import ModelDetail from '../src/components/ModelDetail';
import RelatedModels from '../src/components/RelatedModels';
import {
  getAllModels,
  getModelBySlugs,
  modelPath,
  type CarModel,
} from '../src/lib/models';
import { RELATED_LIMIT, relatedModels, segmentFamily } from '../src/lib/related-models';

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function hrefs(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

describe('tarjetas sin precio', () => {
  it('la home no muestra importe ni fecha de lista, y la variante con precio sí', () => {
    const tiggo = byId('chery-tiggo-2-pro-2025');
    const withPrice = renderToStaticMarkup(createElement(ModelCard, { model: tiggo }));
    const withoutPrice = renderToStaticMarkup(
      createElement(ModelCard, { model: tiggo, showPrice: false })
    );
    const home = renderToStaticMarkup(
      createElement(FeaturedCatalog, { models: getAllModels() })
    );

    assert.match(withPrice, /USD 23\.000/);
    assert.match(withPrice, /Tiggo 2 PRO MAX Comfort MT/);
    assert.match(withPrice, /Lista del 6 de octubre de 2026/);
    assert.match(withPrice, /alt="Chery Tiggo 2 Pro"/);
    assert.match(withPrice, /Ver ficha/);

    assert.doesNotMatch(withoutPrice, /USD/);
    assert.doesNotMatch(withoutPrice, /Lista del/);
    assert.doesNotMatch(withoutPrice, /Comfort MT/);
    assert.match(withoutPrice, /Chery/);
    assert.match(withoutPrice, /SUV compacto/);
    assert.match(withoutPrice, /alt="Chery Tiggo 2 Pro"/);
    assert.match(withoutPrice, />Tiggo 2 Pro</);
    assert.match(withoutPrice, /Ver ficha/);
    assert.match(withoutPrice, new RegExp(`href="${modelPath(tiggo)}"`));

    assert.doesNotMatch(home, /USD/);
    assert.doesNotMatch(home, /Lista del/);
    assert.match(home, /Tiggo 2 Pro/);
    assert.match(home, /Ver ficha/);
  });
});

describe('modelos parecidos', () => {
  it('arma 4 fichas reales, sin el modelo actual y sin precios', () => {
    const catalog = getAllModels();
    const seen = new Set<string>();

    for (const model of catalog) {
      const related = relatedModels(model, catalog);
      assert.equal(related.length, RELATED_LIMIT, model.id);
      assert.equal(related.some((item) => item.id === model.id), false, model.id);
      assert.equal(new Set(related.map((item) => item.id)).size, RELATED_LIMIT, model.id);

      const family = segmentFamily(model.categoria);
      const sameBrandSame = catalog.filter(
        (item) =>
          item.id !== model.id &&
          item.brand === model.brand &&
          family !== 'otro' &&
          segmentFamily(item.categoria) === family
      );
      const lead = related.slice(0, Math.min(sameBrandSame.length, related.length));
      for (const item of lead) {
        assert.equal(item.brand, model.brand, model.id);
        assert.equal(segmentFamily(item.categoria), family, model.id);
      }

      const otherSame = catalog.filter(
        (item) =>
          item.id !== model.id &&
          item.brand !== model.brand &&
          family !== 'otro' &&
          segmentFamily(item.categoria) === family
      );
      const from = lead.length;
      const next = related.slice(from, from + otherSame.length);
      for (const item of next) {
        assert.notEqual(item.brand, model.brand, model.id);
        assert.equal(segmentFamily(item.categoria), family, `${model.id} -> ${item.id}`);
      }

      for (const item of related) {
        const path = modelPath(item);
        const parts = path.split('/');
        assert.equal(getModelBySlugs(parts[2], parts[3])?.id, item.id);
        assert.match(item.imagen, /^\/images\//);
        seen.add(path);
      }
    }

    assert.ok(seen.size >= RELATED_LIMIT);
  });

  it('en el X55 II prioriza los SUV compactos de BAIC', () => {
    const related = relatedModels(byId('baic-x55-ii-2025'), getAllModels());
    assert.deepEqual(
      related.slice(0, 2).map((model) => model.id),
      ['baic-x35-2025', 'baic-x55-plus-2025']
    );
    assert.equal(segmentFamily(related[2].categoria), 'suv-compacto');
    assert.notEqual(related[2].brand, 'BAIC');
  });

  it('la ficha muestra el precio propio, saca Consultar y enlaza modelos parecidos sin precio', () => {
    const samples = [
      'chery-tiggo-2-pro-2025',
      'chery-tiggo-4-pro-2025',
      'chery-tiggo-8-pro-2023',
      'byd-dolphin-mini-2025',
      'haval-h6-2025',
      'foton-aumark-tm1-cd-2025',
      'mg-cyberster-2025',
    ];

    for (const id of samples) {
      const model = byId(id);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const related = relatedModels(model, getAllModels());
      const links = hrefs(html);

      assert.doesNotMatch(html, /Consultar/);
      assert.doesNotMatch(html, /wa\.me/);
      assert.doesNotMatch(html, /¿Te interesa este vehículo/);
      assert.match(html, /Modelos parecidos/);
      assert.match(html, /De la misma marca o de un segmento parecido\./);
      assert.match(html, new RegExp(`alt="${model.brand} ${model.nombre}"`));

      for (const item of related) {
        const path = modelPath(item);
        assert.ok(links.includes(path), `${id} missing ${path}`);
        const card = renderToStaticMarkup(
          createElement(ModelCard, { model: item, showPrice: false })
        );
        assert.doesNotMatch(card, /USD|ARS|Lista del/);
      }
    }

    const tiggo = renderToStaticMarkup(
      createElement(ModelDetail, { model: byId('chery-tiggo-2-pro-2025') })
    );
    assert.match(tiggo, /USD 23\.000/);
    assert.match(tiggo, /Lista del 6 de octubre de 2026/);

    const block = renderToStaticMarkup(
      createElement(RelatedModels, {
        models: relatedModels(byId('chery-tiggo-8-pro-2023'), getAllModels()),
      })
    );
    assert.doesNotMatch(block, /USD|Lista del|Consultar/);
    const modelLinks = hrefs(block).filter((href) => /^\/marcas\/[^/]+\/[^/]+$/.test(href));
    assert.deepEqual(modelLinks, relatedModels(byId('chery-tiggo-8-pro-2023'), getAllModels()).map(modelPath));
  });
});

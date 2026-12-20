import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import ModelCard from '../src/components/ModelCard';
import ModelDetail from '../src/components/ModelDetail';
import RelatedModels from '../src/components/RelatedModels';
import {
  catalogSort,
  getAllModels,
  getModelBySlugs,
  getModelsByBrand,
  modelPath,
  type CarModel,
} from '../src/lib/models';
import { displayName } from '../src/lib/display-name';
import { toListingCard, toListingCards } from '../src/lib/listing-card';
import { RELATED_LIMIT, relatedModels, segmentFamily } from '../src/lib/related-models';

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function hrefs(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function textContent(html: string): string {
  return html.replace(/<[^>]+>/g, '');
}

function fake(partial: {
  id: string;
  brand: string;
  nombre: string;
  categoria: string;
  combustible: string;
  precioOrden: CarModel['precioOrden'];
}): CarModel {
  return {
    año: '2025',
    transmision: '',
    precio: '',
    imagen: '/images/x.jpg',
    descripcion: '',
    especificaciones: { motor: '', potencia: '', traccion: '', capacidad_tanque: '', peso: '' },
    caracteristicas: [],
    preciosPublicos: [],
    ...partial,
  };
}

describe('tarjetas sin precio', () => {
  it('la tarjeta no muestra importe ni fecha de lista en home, catálogo ni marcas', () => {
    const tiggo = byId('chery-tiggo-2-pro-2025');
    const card = renderToStaticMarkup(createElement(ModelCard, { model: toListingCard(tiggo) }));
    const home = renderToStaticMarkup(
      createElement(FeaturedCatalog, { models: getAllModels() })
    );
    const chery = renderToStaticMarkup(
      createElement(
        'div',
        null,
        toListingCards(getModelsByBrand('Chery')).map((model) =>
          createElement(ModelCard, { key: model.id, model })
        )
      )
    );
    const priced = getAllModels().filter((model) => model.preciosPublicos.length > 0);
    const listings = renderToStaticMarkup(
      createElement(
        'div',
        null,
        toListingCards(priced).map((model) => createElement(ModelCard, { key: model.id, model }))
      )
    );

    assert.doesNotMatch(card, /USD|Lista del|Comfort MT/);
    assert.match(card, /Chery/);
    assert.match(card, /SUV compacto/);
    assert.match(card, /alt="Chery Tiggo 2 Pro"/);
    assert.match(card, />Chery Tiggo 2 Pro</);
    assert.match(card, /aria-label="Ver ficha del Chery Tiggo 2 Pro"/);
    assert.match(card, /Ver ficha/);
    assert.match(card, new RegExp(`href="${modelPath(tiggo)}"`));

    assert.doesNotMatch(home, /USD|Lista del/);
    assert.match(home, /Tiggo 2 Pro/);
    assert.match(home, /Ver ficha/);
    assert.doesNotMatch(chery, /USD|Lista del/);
    assert.doesNotMatch(listings, /USD|Lista del/);
    assert.ok(priced.length > 0);

    assert.equal(catalogSort('precio'), 'marca-asc');
    assert.equal(catalogSort(null), 'marca-asc');
    assert.equal(catalogSort('recientes'), 'recientes');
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
          item.noindex !== true &&
          item.brand === model.brand &&
          family !== 'otro' &&
          segmentFamily(item.categoria) === family
      );
      const lead = related.slice(0, Math.min(sameBrandSame.length, 2, related.length));
      for (const item of lead) {
        assert.equal(item.brand, model.brand, model.id);
        assert.equal(segmentFamily(item.categoria), family, model.id);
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
      ['baic-x55-plus-2025', 'baic-x35-2025']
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
      const visible = displayName(model.brand, model.nombre);
      assert.match(html, new RegExp(`Modelos parecidos al ${escapeRegExp(visible)}`));
      assert.doesNotMatch(html, /ORA ORA|MG MG/);
      assert.doesNotMatch(html, /De la misma marca o de un segmento parecido\./);
      assert.doesNotMatch(html, /Otros modelos del mismo segmento\./);
      assert.doesNotMatch(html, /Seguí explorando/);
      const h1 = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '';
      assert.equal(textContent(h1), visible);
      assert.match(html, new RegExp(`alt="${escapeRegExp(visible)}"`));

      for (const item of related) {
        const path = modelPath(item);
        assert.ok(links.includes(path), `${id} missing ${path}`);
        const card = renderToStaticMarkup(createElement(ModelCard, { model: toListingCard(item) }));
        assert.doesNotMatch(card, /USD|ARS|Lista del/);
      }
    }

    const tiggo = renderToStaticMarkup(
      createElement(ModelDetail, { model: byId('chery-tiggo-2-pro-2025') })
    );
    assert.match(tiggo, /US\$ 23\.000/);
    assert.match(tiggo, /Lista del 4 de diciembre de 2026/);

    const tiggo8 = byId('chery-tiggo-8-pro-2023');
    const block = renderToStaticMarkup(
      createElement(RelatedModels, {
        current: tiggo8,
        models: relatedModels(tiggo8, getAllModels()),
      })
    );
    assert.doesNotMatch(block, /USD|Lista del|Consultar/);
    assert.match(block, /Modelos parecidos al Chery Tiggo 8 Pro/);
    const modelLinks = [
      ...new Set(hrefs(block).filter((href) => /^\/marcas\/[^/]+\/[^/]+$/.test(href))),
    ];
    assert.deepEqual(modelLinks, relatedModels(tiggo8, getAllModels()).map(modelPath));
  });

  it('el texto del H1 y de las anclas separa marca y modelo', () => {
    const model = byId('chery-tiggo-2-pro-2025');
    const detail = renderToStaticMarkup(createElement(ModelDetail, { model }));
    const h1 = detail.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '';
    assert.equal(textContent(h1), 'Chery Tiggo 2 Pro');
    assert.match(h1, /Chery<\/span> <span/);

    const card = renderToStaticMarkup(createElement(ModelCard, { model: toListingCard(model) }));
    const anchors = [...card.matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)].map((match) =>
      textContent(match[1])
    );
    assert.ok(anchors.includes('Chery Tiggo 2 Pro'));
    assert.match(card, /aria-label="Ver ficha del Chery Tiggo 2 Pro"/);

    const block = renderToStaticMarkup(
      createElement(RelatedModels, {
        current: model,
        models: relatedModels(model, getAllModels()),
      })
    );
    const relatedAnchors = [...block.matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)]
      .map((match) => textContent(match[1]))
      .filter((label) => label !== 'Ver ficha');
    assert.ok(relatedAnchors.length >= 4);
    for (const label of relatedAnchors) {
      assert.match(label, / /);
      assert.equal(label.includes('  '), false);
    }
    assert.equal(textContent(block.match(/<h2[^>]*>[\s\S]*?<\/h2>/)?.[0] ?? ''), 'Modelos parecidos al Chery Tiggo 2 Pro');
  });

  it('el encabezado de la tarjeta separa la marca del segmento', () => {
    const hev = byId('haval-h6-hev-2025');
    const card = renderToStaticMarkup(createElement(ModelCard, { model: toListingCard(hev) }));
    const header = card.match(/<div class="flex justify-between[\s\S]*?<\/div>/)?.[0] ?? '';
    assert.equal(textContent(header), 'Haval SUV híbrido mediano');
    assert.equal(header.includes('HavalSUV'), false);
    assert.match(header, /Haval<\/span> /);

    const h6 = renderToStaticMarkup(
      createElement(ModelDetail, { model: byId('haval-h6-2025') })
    );
    assert.match(textContent(h6), /Haval SUV/);
    assert.equal(h6.includes('HavalSUV'), false);
  });

  it('prioriza la misma energía y un precio cercano sin salirse del segmento', () => {
    const current = fake({
      id: 'actual',
      brand: 'Chery',
      nombre: 'Actual',
      categoria: 'SUV compacto',
      combustible: 'Nafta',
      precioOrden: { moneda: 'USD', monto: 20000 },
    });
    const catalog = [
      current,
      fake({
        id: 'nafta-cerca',
        brand: 'Geely',
        nombre: 'Nafta cerca',
        categoria: 'SUV compacto',
        combustible: 'Nafta',
        precioOrden: { moneda: 'USD', monto: 21000 },
      }),
      fake({
        id: 'nafta-lejos',
        brand: 'Haval',
        nombre: 'Nafta lejos',
        categoria: 'SUV compacto',
        combustible: 'Nafta',
        precioOrden: { moneda: 'USD', monto: 50000 },
      }),
      fake({
        id: 'electrico',
        brand: 'BYD',
        nombre: 'Eléctrico',
        categoria: 'SUV compacto',
        combustible: '100% eléctrico',
        precioOrden: { moneda: 'USD', monto: 19000 },
      }),
    ];

    assert.deepEqual(
      relatedModels(current, catalog).map((model) => model.id),
      ['nafta-cerca', 'nafta-lejos', 'electrico']
    );
  });

  it('cada ficha recibe enlaces y las marcas de un solo modelo completan el bloque', () => {
    const catalog = getAllModels();
    const inbound = new Map(catalog.map((model) => [model.id, 0]));

    for (const model of catalog) {
      const related = relatedModels(model, catalog);
      assert.equal(related.length, RELATED_LIMIT, model.id);
      for (const item of related) {
        assert.notEqual(item.noindex, true, `${model.id} -> ${item.id}`);
        inbound.set(item.id, (inbound.get(item.id) ?? 0) + 1);
      }
    }

    for (const model of catalog) {
      const count = inbound.get(model.id) ?? 0;
      if (model.noindex === true) assert.equal(count, 0, model.id);
      else assert.ok(count >= 2, `${model.id} recibe ${count} enlaces`);
    }

    for (const id of ['ora-3-2025', 'lifan-mamut-2025']) {
      const model = byId(id);
      const related = relatedModels(model, catalog);
      assert.equal(related.length, RELATED_LIMIT, id);
      assert.equal(related.some((item) => item.id === model.id), false);
      assert.ok(related.some((item) => item.brand !== model.brand), id);
    }
  });
});

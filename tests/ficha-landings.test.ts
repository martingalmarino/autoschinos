import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import { metadata as baratosMeta } from '../src/app/autos-chinos-mas-baratos-argentina/page';
import { metadata as electricosMeta } from '../src/app/autos-chinos-electricos-argentina/page';
import { metadata as hibridosMeta } from '../src/app/autos-chinos-hibridos-argentina/page';
import { metadata as chicosMeta } from '../src/app/autos-chinos-chicos-argentina/page';
import { metadata as suvMeta } from '../src/app/suv-chinos-argentina/page';
import { metadata as pickupsMeta } from '../src/app/pick-ups-chinas-argentina/page';
import ModelDetail from '../src/components/ModelDetail';
import {
  FICHA_LANDING_ORDER,
  LANDING_PATHS,
  fichaLandingSentence,
  landingIncludesModel,
  landingView,
  landingsForModel,
} from '../src/lib/landings';
import { getAllModels, modelPath, type CarModel } from '../src/lib/models';

const SKIP_IDS = [
  'foton-v9-2025',
  'mg-4-2025',
  'greatwall-wingle-7-2025',
  'dongfeng-captain-d-2025',
] as const;

const LANDING_META = {
  '/autos-chinos-mas-baratos-argentina': baratosMeta,
  '/autos-chinos-electricos-argentina': electricosMeta,
  '/autos-chinos-hibridos-argentina': hibridosMeta,
  '/autos-chinos-chicos-argentina': chicosMeta,
  '/suv-chinos-argentina': suvMeta,
  '/pick-ups-chinas-argentina': pickupsMeta,
} as const;

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function hrefs(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1] ?? '');
}

function landingHrefs(html: string): string[] {
  return hrefs(html).filter((href) => (LANDING_PATHS as readonly string[]).includes(href));
}

function skipFicha(model: CarModel): boolean {
  if (SKIP_IDS.includes(model.id as (typeof SKIP_IDS)[number])) return true;
  if (model.noindex === true) return true;
  if (/^lifan$/i.test(model.brand) || /jaecoo/i.test(model.brand)) return true;
  const path = modelPath(model);
  return path === '/marcas/deepal' || path.startsWith('/marcas/deepal/');
}

function robotsNoindex(robots: unknown): boolean {
  if (!robots) return false;
  if (typeof robots === 'string') return /noindex/i.test(robots);
  if (typeof robots === 'object' && robots && 'index' in robots) {
    return (robots as { index?: boolean }).index === false;
  }
  return false;
}

describe('enlaces de ficha a landings de segmento', () => {
  it('la pertenencia sale de las mismas filas que arma cada landing', () => {
    for (const path of LANDING_PATHS) {
      const ids = landingView(path).rows.map((row) => row.id);
      assert.equal(new Set(ids).size, ids.length, path);
      for (const model of getAllModels()) {
        assert.equal(landingIncludesModel(path, model.id), ids.includes(model.id), `${path} ${model.id}`);
      }
    }

    const haval = byId('haval-h6-2025');
    assert.deepEqual(landingsForModel(haval), ['/suv-chinos-argentina']);
    assert.equal(
      fichaLandingSentence(haval),
      'También figura en la comparativa de [SUV chinos en Argentina](/suv-chinos-argentina).'
    );

    const dolphin = byId('byd-dolphin-mini-2025');
    assert.deepEqual(landingsForModel(dolphin), [
      '/autos-chinos-electricos-argentina',
      '/autos-chinos-chicos-argentina',
      '/autos-chinos-mas-baratos-argentina',
    ]);
    assert.equal(
      fichaLandingSentence(dolphin),
      'También figura en la comparativa de [autos chinos eléctricos en Argentina](/autos-chinos-electricos-argentina), en la de [autos chinos chicos en Argentina](/autos-chinos-chicos-argentina) y en la de [autos chinos más baratos en Argentina](/autos-chinos-mas-baratos-argentina).'
    );

    const shark = byId('byd-shark-2026');
    assert.deepEqual(landingsForModel(shark), [
      '/pick-ups-chinas-argentina',
      '/autos-chinos-hibridos-argentina',
    ]);
    assert.equal(
      fichaLandingSentence(shark),
      'También figura en la comparativa de [pick-ups chinas en Argentina](/pick-ups-chinas-argentina) y en la de [autos chinos híbridos en Argentina](/autos-chinos-hibridos-argentina).'
    );
  });

  it('cada landing enlazada está en el sitemap y no lleva noindex', () => {
    const urls = sitemap().map((item) => item.url);
    for (const path of LANDING_PATHS) {
      assert.equal(urls.some((url) => url.endsWith(path)), true, path);
      assert.equal(robotsNoindex(LANDING_META[path].robots), false, path);
    }
    assert.deepEqual([...FICHA_LANDING_ORDER].sort(), [...LANDING_PATHS].sort());
  });

  it('la ficha enlaza solo a las landings que incluyen al modelo, sin nofollow ni precios', () => {
    for (const model of getAllModels()) {
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const expected = skipFicha(model)
        ? []
        : LANDING_PATHS.filter((path) => landingIncludesModel(path, model.id));
      const linked = [...new Set(landingHrefs(html))];
      assert.deepEqual(linked.sort(), [...expected].sort(), model.id);

      for (const path of LANDING_PATHS) {
        const inLanding = landingIncludesModel(path, model.id);
        if (!inLanding || skipFicha(model)) {
          assert.equal(html.includes(`href="${path}"`), false, `${model.id} no debe enlazar ${path}`);
        }
      }

      for (const href of landingHrefs(html)) {
        assert.equal(href.startsWith('/'), true, href);
        assert.equal(href.startsWith('http'), false, href);
        const tag = html.match(new RegExp(`<a\\b[^>]*href="${href}"[^>]*>`))?.[0] ?? '';
        assert.ok(tag, `${model.id} ${href}`);
        assert.doesNotMatch(tag, /nofollow/i, `${model.id} ${href}`);
        assert.doesNotMatch(tag, /rel=/i, `${model.id} ${href}`);
      }

      const sentence = fichaLandingSentence(model);
      if (!sentence) {
        assert.doesNotMatch(html, /También figura en la comparativa/);
        continue;
      }
      assert.match(html, /También figura en la comparativa/);
      const block = html.slice(html.indexOf('También figura en la comparativa'));
      const paragraph = block.slice(0, block.indexOf('</p>') + 4);
      assert.doesNotMatch(paragraph, /US\$|USD|ARS|\$\s?\d/);
      assert.doesNotMatch(paragraph, /nofollow/i);
    }
  });

  it('las fichas excluidas y Lifan no reciben el bloque', () => {
    for (const id of SKIP_IDS) {
      const model = byId(id);
      assert.deepEqual(landingsForModel(model), []);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      assert.equal(landingHrefs(html).length, 0, id);
      assert.doesNotMatch(html, /También figura en la comparativa/);
    }

    for (const model of getAllModels().filter((item) => /^lifan$/i.test(item.brand))) {
      assert.deepEqual(landingsForModel(model), [], model.id);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      assert.equal(landingHrefs(html).length, 0, model.id);
    }

    assert.equal(
      getAllModels().some((model) => /jaecoo/i.test(model.brand) || modelPath(model).startsWith('/marcas/jaecoo')),
      false
    );
    assert.equal(
      getAllModels().some((model) => modelPath(model) === '/marcas/deepal' || modelPath(model).startsWith('/marcas/deepal/')),
      false
    );
  });

  it('la frase de landings no usa nuestra ni nuestro', () => {
    for (const model of getAllModels()) {
      const sentence = fichaLandingSentence(model);
      if (!sentence) continue;
      assert.doesNotMatch(sentence, /nuestra|nuestro/i, model.id);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const block = html.slice(html.indexOf('También figura en la comparativa'));
      const paragraph = block.slice(0, block.indexOf('</p>') + 4);
      assert.doesNotMatch(paragraph, /nuestra|nuestro/i, model.id);
    }
  });
});

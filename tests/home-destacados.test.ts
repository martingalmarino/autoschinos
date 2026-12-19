import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import Hero from '../src/components/Hero';
import {
  editorialIssues,
  FALLBACK_SLIDE_IDS,
  loadHomeEditorial,
  orderHomeFeatured,
  parseHomeEditorial,
  selectHomeSlides,
  type HomeEditorial,
} from '../src/lib/home-destacados';
import { toListingCards } from '../src/lib/listing-card';
import { getAllModels, modelPath, publishedModels } from '../src/lib/models';

const FILE = new URL('../src/data/editorial/home-destacados.json', import.meta.url);
const SLIDER = [
  'chery-tiggo-7-pro-2026',
  'byd-dolphin-mini-2025',
  'byd-atto-2-dm-i-2026',
  'byd-song-pro-dmi-2025',
  'baic-bj30-2025',
  'byd-yuan-pro-2025',
];
const DESTACADOS = [
  'chery-tiggo-4-pro-2025',
  'byd-seal-5-dm-i-2026',
  'dongfeng-van-312-2025',
  'haval-h6-hev-2025',
  'byd-seal-u-dm-i-2026',
  'dongfeng-captain-w412-2025',
  'baic-eu5-2025',
  'byd-shark-2026',
  'baic-bj60-2025',
  'ora-3-2025',
  'changan-cs55-plus-2026',
  'jac-t8-2024',
];
const EXCLUIDOS = [
  'haval-jolion-2025',
  'foton-gratour-t3-cd-2025',
  'foton-v9-2025',
  'mg-4-2025',
  'greatwall-wingle-7-2025',
  'dongfeng-captain-d-2025',
];

function editorial(): HomeEditorial {
  const loaded = loadHomeEditorial(FILE.pathname);
  assert.ok(loaded);
  return loaded;
}

describe('criterio mensual de la home', () => {
  it('rechaza slugs inexistentes, noindex o repetidos', () => {
    const models = getAllModels();
    const current = editorial();
    assert.deepEqual(editorialIssues(current, models), []);
    assert.deepEqual(current.slider.map((item) => item.slug), SLIDER);
    assert.deepEqual(current.destacados.map((item) => item.slug), DESTACADOS);
    assert.deepEqual(current.excluidos.map((item) => item.slug), EXCLUIDOS);
    for (const slug of EXCLUIDOS) {
      assert.equal(SLIDER.includes(slug), false, slug);
      assert.equal(DESTACADOS.includes(slug), false, slug);
    }

    const broken: HomeEditorial = {
      ...current,
      slider: [
        ...current.slider,
        { ...current.slider[0], slug: 'no-existe-2026' },
        { ...current.slider[0], slug: 'foton-v9-2025' },
        { ...current.slider[0], slug: current.slider[0].slug },
      ],
      destacados: [
        ...current.destacados,
        { slug: 'mg-4-2025', motivo: 'busqueda' },
        { slug: current.destacados[0].slug, motivo: 'vendido' },
      ],
    };
    const issues = editorialIssues(broken, models);
    assert.ok(issues.some((issue) => issue.includes('inexistente: no-existe-2026')));
    assert.ok(issues.some((issue) => issue.includes('no elegible: foton-v9-2025')));
    assert.ok(issues.some((issue) => issue.includes('no elegible: mg-4-2025')));
    assert.ok(issues.some((issue) => issue.includes(`repetido: ${current.slider[0].slug}`)));
    assert.ok(issues.some((issue) => issue.includes(`repetido: ${current.destacados[0].slug}`)));
  });

  it('no guarda precios y la home cae al orden anterior si el archivo falta o está vacío', () => {
    const raw = fs.readFileSync(FILE, 'utf8');
    assert.equal(/US\$|\bUSD\b|"precio"/i.test(raw), false);
    const models = publishedModels();
    assert.deepEqual(selectHomeSlides(models, null).map((model) => model.id), [...FALLBACK_SLIDE_IDS]);
    assert.deepEqual(orderHomeFeatured(models, null).map((model) => model.id), models.map((model) => model.id));
    assert.equal(parseHomeEditorial('{"slider":[],"destacados":[]}'), null);
    assert.equal(loadHomeEditorial('/tmp/home-destacados-que-no-existe.json'), null);
    assert.deepEqual(
      selectHomeSlides(models, loadHomeEditorial('/tmp/home-destacados-que-no-existe.json')).map((model) => model.id),
      [...FALLBACK_SLIDE_IDS],
    );
  });

  it('deja afuera del slider y de los destacados a los excluidos', () => {
    const models = publishedModels();
    const current = editorial();
    const blocked: HomeEditorial = {
      ...current,
      slider: [
        { ...current.slider[0], slug: 'haval-jolion-2025' },
        { ...current.slider[0], slug: 'foton-gratour-t3-cd-2025' },
        ...current.slider,
      ],
      destacados: [
        { slug: 'haval-jolion-2025', motivo: 'busqueda' },
        { slug: 'foton-v9-2025', motivo: 'busqueda' },
        { slug: 'mg-4-2025', motivo: 'busqueda' },
        ...current.destacados,
      ],
      excluidos: [
        ...current.excluidos,
        { slug: 'haval-jolion-2025', motivo: 'no promocionar', fecha: '18/12/2026' },
        { slug: 'no-esta', motivo: 'otro' as 'discontinuado', fecha: '18-12-2026' },
      ],
    };
    const issues = editorialIssues(blocked, getAllModels());
    assert.ok(issues.some((issue) => issue.includes('excluido: haval-jolion-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido: foton-gratour-t3-cd-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido: foton-v9-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido: mg-4-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido repetido: haval-jolion-2025')));
    assert.ok(issues.some((issue) => issue.includes('motivo de exclusión inválido: no-esta')));
    assert.ok(issues.some((issue) => issue.includes('fecha de exclusión inválida: no-esta')));
    assert.ok(issues.some((issue) => issue.includes('excluido inexistente: no-esta')));
    assert.deepEqual(selectHomeSlides(models, blocked).map((model) => model.id), SLIDER);
    assert.deepEqual(orderHomeFeatured(models, blocked).slice(0, 12).map((model) => model.id), DESTACADOS);
    assert.equal(
      orderHomeFeatured(models, blocked).slice(0, 12).some((model) => EXCLUIDOS.includes(model.id)),
      false,
    );
  });

  it('arma el slider y los 12 destacados sin cambiar las tarjetas ni colar un importe', () => {
    const models = publishedModels();
    const picks = editorial();
    const slides = selectHomeSlides(models, picks);
    const featured = orderHomeFeatured(models, picks);
    assert.deepEqual(slides.map((model) => model.id), SLIDER);
    assert.deepEqual(featured.slice(0, 12).map((model) => model.id), DESTACADOS);
    assert.equal(new Set(featured.map((model) => model.id)).size, featured.length);
    assert.deepEqual(featured.slice(12).map((model) => model.id), models.filter((model) => !DESTACADOS.includes(model.id)).map((model) => model.id));

    const cards = toListingCards(slides);
    assert.equal('precio' in cards[0], false);
    assert.equal(cards[0].imagen, slides[0].imagen);
    const html = renderToStaticMarkup(createElement(Hero, { slides: cards }))
      + renderToStaticMarkup(createElement(FeaturedCatalog, { models: featured }));
    assert.doesNotMatch(html, /US\$|\bUSD\b|Consultar precio/);
    assert.ok(html.includes(`href="${modelPath(slides[0])}"`));
    assert.ok(html.includes(encodeURIComponent(slides[0].imagen)));
    let cursor = html.indexOf('Autos chinos destacados');
    for (const model of featured.slice(0, 12)) {
      const at = html.indexOf(`href="${modelPath(model)}"`, cursor);
      assert.ok(at > cursor, model.id);
      cursor = at;
    }
  });
});

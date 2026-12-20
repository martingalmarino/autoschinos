import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ModelCard from '../src/components/ModelCard';
import ModelDetail from '../src/components/ModelDetail';
import { getSheet } from '../src/data/technical';
import { displayName } from '../src/lib/display-name';
import { vehicleJsonLd } from '../src/lib/json-ld';
import { toListingCard, toSearchChoice } from '../src/lib/listing-card';
import { getAllModels, modelPath, type CarModel } from '../src/lib/models';
import { modelCrumbs, modelPageSeo } from '../src/lib/page-seo';
import { publicProfile } from '../src/lib/technical/editorial';

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function textContent(html: string): string {
  return html.replace(/<[^>]+>/g, '');
}

describe('displayName', () => {
  it('no antepone la marca cuando el modelo ya la trae', () => {
    assert.equal(displayName('ORA', 'ORA 3 (Good Cat)'), 'ORA 3 (Good Cat)');
    assert.equal(displayName('ora', 'ORA 3 (Good Cat)'), 'ORA 3 (Good Cat)');
    assert.equal(displayName('MG', 'MG 4'), 'MG 4');
    assert.equal(displayName('MG', 'MG Cyberster'), 'MG Cyberster');
  });

  it('antepone la marca, con un espacio, cuando el modelo no la trae', () => {
    assert.equal(displayName('Haval', 'H6'), 'Haval H6');
    assert.equal(displayName('Chery', 'Tiggo 8 Pro'), 'Chery Tiggo 8 Pro');
  });

  it('exige un corte de palabra y no recorta un alias ni la marca en el medio', () => {
    assert.equal(displayName('ORA', 'ORANGE Cat'), 'ORA ORANGE Cat');
    assert.equal(displayName('Geely', 'Géely Atlas'), 'Géely Atlas');
    assert.equal(displayName('MG', 'New MG 3'), 'MG 3 (New MG 3)');
    assert.equal(displayName('MG', 'New MG ZS'), 'MG ZS (New MG ZS)');
    assert.equal(displayName('Great Wall', 'GWM Poer'), 'Great Wall GWM Poer');
    assert.equal(displayName('Great Wall', 'Poer Luxury'), 'Great Wall Poer Luxury');
  });

  it('la ficha del ORA no repite la marca y la del H6 sigue separando los dos spans', () => {
    const ora = byId('ora-3-2025');
    const h6 = byId('haval-h6-2025');
    const oraHtml = renderToStaticMarkup(createElement(ModelDetail, { model: ora }));
    const h6Html = renderToStaticMarkup(createElement(ModelDetail, { model: h6 }));
    const oraH1 = oraHtml.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '';
    const h6H1 = h6Html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '';

    assert.equal(textContent(oraH1), 'ORA 3 (Good Cat)');
    assert.doesNotMatch(oraHtml, /ORA ORA/);
    assert.match(oraHtml, /Modelos parecidos al ORA 3 \(Good Cat\)/);
    assert.equal(textContent(h6H1), 'Haval H6');
    assert.match(h6H1, /Haval<\/span> <span/);

    const oraSeo = modelPageSeo(ora, publicProfile(ora, getSheet(ora.id)));
    const h6Seo = modelPageSeo(h6, publicProfile(h6, getSheet(h6.id)));
    assert.equal(oraSeo.title.startsWith('ORA 3 (Good Cat)'), true);
    assert.doesNotMatch(oraSeo.title, /ORA ORA/);
    assert.doesNotMatch(oraSeo.description, /ORA ORA/);
    assert.equal(h6Seo.title.startsWith('Haval H6'), true);

    const oraJson = vehicleJsonLd(ora, modelPath(ora));
    assert.equal(oraJson.name, 'ORA 3 (Good Cat)');
    const offers = Array.isArray(oraJson.offers) ? oraJson.offers : [oraJson.offers];
    for (const offer of offers) {
      assert.equal(typeof offer, 'object');
      assert.doesNotMatch(String((offer as { name?: string }).name), /ORA ORA/);
    }

    assert.deepEqual(
      modelCrumbs(ora).map((item) => item.name),
      ['Inicio', 'Marcas', 'ORA', 'ORA 3 (Good Cat)']
    );
    assert.deepEqual(
      modelCrumbs(h6).map((item) => item.name),
      ['Inicio', 'Marcas', 'Haval', 'H6']
    );

    const card = renderToStaticMarkup(createElement(ModelCard, { model: toListingCard(ora) }));
    assert.match(card, />ORA 3 \(Good Cat\)</);
    assert.doesNotMatch(card, /ORA ORA/);
    assert.equal(toSearchChoice(ora).label, 'ORA 3 (Good Cat)');
    assert.equal(toSearchChoice(h6).label, 'Haval H6');
    assert.equal(toSearchChoice(ora).nombre, 'ORA 3 (Good Cat)');
  });

  it('solo cambia el texto visible de las fichas cuyo nombre ya abre con la marca', () => {
    const changed = getAllModels()
      .filter((model) => displayName(model.brand, model.nombre) !== `${model.brand} ${model.nombre}`)
      .map((model) => model.id)
      .sort();
    assert.deepEqual(changed, [
      'deepal-s05-2026',
      'mg-3-2025',
      'mg-3-hybrid-2026',
      'mg-4-2025',
      'mg-cyberster-2025',
      'mg-hs-hybrid-2026',
      'mg-zs-2025',
      'mg-zs-hybrid-2026',
      'ora-3-2025',
      'ora-5-hev-2026',
      'tank-300-2026',
    ]);
  });
});

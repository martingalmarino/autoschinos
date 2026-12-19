import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import { generateMetadata } from '../src/app/marcas/[brand]/[model]/page';
import ModelDetail from '../src/components/ModelDetail';
import { getSheet } from '../src/data/technical';
import { displayName } from '../src/lib/display-name';
import { toListingCards, toSearchChoices } from '../src/lib/listing-card';
import { llmsTxt } from '../src/lib/llms';
import { getAllModels, getModelBySlugs, modelPath } from '../src/lib/models';
import { modelPageSeo } from '../src/lib/page-seo';
import { publicPrices, publicProfile } from '../src/lib/technical/editorial';

function visible(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
}

describe('MG ZS naftero y MG ZS Hybrid+', () => {
  it('el New MG ZS publica la ficha oficial y no deja datos sin confirmar', () => {
    const model = getModelBySlugs('mg', 'new-mg-zs');
    assert.ok(model);
    assert.equal(model.transmision, 'CVT');
    assert.equal(model.especificaciones.capacidad_tanque, '55 L');
    assert.equal(model.especificaciones.traccion, 'Delantera');
    assert.match(model.especificaciones.potencia, /114 HP/);
    assert.match(model.especificaciones.potencia, /168 HP/);
    assert.equal(publicPrices(getSheet(model.id)).length, 1);
    assert.equal(publicPrices(getSheet(model.id))[0]?.amount, 'USD 24.900');

    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    const text = visible(html);
    assert.doesNotMatch(text, /sin confirmar|a confirmar|pendiente/i);
    assert.doesNotMatch(text, /no se mezclan|nota interna/i);
    assert.match(html, /href="\/marcas\/mg\/mg-zs-hybrid"/);
    assert.doesNotMatch(html, /href="\/marcas\/mg\/mg-zs-hybrid"[^>]*nofollow/);
    assert.match(text, /CVT/);
    assert.match(text, /55 L/);
  });

  it('publica el MG ZS Hybrid+ indexable, con precio solo en la ficha', async () => {
    const model = getModelBySlugs('mg', 'mg-zs-hybrid');
    assert.ok(model);
    assert.equal(model.noindex, undefined);
    assert.equal(model.nombre, 'MG ZS Hybrid+');
    assert.equal(displayName(model.brand, model.nombre), 'MG ZS Hybrid+');
    assert.equal(modelPath(model), '/marcas/mg/mg-zs-hybrid');

    const seo = modelPageSeo(model, publicProfile(model, getSheet(model.id)));
    assert.equal(seo.title, 'MG ZS Hybrid+: precio desde US$ 27.500 y ficha técnica');
    assert.ok(seo.description.length >= 120 && seo.description.length <= 160, seo.description);
    assert.match(seo.description, /US\$ 27\.500/);
    assert.match(seo.description, /191 HP/);

    const meta = await generateMetadata({
      params: Promise.resolve({ brand: 'mg', model: 'mg-zs-hybrid' }),
    });
    assert.equal(meta.robots, undefined);
    assert.equal(meta.title, 'MG ZS Hybrid+: precio desde US$ 27.500 y ficha técnica');

    const prices = publicPrices(getSheet(model.id));
    assert.deepEqual(
      prices.map((price) => [price.version, price.amount, price.note]),
      [
        ['Comfort', 'USD 27.500', 'Precio publicado por la marca'],
        ['Luxury', 'USD 29.900', 'Precio publicado por la marca'],
      ]
    );

    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    const text = visible(html);
    const h1 = html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? '';
    assert.match(h1, /MG ZS Hybrid\+/);
    assert.doesNotMatch(h1, /MG\s+MG/);
    assert.equal(visible(h1).trim(), 'MG ZS Hybrid+');

    assert.match(text, /US\$ 27\.500/);
    assert.match(text, /US\$ 29\.900/);
    assert.match(text, /18\/12\/2026/);
    assert.doesNotMatch(text, new RegExp(`${19}/${12}/2026`));
    assert.doesNotMatch(text, new RegExp(`${19} de diciembre`));
    assert.match(text, /Precio publicado por la marca/);
    assert.match(text, /191 HP/);
    assert.match(text, /AT3/);
    assert.match(text, /1,83 kWh/);
    assert.match(text, /41 L/);
    assert.doesNotMatch(text, /sin stock|sin confirmar|a confirmar|pendiente|WLTP|140\.000/i);
    assert.doesNotMatch(html, /\bUSD\b/);

    assert.match(html, /href="\/marcas\/mg\/new-mg-zs"/);
    assert.doesNotMatch(html, /href="\/marcas\/mg\/new-mg-zs"[^>]*nofollow/);
    assert.match(html, /href="https:\/\/www\.mgargentina\.ar\/model\/MG-ZS-HEV"[^>]*rel="[^"]*nofollow/);
    assert.match(
      html,
      /href="https:\/\/www\.autocosmos\.com\.ar\/catalogo\/vigente\/mg\/zs-hev"[^>]*rel="[^"]*nofollow"/
    );

    const path = modelPath(model);
    assert.equal(sitemap().some((item) => item.url.endsWith(path)), true);
    assert.equal(llmsTxt().includes(path), true);

    const listing = JSON.stringify({
      cards: toListingCards(getAllModels()),
      choices: toSearchChoices(getAllModels()),
    });
    assert.equal(listing.includes('27.500'), false);
    assert.equal(listing.includes('29.900'), false);
    assert.equal(listing.includes('27500'), false);
    assert.equal(listing.includes('29900'), false);
    assert.match(listing, /MG ZS Hybrid\+/);
  });
});

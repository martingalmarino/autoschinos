import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CatalogListing } from '../src/components/CatalogResults';
import { matchingBrands } from '../src/components/ModelDirectory';
import { catalogPageData, parseCatalogQuery } from '../src/lib/catalog';
import { toListingCards } from '../src/lib/listing-card';
import { publishedModels } from '../src/lib/models';

it('el directorio mantiene una ficha por modelo publicado incluso si los filtros no dan resultados', () => {
  const query = parseCatalogQuery({ search: 'modelo-inexistente' });
  const data = catalogPageData(publishedModels(), query);
  const indexModels = toListingCards(data.indexModels);
  const html = renderToStaticMarkup(createElement(CatalogListing, {
    ...data, query, indexModels, pageItems: toListingCards(data.pageItems),
  }));
  assert.match(html, /No encontramos modelos/);
  const directory = html.split('id="fichas"')[1];
  assert.ok(directory);
  const links = Array.from(directory.matchAll(/href="(\/marcas\/[^/"]+\/[^/"]+)"/g), (m) => m[1]);
  assert.deepEqual(links.sort(), indexModels.map((m) => m.href).sort());
  for (const model of indexModels) {
    const label = model.label.replace(/&/g, '&amp;');
    assert.ok(directory.includes('aria-label="' + label + '"'), model.id);
  }
});

it('la búsqueda combina marca y modelo e ignora tildes, espacios y guiones', () => {
  const brands = [
    { name: 'Jetour', logo: '', href: '/marcas/jetour', models: [
      { label: 'Jetour T2 Híbrido', href: '/marcas/jetour/t2-hibrido' },
      { label: 'Jetour X50', href: '/marcas/jetour/x50' },
    ] },
  ];
  assert.equal(matchingBrands(brands, 'jetour').at(0)?.models.length, 2);
  assert.equal(matchingBrands(brands, 'T-2 HIBRIDO').at(0)?.models.length, 1);
  assert.equal(matchingBrands(brands, 'BYD').length, 0);
  assert.deepEqual(matchingBrands(brands, ''), brands);
});

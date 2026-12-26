import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import BrandDirectory, { filterDirectory } from '../src/components/BrandDirectory';
import { brandDirectory } from '../src/data/editorial/marcas';
import { publishedModels, modelPath } from '../src/lib/models';

const brands = brandDirectory();

it('incluye en el HTML inicial exactamente las fichas públicas del catálogo', () => {
  const html = renderToStaticMarkup(createElement(BrandDirectory, { brands }));
  const links = Array.from(html.matchAll(/href="(\/marcas\/[^/"]+\/[^"]+)"/g), m => m[1]);
  assert.deepEqual(links.sort(), publishedModels().map(modelPath).sort());
  assert.equal(brands.find(b => b.name === 'Foton')?.models.length, 12);
});

it('encuentra grupos, representantes y modelos incluso fuera de los primeros tres', () => {
  assert.deepEqual(filterDirectory(brands, 'gwm').map(b => b.name), ['Great Wall', 'Haval', 'ORA', 'Tank']);
  assert.equal(filterDirectory(brands, 'corven')[0].name, 'Foton');
  assert.deepEqual(filterDirectory(brands, 'baic x-35')[0].models.map(m => m.name), ['X35']);
  assert.equal(filterDirectory(brands, 'sin coincidencias').length, 0);
  assert.equal(filterDirectory(brands, ''), brands);
});

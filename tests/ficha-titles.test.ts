import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { generateMetadata } from '../src/app/marcas/[brand]/[model]/page';
import ModelDetail from '../src/components/ModelDetail';
import { getSheet } from '../src/data/technical';
import { modelEditorial } from '../src/data/editorial/models';
import { displayName } from '../src/lib/display-name';
import { brandSlug, getAllModels, modelSlug, type CarModel } from '../src/lib/models';
import { modelPageSeo } from '../src/lib/page-seo';
import { publicPrices, publicProfile } from '../src/lib/technical/editorial';

const NO_PRICE = ': ficha técnica, versiones y medidas';

function money(amount: string): number | undefined {
  const match = amount.match(/(?:USD|ARS)\s+([\d.]+)/);
  if (!match) return undefined;
  const value = Number(match[1].replace(/\./g, ''));
  return Number.isFinite(value) ? value : undefined;
}

function editorialAmounts(model: CarModel): number[] {
  const sections = modelEditorial[model.id]?.sections ?? [];
  const amounts: number[] = [];
  for (const section of sections) {
    if (!/^Precio\b/i.test(section.heading)) continue;
    for (const block of section.blocks) {
      if (block.type !== 'table') continue;
      const priceIndex = block.headers.findIndex(
        (header) => /precio/i.test(header) && !/bonif|tipo/i.test(header)
      );
      if (priceIndex < 0) continue;
      for (const row of block.rows) {
        const value = Number(String(row[priceIndex] ?? '').replace(/\./g, ''));
        if (Number.isFinite(value) && value >= 1000) amounts.push(value);
      }
    }
  }
  return amounts;
}

function shownPrice(model: CarModel): { min: number; several: boolean } | undefined {
  const published = publicPrices(getSheet(model.id))
    .map((price) => money(price.amount))
    .filter((value): value is number => value != null);
  const editorial = editorialAmounts(model);
  const amounts = published.length ? published : editorial;
  if (!amounts.length) return undefined;
  return { min: Math.min(...amounts), several: amounts.length > 1 };
}

function expectedTitle(model: CarModel): string {
  const head = displayName(model.brand, model.nombre);
  const shown = shownPrice(model);
  if (!shown) return `${head}${NO_PRICE}`;
  const figure = new Intl.NumberFormat('es-AR').format(shown.min);
  const custom = modelEditorial[model.id]?.title?.trim();
  if (custom && custom.includes(figure)) return custom;
  if (shown.several) return `${head}: desde US$ ${figure} y ficha técnica`;
  return `${head}: precio US$ ${figure} y ficha técnica`;
}

describe('titles de ficha y precio visible', () => {
  it('no dice precio en el title si la ficha no muestra el precio del modelo', async () => {
    for (const model of getAllModels()) {
      const profile = publicProfile(model, getSheet(model.id));
      const seo = modelPageSeo(model, profile);
      const meta = await generateMetadata({
        params: Promise.resolve({
          brand: brandSlug(model.brand),
          model: modelSlug(model.nombre),
        }),
      });
      const og = meta.openGraph && 'title' in meta.openGraph ? String(meta.openGraph.title) : '';
      if (shownPrice(model)) continue;
      assert.doesNotMatch(seo.title, /\bprecio\b/i, model.id);
      assert.doesNotMatch(og, /\bprecio\b/i, model.id);
      assert.doesNotMatch(seo.description, /\bprecios?\b/i, model.id);
      assert.equal(seo.title, `${displayName(model.brand, model.nombre)}${NO_PRICE}`, model.id);
      assert.equal(og, `${seo.title} | autoschinos.ar`, model.id);
    }
  });

  it('la ficha que muestra precio usa el title con la cifra mínima', async () => {
    for (const model of getAllModels()) {
      const shown = shownPrice(model);
      if (!shown) continue;
      const profile = publicProfile(model, getSheet(model.id));
      const seo = modelPageSeo(model, profile);
      const meta = await generateMetadata({
        params: Promise.resolve({
          brand: brandSlug(model.brand),
          model: modelSlug(model.nombre),
        }),
      });
      const og = meta.openGraph && 'title' in meta.openGraph ? String(meta.openGraph.title) : '';
      assert.equal(seo.title, expectedTitle(model), model.id);
      assert.equal(og, `${seo.title} | autoschinos.ar`, model.id);
      if (!/\bdesde\b/.test(seo.title)) assert.match(seo.title, /\bprecio\b/);
    }
  });

  it('el Jolion naftero no muestra precios de los híbridos ni dice precio en el title', () => {
    const model = getAllModels().find((item) => item.id === 'haval-jolion-2025');
    assert.ok(model);
    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    const seo = modelPageSeo(model, publicProfile(model, getSheet(model.id)));
    assert.equal(publicPrices(getSheet(model.id)).length, 0);
    assert.equal(seo.title, 'Haval Jolion: ficha técnica, versiones y medidas');
    assert.doesNotMatch(seo.title, /\bprecio\b/i);
    assert.doesNotMatch(html, /28\.990|32\.990|30\.990/);
    assert.doesNotMatch(html, /USD\s[\d.]+|US\$\s*[\d.]+/);
    assert.match(html, /Jolion HEV/);
    assert.match(html, /href="\/marcas\/haval\/jolion-pro-hev"/);
  });
});

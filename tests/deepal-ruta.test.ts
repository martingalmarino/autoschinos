import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import sitemap from '../src/app/sitemap';
import BrandPage, { generateStaticParams as brandParams } from '../src/app/marcas/[brand]/page';
import ModelPage, { generateStaticParams as modelParams } from '../src/app/marcas/[brand]/[model]/page';
import { getSheet } from '../src/data/technical';
import { displayName } from '../src/lib/display-name';
import { getBrandBySlug, getModelBySlugs, getPublishedBrandNames, modelPath } from '../src/lib/models';
import { modelPageSeo } from '../src/lib/page-seo';
import { publicProfile } from '../src/lib/technical/editorial';

function isNotFound(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'digest' in error &&
    String((error as { digest?: string }).digest).includes('404')
  );
}

describe('Deepal S05 bajo Changan', () => {
  it('no publica /marcas/deepal y sirve la ficha en /marcas/changan/deepal-s05', async () => {
    assert.equal(getBrandBySlug('deepal'), null);
    assert.equal(getPublishedBrandNames().includes('Deepal'), false);
    assert.equal(
      brandParams().some((item) => item.brand === 'deepal'),
      false
    );
    assert.equal(getModelBySlugs('deepal', 's05'), null);
    assert.equal(getModelBySlugs('deepal', 'deepal-s05'), null);

    const model = getModelBySlugs('changan', 'deepal-s05');
    assert.ok(model);
    assert.equal(model.id, 'deepal-s05-2026');
    assert.equal(model.brand, 'Changan');
    assert.equal(model.combustible, 'Híbrido enchufable (PHEV)');
    assert.equal(displayName(model.brand, model.nombre), 'Deepal S05');
    assert.equal(modelPath(model), '/marcas/changan/deepal-s05');
    assert.equal(
      modelParams().some((item) => item.brand === 'changan' && item.model === 'deepal-s05'),
      true
    );

    const seo = modelPageSeo(model, publicProfile(model, getSheet(model.id)));
    assert.equal(seo.title, 'Deepal S05: precio US$ 33.990 y ficha técnica');

    const urls = sitemap().map((item) => item.url);
    assert.equal(urls.some((url) => url.endsWith('/marcas/deepal')), false);
    assert.equal(urls.some((url) => url.includes('/marcas/deepal/')), false);
    assert.equal(urls.some((url) => url.endsWith('/marcas/changan/deepal-s05')), true);

    await assert.rejects(
      () => BrandPage({ params: Promise.resolve({ brand: 'deepal' }) }),
      (error: unknown) => isNotFound(error)
    );
    await assert.rejects(
      () => ModelPage({ params: Promise.resolve({ brand: 'deepal', model: 's05' }) }),
      (error: unknown) => isNotFound(error)
    );
  });

  it('responde 404 en /marcas/deepal y 200 en /marcas/changan/deepal-s05', async () => {
    const base = process.env.DEEPAL_BASE_URL ?? 'http://127.0.0.1:3000';
    const missing = await fetch(`${base}/marcas/deepal`, { redirect: 'manual' });
    const gone = await fetch(`${base}/marcas/deepal/s05`, { redirect: 'manual' });
    const ficha = await fetch(`${base}/marcas/changan/deepal-s05`, { redirect: 'manual' });
    assert.equal(missing.status, 404);
    assert.equal(gone.status, 404);
    assert.equal(ficha.status, 200);
    const html = await ficha.text();
    assert.match(html, /<title>Deepal S05: precio US\$ 33\.990 y ficha técnica \| autoschinos\.ar<\/title>/);
    assert.match(html, />Deepal S05</);
    assert.doesNotMatch(html, /Changan Deepal S05/);
  });
});

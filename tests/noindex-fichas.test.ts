import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { generateMetadata, generateStaticParams } from '../src/app/marcas/[brand]/[model]/page';
import sitemap from '../src/app/sitemap';
import ModelCard from '../src/components/ModelCard';
import { indexNowPayload } from '../src/lib/indexnow';
import { toListingCard } from '../src/lib/listing-card';
import { llmsTxt } from '../src/lib/llms';
import { guideHttpResult } from '../src/lib/guide-redirects';
import {
  brandSlug,
  getAllModels,
  modelPath,
  modelSlug,
  type CarModel,
} from '../src/lib/models';
import { legacyRedirects } from '../src/lib/technical/redirects';
import { absoluteUrl } from '../src/lib/site';

const NOINDEX_IDS = [
  'foton-v9-2025',
  'mg-4-2025',
  'greatwall-wingle-7-2025',
  'dongfeng-captain-d-2025',
] as const;

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

describe('fichas fuera del índice', () => {
  it('deja noindex,follow en cuatro fichas, las saca de los feeds y mantiene indexables al resto', async () => {
    const models = getAllModels();
    const urls = sitemap().map((item) => item.url);
    const llms = llmsTxt();
    const indexNow = indexNowPayload(urls).urlList;
    const params = generateStaticParams();
    const flagged = models.filter((model) => model.noindex === true).map((model) => model.id);

    assert.deepEqual([...flagged].sort(), [...NOINDEX_IDS].sort());

    for (const model of models) {
      const path = modelPath(model);
      const url = absoluteUrl(path);
      const meta = await generateMetadata({
        params: Promise.resolve({
          brand: brandSlug(model.brand),
          model: modelSlug(model.nombre),
        }),
      });
      const inSitemap = urls.includes(url);
      const hidden = NOINDEX_IDS.includes(model.id as (typeof NOINDEX_IDS)[number]);

      assert.equal(meta.alternates?.canonical, url, path);
      assert.equal(
        params.some(
          (item) => item.brand === brandSlug(model.brand) && item.model === modelSlug(model.nombre)
        ),
        true,
        path
      );

      if (hidden) {
        assert.equal(guideHttpResult(path), null, path);
        assert.equal(
          legacyRedirects.some((rule) => rule.source.replace(/\\/g, '') === path),
          false,
          path
        );
        assert.equal(model.noindex, true, model.id);
        assert.equal(meta.robots, 'noindex,follow', model.id);
        assert.equal(JSON.stringify(meta).includes('nofollow'), false, model.id);
        assert.equal(inSitemap, false, path);
        assert.equal(indexNow.includes(url), false, path);
        assert.equal(llms.includes(url), false, path);
        const card = renderToStaticMarkup(createElement(ModelCard, { model: toListingCard(model) }));
        assert.match(card, new RegExp(`href="${path}"`));
        assert.doesNotMatch(card, /nofollow|noindex/);
      } else {
        assert.notEqual(model.noindex, true, model.id);
        assert.equal(meta.robots, undefined, model.id);
        assert.equal(JSON.stringify(meta).includes('noindex'), false, model.id);
        assert.equal(inSitemap, true, path);
        assert.equal(indexNow.includes(url), true, path);
      }
    }
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { metadata as homeMetadata } from '../src/app/page';
import { metadata as baratosMeta } from '../src/app/autos-chinos-mas-baratos-argentina/page';
import { metadata as electricosMeta } from '../src/app/autos-chinos-electricos-argentina/page';
import { metadata as hibridosMeta } from '../src/app/autos-chinos-hibridos-argentina/page';
import { metadata as chicosMeta } from '../src/app/autos-chinos-chicos-argentina/page';
import { metadata as suvMeta } from '../src/app/suv-chinos-argentina/page';
import { metadata as pickupsMeta } from '../src/app/pick-ups-chinas-argentina/page';
import { HOME_TITLE } from '../src/data/editorial/home';
import { pageTitle } from '../src/lib/site';

const HOME_TITLE_2027 = 'Autos chinos en Argentina 2027: marcas y precios | autoschinos.ar';

const LANDING_TITLES_2027 = [
  {
    path: '/autos-chinos-mas-baratos-argentina',
    metadata: baratosMeta,
    title: 'Autos chinos más baratos en Argentina 2027: ranking de precios | autoschinos.ar',
  },
  {
    path: '/autos-chinos-electricos-argentina',
    metadata: electricosMeta,
    title: 'Autos chinos eléctricos en Argentina 2027: modelos y precios | autoschinos.ar',
  },
  {
    path: '/autos-chinos-hibridos-argentina',
    metadata: hibridosMeta,
    title: 'Autos chinos híbridos en Argentina 2027: modelos y precios | autoschinos.ar',
  },
  {
    path: '/autos-chinos-chicos-argentina',
    metadata: chicosMeta,
    title: 'Autos chinos chicos en Argentina 2027: modelos y precios | autoschinos.ar',
  },
  {
    path: '/suv-chinos-argentina',
    metadata: suvMeta,
    title: 'SUV chinos en Argentina 2027: modelos y precios | autoschinos.ar',
  },
  {
    path: '/pick-ups-chinas-argentina',
    metadata: pickupsMeta,
    title: 'Pick-ups chinas en Argentina 2027: modelos y 4x4 | autoschinos.ar',
  },
] as const;

function ogTitle(metadata: { openGraph?: { title?: unknown } | null }): string {
  const title = metadata.openGraph && 'title' in metadata.openGraph ? metadata.openGraph.title : '';
  return typeof title === 'string' ? title : '';
}

function twitterTitle(metadata: { twitter?: { title?: unknown } | null }): string {
  const title = metadata.twitter && 'title' in metadata.twitter ? metadata.twitter.title : '';
  return typeof title === 'string' ? title : '';
}

describe('titles SEO 2027', () => {
  it('la home usa exactamente el title 2027 en title, OG y Twitter', () => {
    assert.equal(HOME_TITLE, 'Autos chinos en Argentina 2027: marcas y precios');
    assert.equal(pageTitle(HOME_TITLE), HOME_TITLE_2027);
    assert.deepEqual(homeMetadata.title, { absolute: HOME_TITLE_2027 });
    assert.equal(ogTitle(homeMetadata), HOME_TITLE_2027);
    assert.equal(twitterTitle(homeMetadata), HOME_TITLE_2027);
  });

  it('las 6 landings usan el title 2027 en title, OG y Twitter', () => {
    for (const spec of LANDING_TITLES_2027) {
      assert.deepEqual(spec.metadata.title, { absolute: spec.title }, spec.path);
      assert.equal(ogTitle(spec.metadata), spec.title, spec.path);
      assert.equal(twitterTitle(spec.metadata), spec.title, spec.path);
      assert.match(spec.title, /2027/);
      assert.doesNotMatch(spec.title, /2026/);
    }
  });
});

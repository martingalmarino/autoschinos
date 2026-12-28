import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { NextRequest } from 'next/server';
import sitemap from '../src/app/sitemap';
import robots from '../src/app/robots';
import { generateMetadata } from '../src/app/catalogo/page';
import { middleware } from '../src/middleware';
import { filterModels } from '../src/lib/catalog';
import { catalogFilterOptions } from '../src/lib/catalog-options';
import {
  catalogMetadata,
  catalogSuvRedirectPath,
  resolveCatalogRequest,
} from '../src/lib/catalog-seo';
import { pickupRows, suvRows } from '../src/lib/landings';
import { publishedModels } from '../src/lib/models';
import { NOINDEX_FOLLOW } from '../src/lib/page-seo';
import { absoluteUrl } from '../src/lib/site';

function ids(models: { id: string }[]): Set<string> {
  return new Set(models.map((model) => model.id));
}

function setDiff(left: Set<string>, right: Set<string>) {
  return {
    onlyLeft: [...left].filter((id) => !right.has(id)).sort(),
    onlyRight: [...right].filter((id) => !left.has(id)).sort(),
  };
}

async function meta(params: Record<string, string | undefined>) {
  return generateMetadata({ searchParams: Promise.resolve(params) });
}

function request(url: string) {
  return middleware(new NextRequest(url));
}

describe('D1 catálogo: sets, redirects, noindex, canonical y 404', () => {
  it('compara ?segmento=SUV y pick-ups con las landings y no redirige pick-ups', () => {
    const models = publishedModels();
    const suvFilter = ids(filterModels(models, { segmento: 'SUV' }));
    const suvLanding = ids(suvRows().map((row) => row.model));
    const suv = setDiff(suvFilter, suvLanding);
    assert.equal(suvFilter.size, 81);
    assert.equal(suvLanding.size, 75);
    assert.equal(suv.onlyRight.length, 0);
    assert.deepEqual(suv.onlyLeft, [
      'faw-t33-2025',
      'geely-emgrand-gs-2025',
      'geely-emgrand-x7-sport-2025',
      'haval-jolion-2025',
      'lifan-myway-2025',
      'lifan-x70-2025',
    ]);

    const pickupLanding = ids(pickupRows().map((row) => row.model));
    assert.equal(pickupLanding.size, 19);
    const values = new Set([
      ...catalogFilterOptions(models).segmentos,
      'Pick-up',
      'Pick-Up',
      'Pickup',
      'pick-up',
    ]);
    for (const segmento of values) {
      const filtered = ids(filterModels(models, { segmento }));
      const diff = setDiff(filtered, pickupLanding);
      assert.equal(
        diff.onlyLeft.length === 0 && diff.onlyRight.length === 0,
        false,
        `${segmento} no debería coincidir con la landing de pick-ups`
      );
    }

    const closest = setDiff(ids(filterModels(models, { segmento: 'Pick-up' })), pickupLanding);
    assert.deepEqual(closest.onlyLeft, ['foton-aumark-tm1-cd-2025', 'foton-aumark-tm1-cs-2025']);
    assert.deepEqual(closest.onlyRight, ['jac-t8-2024']);

    assert.equal(catalogSuvRedirectPath({ segmento: 'Pick-up' }), null);
    assert.equal(catalogSuvRedirectPath({ segmento: 'Pick-up mediana' }), null);
    const pickup = request('https://www.autoschinos.ar/catalogo?segmento=Pick-up');
    assert.equal(pickup.status, 200);
    assert.equal(pickup.headers.get('location'), null);
  });

  it('redirige 301 /catalogo?segmento=SUV, con o sin page, a la landing sin query', () => {
    assert.equal(catalogSuvRedirectPath({ segmento: 'SUV' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'suv' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'Suv' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'SUV', page: '2' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'suv', page: '2' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'Suv', page: '2' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'SUV', page: '999' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'SUV', marca: 'BYD' }), null);
    assert.equal(catalogSuvRedirectPath({ segmento: 'suv', marca: 'BYD' }), null);
    assert.equal(catalogSuvRedirectPath({ segmento: 'SUV compacto' }), null);
    assert.equal(catalogSuvRedirectPath({ segmento: 'SUV', x: '1' }), '/suv-chinos-argentina');
    assert.equal(catalogSuvRedirectPath({ segmento: 'suv', x: '1' }), '/suv-chinos-argentina');

    for (const url of [
      'https://www.autoschinos.ar/catalogo?segmento=SUV',
      'https://www.autoschinos.ar/catalogo?segmento=suv',
      'https://www.autoschinos.ar/catalogo?segmento=Suv',
      'https://www.autoschinos.ar/catalogo?segmento=SUV&page=2',
      'https://www.autoschinos.ar/catalogo?segmento=suv&page=2',
      'https://www.autoschinos.ar/catalogo?segmento=Suv&page=2',
      'https://www.autoschinos.ar/catalogo?page=3&segmento=SUV',
    ]) {
      const response = request(url);
      assert.equal(response.status, 301, url);
      assert.equal(response.headers.get('location'), 'https://www.autoschinos.ar/suv-chinos-argentina');
    }

    const combined = request('https://www.autoschinos.ar/catalogo?segmento=SUV&marca=BYD');
    assert.equal(combined.headers.get('location'), null);
  });

  it('marca noindex,follow y no declara canonical en filtros y combinaciones', async () => {
    const cases: Record<string, string>[] = [
      { segmento: 'Sedán' },
      { marca: 'BYD' },
      { search: 'tiggo' },
      { segmento: 'SUV', marca: 'BYD' },
      { segmento: 'suv', marca: 'BYD' },
      { combustible: 'Nafta', page: '2' },
    ];
    for (const params of cases) {
      const data = await meta(params);
      assert.equal(data.robots, NOINDEX_FOLLOW, JSON.stringify(params));
      assert.equal(data.alternates?.canonical, undefined, JSON.stringify(params));
    }
    assert.equal(resolveCatalogRequest({ segmento: 'Sedán' }).status, 200);
    assert.equal(resolveCatalogRequest({ marca: 'BYD' }).status, 200);
  });

  it('deja /catalogo indexable y da canonical propio a la paginación sola', async () => {
    const clean = await meta({});
    assert.equal(clean.alternates?.canonical, absoluteUrl('/catalogo'));
    assert.equal(clean.robots, undefined);

    const pageOne = await meta({ page: '1' });
    assert.equal(pageOne.alternates?.canonical, absoluteUrl('/catalogo'));
    assert.equal(pageOne.robots, undefined);

    const pageTwo = await meta({ page: '2' });
    assert.equal(pageTwo.alternates?.canonical, absoluteUrl('/catalogo?page=2'));
    assert.equal(pageTwo.robots, undefined);

    const urls = sitemap().map((item) => item.url);
    assert.equal(urls.includes(absoluteUrl('/catalogo')), true);
    assert.equal(urls.some((url) => url.includes('/catalogo?')), false);
  });

  it('devuelve 404 ante filtros inexistentes y páginas fuera de rango', () => {
    const cases: Record<string, string>[] = [
      { segmento: 'foo' },
      { marca: 'noexiste' },
      { page: '999' },
      { page: '0' },
      { page: 'abc' },
      { combustible: 'vapor' },
      { sort: 'foo' },
    ];
    for (const params of cases) {
      assert.equal(resolveCatalogRequest(params).status, 404, JSON.stringify(params));
    }
    assert.equal(resolveCatalogRequest({ page: '2' }).status, 200);
    assert.equal(resolveCatalogRequest({ marca: 'BYD', page: '1' }).status, 200);
  });

  it('el filtro interactivo sigue armando las mismas URLs y el robots.txt no cambia', () => {
    const filters = fs.readFileSync(path.join(process.cwd(), 'src/components/CatalogFilters.tsx'), 'utf8');
    assert.match(filters, /catalogHref\(\{ \.\.\.query, \.\.\.updates, page: 1 \}\)/);
    assert.match(filters, /router\.push\(href \|\| pathname\)/);
    assert.match(filters, /label="Segmentos"/);
    assert.match(filters, /label="Marca"/);
    assert.doesNotMatch(filters, /suv-chinos-argentina/);

    const robotsSource = fs.readFileSync(path.join(process.cwd(), 'src/app/robots.ts'), 'utf8');
    assert.match(robotsSource, /allow: '\/'/);
    assert.doesNotMatch(robotsSource, /catalogo|segmento|noindex/);
    const published = robots();
    assert.equal(published.rules && !Array.isArray(published.rules) ? published.rules.allow : null, '/');

    const metaClean = catalogMetadata({});
    assert.equal(metaClean.alternates?.canonical, absoluteUrl('/catalogo'));
  });
});

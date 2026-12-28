import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { NextRequest } from 'next/server';
import { generateMetadata } from '../src/app/catalogo/page';
import { middleware } from '../src/middleware';
import { filterModels } from '../src/lib/catalog';
import {
  catalogSuvRedirectLocation,
  catalogSuvRedirectPath,
  resolveCatalogRequest,
} from '../src/lib/catalog-seo';
import { publishedModels } from '../src/lib/models';
import { NOINDEX_FOLLOW } from '../src/lib/page-seo';
import { absoluteUrl } from '../src/lib/site';

async function meta(params: Record<string, string | undefined>) {
  return generateMetadata({ searchParams: Promise.resolve(params) });
}

function request(url: string) {
  return middleware(new NextRequest(url));
}

function ids(models: { id: string }[]): string[] {
  return models.map((model) => model.id).sort();
}

describe('catálogo: parámetros desconocidos no cambian el SEO', () => {
  it('deja /catalogo indexable con canonical propio aunque haya utm, gclid o claves inventadas', async () => {
    const cases: Record<string, string>[] = [
      { utm_source: 'x' },
      { gclid: 'abc' },
      { fbclid: 'abc' },
      { msclkid: 'abc' },
      { x: '1' },
      { utm_source: 'x', gclid: 'abc', x: '1' },
    ];
    for (const params of cases) {
      const data = await meta(params);
      assert.equal(resolveCatalogRequest(params).status, 200, JSON.stringify(params));
      assert.equal(data.robots, undefined, JSON.stringify(params));
      assert.equal(data.alternates?.canonical, absoluteUrl('/catalogo'), JSON.stringify(params));
    }

    const response = request('https://www.autoschinos.ar/catalogo?utm_source=x');
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('location'), null);
  });

  it('deja page=2 indexable con canonical /catalogo?page=2 aunque haya parámetros desconocidos', async () => {
    const cases: Record<string, string>[] = [
      { page: '2', utm_source: 'x' },
      { page: '2', gclid: 'abc' },
      { page: '2', x: '1' },
    ];
    for (const params of cases) {
      const data = await meta(params);
      assert.equal(resolveCatalogRequest(params).status, 200, JSON.stringify(params));
      assert.equal(data.robots, undefined, JSON.stringify(params));
      assert.equal(
        data.alternates?.canonical,
        absoluteUrl('/catalogo?page=2'),
        JSON.stringify(params)
      );
    }
  });

  it('redirige SUV, suv y Suv conservando utm_source y gclid y descartando x', () => {
    const cases = [
      {
        url: 'https://www.autoschinos.ar/catalogo?segmento=SUV&utm_source=news&gclid=abc&x=1',
        location: 'https://www.autoschinos.ar/suv-chinos-argentina?utm_source=news&gclid=abc',
      },
      {
        url: 'https://www.autoschinos.ar/catalogo?segmento=suv&utm_source=news&gclid=abc&x=1',
        location: 'https://www.autoschinos.ar/suv-chinos-argentina?utm_source=news&gclid=abc',
      },
      {
        url: 'https://www.autoschinos.ar/catalogo?segmento=Suv&utm_source=news&gclid=abc&x=1',
        location: 'https://www.autoschinos.ar/suv-chinos-argentina?utm_source=news&gclid=abc',
      },
      {
        url: 'https://www.autoschinos.ar/catalogo?gclid=abc&segmento=SUV&x=1&utm_source=news&page=2',
        location: 'https://www.autoschinos.ar/suv-chinos-argentina?gclid=abc&utm_source=news',
      },
    ];
    for (const item of cases) {
      const response = request(item.url);
      assert.equal(response.status, 301, item.url);
      assert.equal(response.headers.get('location'), item.location, item.url);
    }

    assert.equal(
      catalogSuvRedirectLocation({
        segmento: 'SUV',
        utm_source: 'news',
        gclid: 'abc',
        x: '1',
      }),
      '/suv-chinos-argentina?utm_source=news&gclid=abc'
    );
    assert.equal(catalogSuvRedirectPath({ segmento: 'SUV', utm_source: 'news' }), '/suv-chinos-argentina');
  });

  it('redirige 301 /catalogo?segmento=suv&x=1 a la landing', () => {
    assert.equal(catalogSuvRedirectPath({ segmento: 'suv', x: '1' }), '/suv-chinos-argentina');
    const response = request('https://www.autoschinos.ar/catalogo?segmento=suv&x=1');
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), 'https://www.autoschinos.ar/suv-chinos-argentina');
  });

  it('acepta segmento=suv&marca=BYD con 200, noindex,follow y sin canonical', async () => {
    const params = { segmento: 'suv', marca: 'BYD' };
    const requestResult = resolveCatalogRequest(params);
    assert.equal(requestResult.status, 200);
    const data = await meta(params);
    assert.equal(data.robots, NOINDEX_FOLLOW);
    assert.equal(data.alternates?.canonical, undefined);

    const combined = request('https://www.autoschinos.ar/catalogo?segmento=suv&marca=BYD');
    assert.equal(combined.headers.get('location'), null);

    const models = publishedModels();
    assert.deepEqual(
      ids(filterModels(models, { segmento: 'suv', marca: 'BYD' })),
      ids(filterModels(models, { segmento: 'SUV', marca: 'BYD' }))
    );
    assert.ok(filterModels(models, { segmento: 'suv', marca: 'BYD' }).length > 0);
  });

  it('sigue devolviendo 404 ante valores inválidos en claves conocidas', () => {
    const cases: Record<string, string>[] = [
      { segmento: 'foo' },
      { segmento: 'foo', utm_source: 'x' },
      { page: '999' },
      { page: 'abc' },
      { marca: 'noexiste' },
      { sort: 'raro' },
      { sort: 'raro', x: '1' },
    ];
    for (const params of cases) {
      assert.equal(resolveCatalogRequest(params).status, 404, JSON.stringify(params));
    }
  });
});

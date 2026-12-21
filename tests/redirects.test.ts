import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getPostBySlug } from '../src/lib/blog';
import { GUIDE_REDIRECTS, guideHttpResult } from '../src/lib/guide-redirects';
import { LANDING_PATHS } from '../src/lib/landings';
import { getBrandBySlug, getModelBySlugs, getPublishedBrandNames, brandSlug } from '../src/lib/models';
import { STATIC_PAGE_SOURCES } from '../src/lib/page-sources';
import { legacyRedirects } from '../src/lib/technical/redirects';

const LIVE_PATHS = new Set<string>([
  '/',
  '/blog',
  '/catalogo',
  '/marcas',
  ...Object.keys(STATIC_PAGE_SOURCES),
  ...LANDING_PATHS,
]);

function destinationPath(destination: string): string {
  return destination.split('?')[0] || destination;
}

function isLiveDestination(destination: string): boolean {
  const path = destinationPath(destination);
  if (LIVE_PATHS.has(path)) return true;
  if (path.startsWith('/blog/')) {
    return Boolean(getPostBySlug(path.slice('/blog/'.length)));
  }
  const brand = path.match(/^\/marcas\/([^/]+)$/);
  if (brand) return getBrandBySlug(brand[1]) != null;
  const model = path.match(/^\/marcas\/([^/]+)\/([^/]+)$/);
  if (model) return getModelBySlugs(model[1], model[2]) != null;
  return getPublishedBrandNames().some((name) => path === `/marcas/${brandSlug(name)}`);
}

function redirectSources(): Set<string> {
  const sources = new Set<string>(['/guias']);
  for (const slug of Object.keys(GUIDE_REDIRECTS)) {
    sources.add(`/guias/${slug}`);
  }
  for (const rule of legacyRedirects) {
    sources.add(rule.source.replace(/\\/g, ''));
  }
  return sources;
}

describe('redirecciones', () => {
  it('manda cada guía retirada a un destino 200 en un solo salto', () => {
    const sources = redirectSources();
    const expected: Record<string, string | null> = {
      'mejores-suv-chinos-argentina': '/suv-chinos-argentina',
      'mejores-suv-suv-chinos-argentina': '/suv-chinos-argentina',
      'autos-chinos-electricos-hibridos': '/calculadora-ahorro',
      'marcas-chinas-en-argentina': '/marcas',
      'precios-y-mantenimiento-autos-chinos':
        '/blog/precios-autos-chinos-argentina-noviembre-2026',
      'autos-chinos-mas-baratos-argentina': '/autos-chinos-mas-baratos-argentina',
      'autos-chinos-electricos-argentina': '/autos-chinos-electricos-argentina',
      'suv-chinos-argentina': '/suv-chinos-argentina',
      'pick-ups-chinas-argentina': '/pick-ups-chinas-argentina',
      'autos-chinos-hibridos-argentina': '/autos-chinos-hibridos-argentina',
      'autos-chinos-chicos-argentina': '/autos-chinos-chicos-argentina',
      'como-elegir-auto-chino': null,
    };
    assert.deepEqual(GUIDE_REDIRECTS, expected);

    for (const [slug, destination] of Object.entries(GUIDE_REDIRECTS)) {
      const result = guideHttpResult(`/guias/${slug}`);
      const slash = guideHttpResult(`/guias/${slug}/`);
      if (destination) {
        assert.deepEqual(result, { status: 301, destination }, slug);
        assert.deepEqual(slash, { status: 301, destination }, `${slug}/`);
        assert.equal(destination.startsWith('/guias'), false, destination);
        assert.equal(sources.has(destinationPath(destination)), false, destination);
        assert.equal(isLiveDestination(destination), true, destination);
      } else {
        assert.deepEqual(result, { status: 410 }, slug);
        assert.deepEqual(slash, { status: 410 }, `${slug}/`);
      }
    }
  });

  it('deja /guias y las rutas legacy en un salto a una URL viva', () => {
    const sources = redirectSources();
    const guias = legacyRedirects.find((item) => item.source === '/guias');
    assert.deepEqual(guias, { source: '/guias', destination: '/blog', permanent: true });

    for (const rule of legacyRedirects) {
      assert.equal(rule.permanent, true, rule.source);
      assert.equal(rule.destination.startsWith('/guias'), false, rule.destination);
      assert.equal(sources.has(destinationPath(rule.destination)), false, rule.destination);
      assert.equal(isLiveDestination(rule.destination), true, rule.destination);
    }
  });

  it('deja /guias/autos-chinos-electricos-hibridos en la calculadora y como-elegir en 410', () => {
    assert.deepEqual(guideHttpResult('/guias/autos-chinos-electricos-hibridos'), {
      status: 301,
      destination: '/calculadora-ahorro',
    });
    assert.deepEqual(guideHttpResult('/guias/como-elegir-auto-chino'), { status: 410 });
  });
});

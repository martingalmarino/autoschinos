import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import sitemap from '../src/app/sitemap';
import contentLastmod from '../src/data/content-lastmod.json';
import { lastmodNotAfter, staticPageStamp } from '../src/lib/content-dates';
import { landingActualizado } from '../src/lib/landings';
import { STATIC_PAGE_SOURCES } from '../src/lib/page-sources';
import { contentCommitIso } from '../scripts/content-commit';

const SITE = 'https://www.autoschinos.ar';

describe('lastmod futuro del sitemap', () => {
  it('falla si alguna entrada tiene lastmod posterior al momento de generar el mapa', () => {
    const generatedAt = Date.now();
    const items = sitemap();
    assert.ok(items.length > 1);
    const future = items.filter((item) => new Date(item.lastModified || 0).getTime() > generatedAt);
    assert.deepEqual(
      future.map((item) => `${item.url} ${new Date(item.lastModified || 0).toISOString()}`),
      []
    );
  });

  it('si el lastmod candidato es futuro, usa la fecha real del cambio y no el instante actual', () => {
    const now = new Date('2026-12-21T09:18:00-03:00');
    const futureNoon = new Date('2026-12-21T12:00:00-03:00');
    const realChange = new Date('2026-12-21T06:46:29-03:00');
    const guarded = lastmodNotAfter(futureNoon, realChange, now);
    assert.equal(guarded.toISOString(), realChange.toISOString());
    assert.notEqual(guarded.toISOString(), now.toISOString());
    assert.equal(lastmodNotAfter(realChange, realChange, now).toISOString(), realChange.toISOString());
  });

  it('las landings de SUV y pick-ups usan el commit de contenido, no el mediodía de actualizado', () => {
    const now = Date.now();
    const items = sitemap();
    const expected = {
      '/suv-chinos-argentina': '2026-12-21T06:46:29-03:00',
      '/pick-ups-chinas-argentina': '2026-12-21T06:33:10-03:00',
    } as const;

    for (const [path, iso] of Object.entries(expected)) {
      const files = STATIC_PAGE_SOURCES[path];
      assert.ok(files, path);
      assert.equal(contentCommitIso(files), iso, path);
      assert.equal(contentLastmod.routes[path as keyof typeof contentLastmod.routes], iso, path);
      assert.equal(staticPageStamp(path).at.toISOString(), new Date(iso).toISOString(), path);
      assert.equal(landingActualizado(path as '/suv-chinos-argentina' | '/pick-ups-chinas-argentina'), '2026-12-21');
      assert.notEqual(iso, `${landingActualizado(path as '/suv-chinos-argentina' | '/pick-ups-chinas-argentina')}T12:00:00-03:00`);

      const item = items.find((entry) => entry.url === `${SITE}${path}`);
      assert.ok(item, path);
      const at = new Date(item.lastModified || 0);
      assert.equal(at.toISOString(), new Date(iso).toISOString(), path);
      assert.ok(at.getTime() <= now, `${path} ${at.toISOString()}`);
      assert.notEqual(at.toISOString(), new Date('2026-12-21T12:00:00-03:00').toISOString(), path);
    }
  });
});

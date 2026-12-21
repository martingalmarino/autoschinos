import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import sitemap from '../src/app/sitemap';
import {
  changedSitemapUrls,
  chunkIndexNowUrls,
  parseSitemapXml,
  shouldNotifyIndexNowOnDeploy,
  sitemapEntriesFromBuild,
} from '../src/lib/indexnow-changed';
import { runProductionIndexNowDeploy } from '../src/lib/indexnow-deploy';

const ORIGIN = 'https://www.autoschinos.ar';

const previousXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.autoschinos.ar/</loc>
    <lastmod>2026-12-19T01:31:18.000Z</lastmod>
  </url>
  <url>
    <loc>https://www.autoschinos.ar/catalogo</loc>
    <lastmod>2026-12-18T22:38:39.000Z</lastmod>
  </url>
  <url>
    <loc>https://www.autoschinos.ar/blog/nota-vieja</loc>
    <lastmod>2026-12-10T15:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>https://example.com/fuera</loc>
    <lastmod>2026-12-10T15:00:00.000Z</lastmod>
  </url>
</urlset>`;

describe('URLs cambiadas para IndexNow', () => {
  it('lee loc y lastmod del sitemap XML y decodifica entidades', () => {
    const entries = parseSitemapXml(`
      <urlset>
        <url>
          <loc>https://www.autoschinos.ar/blog/suv-chinos-argentina?x=1&amp;y=2</loc>
          <lastmod>2026-12-21T12:00:00-03:00</lastmod>
        </url>
      </urlset>
    `);
    assert.deepEqual(entries, [
      {
        url: 'https://www.autoschinos.ar/blog/suv-chinos-argentina?x=1&y=2',
        lastModified: '2026-12-21T12:00:00-03:00',
      },
    ]);
  });

  it('marca altas, lastmod distinto y bajas, y deja quietas las que no cambiaron', () => {
    const previous = parseSitemapXml(previousXml);
    const current = sitemapEntriesFromBuild([
      { url: `${ORIGIN}/`, lastModified: new Date('2026-12-18T22:31:18-03:00') },
      { url: `${ORIGIN}/catalogo`, lastModified: '2026-12-20T10:00:00-03:00' },
      { url: `${ORIGIN}/marcas`, lastModified: '2026-12-21T01:52:50.000Z' },
      { url: 'https://example.com/fuera', lastModified: '2026-12-21T00:00:00.000Z' },
    ]);

    assert.deepEqual(changedSitemapUrls(previous, current, ORIGIN), [
      `${ORIGIN}/catalogo`,
      `${ORIGIN}/marcas`,
      `${ORIGIN}/blog/nota-vieja`,
    ]);
  });

  it('no trata como cambio el mismo instante escrito en -03:00 o en UTC', () => {
    const previous = [{ url: `${ORIGIN}/`, lastModified: '2026-12-19T01:31:18.000Z' }];
    const current = sitemapEntriesFromBuild([
      { url: `${ORIGIN}/`, lastModified: '2026-12-18T22:31:18-03:00' },
    ]);
    assert.deepEqual(changedSitemapUrls(previous, current, ORIGIN), []);
  });

  it('si el lastmod aparece o desaparece, la URL cuenta como cambiada', () => {
    const previous = [{ url: `${ORIGIN}/catalogo`, lastModified: null }];
    const current = [{ url: `${ORIGIN}/catalogo`, lastModified: '2026-12-20T10:00:00-03:00' }];
    assert.deepEqual(changedSitemapUrls(previous, current, ORIGIN), [`${ORIGIN}/catalogo`]);
  });

  it('el sitemap actual contra sí mismo no produce envíos', () => {
    const current = sitemapEntriesFromBuild(sitemap());
    assert.ok(current.length > 10);
    assert.deepEqual(changedSitemapUrls(current, current, ORIGIN), []);
  });

  it('parte el lote si alguna vez supera el tope de IndexNow', () => {
    assert.deepEqual(chunkIndexNowUrls(['a', 'b', 'c'], 2), [['a', 'b'], ['c']]);
    assert.deepEqual(chunkIndexNowUrls([]), []);
  });
});

describe('aviso de IndexNow en el deploy', () => {
  it('solo production dispara el aviso', () => {
    assert.equal(shouldNotifyIndexNowOnDeploy('production'), true);
    assert.equal(shouldNotifyIndexNowOnDeploy('preview'), false);
    assert.equal(shouldNotifyIndexNowOnDeploy('development'), false);
    assert.equal(shouldNotifyIndexNowOnDeploy(undefined), false);
  });

  it('en preview no lee el sitemap ni llama a IndexNow', async () => {
    let fetched = 0;
    let submitted = 0;
    const result = await runProductionIndexNowDeploy({
      env: 'preview',
      fetchImpl: async () => {
        fetched += 1;
        return new Response('no', { status: 500 });
      },
      submit: async () => {
        submitted += 1;
        return { status: 200, body: '', count: 1 };
      },
    });
    assert.equal(result.skipped, true);
    assert.equal(fetched, 0);
    assert.equal(submitted, 0);
  });

  it('en production envía solo las URLs cambiadas', async () => {
    const submitted: string[][] = [];
    const result = await runProductionIndexNowDeploy({
      env: 'production',
      origin: ORIGIN,
      previousSitemapUrl: `${ORIGIN}/sitemap.xml`,
      currentEntries: [
        { url: `${ORIGIN}/`, lastModified: '2026-12-18T22:31:18-03:00' },
        { url: `${ORIGIN}/catalogo`, lastModified: '2026-12-20T10:00:00-03:00' },
        { url: `${ORIGIN}/marcas`, lastModified: '2026-12-21T01:52:50.000Z' },
      ],
      fetchImpl: async () => new Response(previousXml, { status: 200 }),
      submit: async (urls) => {
        submitted.push(urls);
        return { status: 200, body: '', count: urls.length };
      },
    });
    assert.equal(result.skipped, false);
    assert.equal(result.status, 200);
    assert.deepEqual(submitted, [
      [`${ORIGIN}/catalogo`, `${ORIGIN}/marcas`, `${ORIGIN}/blog/nota-vieja`],
    ]);
  });

  it('si IndexNow no responde, no tira y deja el resultado registrado', async () => {
    const result = await runProductionIndexNowDeploy({
      env: 'production',
      origin: ORIGIN,
      currentEntries: [{ url: `${ORIGIN}/catalogo`, lastModified: '2026-12-21T00:00:00.000Z' }],
      fetchImpl: async () => new Response(previousXml, { status: 200 }),
      submit: async () => {
        throw new Error('network down');
      },
    });
    assert.equal(result.skipped, true);
    assert.match(result.reason ?? '', /network down/);
  });

  it('si el sitemap anterior falla, no manda el mapa entero', async () => {
    let submitted = 0;
    const result = await runProductionIndexNowDeploy({
      env: 'production',
      origin: ORIGIN,
      currentEntries: sitemapEntriesFromBuild(sitemap()),
      fetchImpl: async () => new Response('nope', { status: 503 }),
      submit: async (urls) => {
        submitted += urls.length;
        return { status: 200, body: '', count: urls.length };
      },
    });
    assert.equal(result.skipped, true);
    assert.equal(submitted, 0);
    assert.match(result.reason ?? '', /sitemap anterior/);
  });

  it('el postbuild sigue enganchado y el cron horario apunta a /api/indexnow', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8')) as {
      scripts: Record<string, string>;
    };
    const vercel = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'vercel.json'), 'utf8')) as {
      buildCommand: string;
      crons?: { path: string; schedule: string }[];
    };
    const route = fs.readFileSync(path.join(process.cwd(), 'src/app/api/indexnow/route.ts'), 'utf8');
    assert.equal(pkg.scripts.postbuild, 'tsx scripts/indexnow-deploy.ts');
    assert.equal(vercel.buildCommand, 'npm run build');
    assert.deepEqual(vercel.crons, [{ path: '/api/indexnow', schedule: '5 * * * *' }]);
    assert.match(route, /VERCEL_ENV !== 'production'/);
    assert.match(route, /runIndexNowCron/);
    assert.doesNotMatch(route, /503/);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  INDEXNOW_CRON_URL_CAP,
  authorizeIndexNowCron,
  indexNowCronSecret,
  recentSitemapUrls,
  runIndexNowCron,
} from '../src/lib/indexnow-cron';

const ORIGIN = 'https://www.autoschinos.ar';
const NOW = Date.parse('2026-12-21T13:00:00.000Z');

const liveXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.autoschinos.ar/blog/nota-reciente</loc>
    <lastmod>2026-12-21T12:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>https://www.autoschinos.ar/blog</loc>
    <lastmod>2026-12-21T11:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>https://www.autoschinos.ar/catalogo</loc>
    <lastmod>2026-12-21T10:59:59.000Z</lastmod>
  </url>
  <url>
    <loc>https://www.autoschinos.ar/blog/nota-futura</loc>
    <lastmod>2026-12-21T14:00:00.000Z</lastmod>
  </url>
  <url>
    <loc>https://example.com/fuera</loc>
    <lastmod>2026-12-21T12:30:00.000Z</lastmod>
  </url>
  <url>
    <loc>https://www.autoschinos.ar/sin-fecha</loc>
  </url>
</urlset>`;

describe('ventana de 2 horas del cron de IndexNow', () => {
  it('incluye lastmod de hace 2 horas justas y deja afuera lo más viejo, lo futuro y lo que no es del host', () => {
    const urls = recentSitemapUrls(
      [
        { url: `${ORIGIN}/blog/nota-reciente`, lastModified: '2026-12-21T12:00:00.000Z' },
        { url: `${ORIGIN}/blog`, lastModified: '2026-12-21T11:00:00.000Z' },
        { url: `${ORIGIN}/catalogo`, lastModified: '2026-12-21T10:59:59.000Z' },
        { url: `${ORIGIN}/blog/nota-futura`, lastModified: '2026-12-21T14:00:00.000Z' },
        { url: 'https://example.com/fuera', lastModified: '2026-12-21T12:30:00.000Z' },
        { url: `${ORIGIN}/sin-fecha`, lastModified: null },
        { url: `${ORIGIN}/blog/cordoba`, lastModified: '2026-12-21T09:30:00-03:00' },
      ],
      NOW,
      2 * 60 * 60 * 1000,
      ORIGIN
    );
    assert.deepEqual(urls, [
      `${ORIGIN}/blog/cordoba`,
      `${ORIGIN}/blog/nota-reciente`,
      `${ORIGIN}/blog`,
    ]);
  });

  it('si hay más URLs que el tope, manda las de lastmod más reciente', () => {
    const entries = Array.from({ length: INDEXNOW_CRON_URL_CAP + 5 }, (_, index) => ({
      url: `${ORIGIN}/n/${index}`,
      lastModified: new Date(NOW - index * 1000).toISOString(),
    }));
    const urls = recentSitemapUrls(entries, NOW, 2 * 60 * 60 * 1000, ORIGIN);
    assert.equal(urls.length, INDEXNOW_CRON_URL_CAP);
    assert.equal(urls[0], `${ORIGIN}/n/0`);
    assert.equal(urls.at(-1), `${ORIGIN}/n/${INDEXNOW_CRON_URL_CAP - 1}`);
  });
});

describe('auth del cron de IndexNow', () => {
  it('sin secreto deja pasar; con secreto exige Bearer y si no coincide es 401', () => {
    assert.equal(indexNowCronSecret(undefined, undefined), undefined);
    assert.equal(indexNowCronSecret('cron-secret', 'otro'), 'cron-secret');
    assert.equal(indexNowCronSecret(undefined, 'submit-token'), 'submit-token');

    assert.deepEqual(authorizeIndexNowCron(null, undefined), { ok: true });
    assert.deepEqual(authorizeIndexNowCron('Bearer cron-secret', 'cron-secret'), { ok: true });
    assert.deepEqual(authorizeIndexNowCron(null, 'cron-secret'), {
      ok: false,
      status: 401,
      error: 'No autorizado',
    });
    assert.deepEqual(authorizeIndexNowCron('Bearer otro', 'cron-secret'), {
      ok: false,
      status: 401,
      error: 'No autorizado',
    });
  });
});

describe('guarda de producción del cron de IndexNow', () => {
  it('en preview y development omite, no lee el sitemap y no llama a IndexNow', async () => {
    for (const env of ['preview', 'development', undefined]) {
      let fetched = 0;
      let submitted = 0;
      const logs: string[] = [];
      const result = await runIndexNowCron({
        env,
        fetchImpl: async () => {
          fetched += 1;
          return new Response('no', { status: 500 });
        },
        submit: async () => {
          submitted += 1;
          return { status: 200, body: '', count: 1 };
        },
        log: (message) => logs.push(message),
      });
      assert.equal(result.httpStatus, 200);
      assert.equal(result.omitido, true);
      assert.equal(result.count, 0);
      assert.equal(fetched, 0);
      assert.equal(submitted, 0);
      assert.match(result.reason ?? '', /omitido/);
      assert.match(logs[0] ?? '', /urls=0/);
    }
  });

  it('en production envía solo las URLs de las últimas 2 horas', async () => {
    const submitted: string[][] = [];
    const logs: string[] = [];
    const result = await runIndexNowCron({
      env: 'production',
      origin: ORIGIN,
      sitemapUrl: `${ORIGIN}/sitemap.xml`,
      now: NOW,
      fetchImpl: async () => new Response(liveXml, { status: 200 }),
      submit: async (urls) => {
        submitted.push(urls);
        return { status: 200, body: '', count: urls.length };
      },
      log: (message) => logs.push(message),
    });
    assert.equal(result.ok, true);
    assert.equal(result.count, 2);
    assert.equal(result.status, 200);
    assert.deepEqual(submitted, [[`${ORIGIN}/blog/nota-reciente`, `${ORIGIN}/blog`]]);
    assert.match(logs[0] ?? '', /status=200 urls=2/);
  });

  it('si no hay URLs recientes, responde 0 y no llama a IndexNow', async () => {
    let submitted = 0;
    const result = await runIndexNowCron({
      env: 'production',
      origin: ORIGIN,
      now: NOW,
      fetchImpl: async () =>
        new Response(
          `<urlset><url><loc>${ORIGIN}/catalogo</loc><lastmod>2026-12-20T10:00:00.000Z</lastmod></url></urlset>`,
          { status: 200 }
        ),
      submit: async () => {
        submitted += 1;
        return { status: 200, body: '', count: 1 };
      },
      log: () => undefined,
    });
    assert.equal(result.httpStatus, 200);
    assert.equal(result.count, 0);
    assert.equal(submitted, 0);
  });

  it('si IndexNow falla, devuelve su status y no tira', async () => {
    const result = await runIndexNowCron({
      env: 'production',
      origin: ORIGIN,
      now: NOW,
      fetchImpl: async () => new Response(liveXml, { status: 200 }),
      submit: async () => ({ status: 429, body: 'slow down', count: 2 }),
      log: () => undefined,
    });
    assert.equal(result.ok, false);
    assert.equal(result.status, 429);
    assert.equal(result.httpStatus, 429);
    assert.equal(result.count, 2);
  });
});

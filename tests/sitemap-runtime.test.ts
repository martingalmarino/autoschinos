import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import sitemap from '../src/app/sitemap';
import nextConfig from '../next.config';

const SITE = 'https://www.autoschinos.ar';
const HOME_LASTMOD = '2026-12-18T22:31:18-03:00';

function withRealClock<T>(run: () => T): T {
  const previous = process.env.BLOG_AS_OF;
  delete process.env.BLOG_AS_OF;
  try {
    return run();
  } finally {
    if (previous == null) delete process.env.BLOG_AS_OF;
    else process.env.BLOG_AS_OF = previous;
  }
}

describe('sitemap en runtime con el reloj real', () => {
  it('arma el mapa sin tirar error, con unas 267 URLs y ningún lastmod futuro', () => {
    const generatedAt = Date.now();
    const items = withRealClock(() => sitemap());
    assert.ok(items.length >= 200 && items.length <= 270, `urls ${items.length}`);
    assert.ok(items.length >= 200 && items.length <= 280, `urls ${items.length}`);
    assert.ok(items.length >= 200 && items.length <= 300, `urls ${items.length}`);
    const future = items.filter((item) => new Date(item.lastModified || 0).getTime() > generatedAt);
    assert.deepEqual(
      future.map((item) => `${item.url} ${new Date(item.lastModified || 0).toISOString()}`),
      []
    );
    const home = items.find((item) => item.url === `${SITE}/`);
    assert.equal(new Date(home?.lastModified || 0).toISOString(), new Date(HOME_LASTMOD).toISOString());
  });

  it('incluye las notas en el trace del sitemap para el runtime de Vercel', () => {
    const includes = [
      ...(nextConfig.outputFileTracingIncludes?.['/**'] ?? []),
      ...(nextConfig.outputFileTracingIncludes?.['/sitemap.xml'] ?? []),
    ];
    assert.ok(includes.some((pattern) => pattern.includes('src/data/blog/posts')));
    assert.ok(includes.some((pattern) => pattern.includes('public/blog')));

    const nftPath = path.join(process.cwd(), '.next/server/app/sitemap.xml/route.js.nft.json');
    if (!fs.existsSync(nftPath)) return;
    const nft = JSON.parse(fs.readFileSync(nftPath, 'utf8')) as { files: string[] };
    const posts = nft.files.filter((file) => file.includes('src/data/blog/posts/') && file.endsWith('.json'));
    assert.ok(posts.length >= 50, `el sitemap no traza las notas: ${posts.length}`);
  });

  it('responde 200 en /sitemap.xml del servidor local', async () => {
    const base = process.env.DEEPAL_BASE_URL ?? 'http://127.0.0.1:3000';
    const response = await fetch(`${base}/sitemap.xml`, { redirect: 'manual' });
    assert.equal(response.status, 200);
    const xml = await response.text();
    const urls = xml.match(/<loc>/g) ?? [];
    assert.ok(urls.length >= 200 && urls.length <= 270, `urls ${urls.length}`);
    assert.ok(urls.length >= 200 && urls.length <= 280, `urls ${urls.length}`);
    assert.ok(urls.length >= 200 && urls.length <= 300, `urls ${urls.length}`);
    assert.match(xml, /<loc>https:\/\/www\.autoschinos\.ar\/<\/loc>\s*<lastmod>2026-12-19T01:31:18\.000Z<\/lastmod>/);
    const generatedAt = Date.now();
    for (const stamp of xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
      assert.ok(new Date(stamp[1]).getTime() <= generatedAt, stamp[1]);
    }
  });
});

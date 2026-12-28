import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AppRouterContext,
  type AppRouterInstance,
} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import HomePage from '../src/app/page';
import sitemap from '../src/app/sitemap';
import BaratosPage from '../src/app/autos-chinos-mas-baratos-argentina/page';
import ElectricosPage from '../src/app/autos-chinos-electricos-argentina/page';
import HibridosPage from '../src/app/autos-chinos-hibridos-argentina/page';
import ChicosPage from '../src/app/autos-chinos-chicos-argentina/page';
import SuvPage from '../src/app/suv-chinos-argentina/page';
import PickupsPage from '../src/app/pick-ups-chinas-argentina/page';
import { CatalogListing } from '../src/components/CatalogResults';
import Footer from '../src/components/Footer';
import { catalogPageData, parseCatalogQuery } from '../src/lib/catalog';
import { GUIDE_REDIRECTS } from '../src/lib/guide-redirects';
import { llmsTxt } from '../src/lib/llms';
import { toListingCards } from '../src/lib/listing-card';
import { publishedModels } from '../src/lib/models';

const ROOT = process.cwd();
const SCAN_DIRS = ['src', 'public'];
const SCAN_EXT = new Set(['.ts', '.tsx', '.js', '.json', '.md', '.txt', '.html', '.xml']);
const SEGMENTO_LINK = /(?:\?|&|&amp;|\\u0026)segmento=/i;
const CATALOG_QUERY = /(?:https?:\/\/(?:www\.)?autoschinos\.ar)?\/catalogo\?/i;

const router: AppRouterInstance = {
  back() {},
  forward() {},
  refresh() {},
  push() {},
  replace() {},
  prefetch() {},
};

function walkFiles(dir: string, found: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, found);
      continue;
    }
    if (SCAN_EXT.has(path.extname(entry.name))) found.push(full);
  }
  return found;
}

function decodeHref(value: string): string {
  return value.replace(/&amp;/g, '&').replace(/\\u0026/g, '&');
}

function hrefs(html: string): string[] {
  return [...html.matchAll(/\bhref="([^"]*)"/gi)].map((match) => decodeHref(match[1] ?? ''));
}

function renderWithRouter(pathname: string, node: ReactElement): string {
  return renderToStaticMarkup(
    createElement(
      AppRouterContext.Provider,
      { value: router },
      createElement(PathnameContext.Provider, { value: pathname }, node)
    )
  );
}

async function renderHome(): Promise<string> {
  const previous = process.env.BLOG_AS_OF;
  process.env.BLOG_AS_OF = '2026-12-30T19:00:00-03:00';
  try {
    const tree = await HomePage();
    return renderWithRouter('/', tree);
  } finally {
    if (previous == null) delete process.env.BLOG_AS_OF;
    else process.env.BLOG_AS_OF = previous;
  }
}

function catalogHtml(params: Record<string, string> = {}): string {
  const models = publishedModels();
  const query = parseCatalogQuery(params);
  const data = catalogPageData(models, query);
  return renderToStaticMarkup(
    createElement(CatalogListing, {
      indexModels: toListingCards(data.indexModels),
      pageItems: toListingCards(data.pageItems),
      page: data.page,
      totalPages: data.totalPages,
      query: { ...query, page: data.page },
    })
  );
}

describe('ninguna página enlaza a /catalogo?segmento=', () => {
  it('el código, los datos y los redirects no arman un href con ?segmento=', () => {
    const hits: string[] = [];
    for (const dir of SCAN_DIRS) {
      for (const file of walkFiles(path.join(ROOT, dir))) {
        const raw = fs.readFileSync(file, 'utf8');
        if (SEGMENTO_LINK.test(raw) || /catalogo\?[^"' \n]*segmento=/i.test(raw)) {
          hits.push(path.relative(ROOT, file));
        }
      }
    }
    assert.deepEqual(hits, []);

    for (const [slug, destination] of Object.entries(GUIDE_REDIRECTS)) {
      if (!destination) continue;
      assert.equal(SEGMENTO_LINK.test(destination), false, slug);
      assert.equal(destination.includes('/catalogo?'), false, slug);
    }

    for (const item of sitemap()) {
      assert.equal(item.url.includes('?'), false, item.url);
      assert.equal(SEGMENTO_LINK.test(item.url), false, item.url);
    }

    const llms = llmsTxt();
    assert.equal(SEGMENTO_LINK.test(llms), false);
    assert.doesNotMatch(llms, /\/catalogo\?/);
  });

  it('home, landings, footer y el catálogo sin filtro no tienen href con ?segmento=', async () => {
    const pages: Array<{ path: string; html: string; allowCatalogQuery: boolean }> = [
      { path: '/', html: await renderHome(), allowCatalogQuery: false },
      { path: 'footer', html: renderWithRouter('/', createElement(Footer)), allowCatalogQuery: false },
      {
        path: '/catalogo',
        html: catalogHtml(),
        allowCatalogQuery: true,
      },
      {
        path: '/suv-chinos-argentina',
        html: renderWithRouter('/suv-chinos-argentina', createElement(SuvPage)),
        allowCatalogQuery: false,
      },
      {
        path: '/pick-ups-chinas-argentina',
        html: renderWithRouter('/pick-ups-chinas-argentina', createElement(PickupsPage)),
        allowCatalogQuery: false,
      },
      {
        path: '/autos-chinos-chicos-argentina',
        html: renderWithRouter('/autos-chinos-chicos-argentina', createElement(ChicosPage)),
        allowCatalogQuery: false,
      },
      {
        path: '/autos-chinos-electricos-argentina',
        html: renderWithRouter('/autos-chinos-electricos-argentina', createElement(ElectricosPage)),
        allowCatalogQuery: false,
      },
      {
        path: '/autos-chinos-hibridos-argentina',
        html: renderWithRouter('/autos-chinos-hibridos-argentina', createElement(HibridosPage)),
        allowCatalogQuery: false,
      },
      {
        path: '/autos-chinos-mas-baratos-argentina',
        html: renderWithRouter('/autos-chinos-mas-baratos-argentina', createElement(BaratosPage)),
        allowCatalogQuery: false,
      },
    ];

    for (const page of pages) {
      const links = hrefs(page.html);
      const segmento = links.filter((href) => SEGMENTO_LINK.test(href) || /[?&]segmento=/i.test(href));
      assert.deepEqual(segmento, [], `${page.path} enlaza a ?segmento=`);

      if (!page.allowCatalogQuery) {
        const catalogQuery = links.filter((href) => CATALOG_QUERY.test(href));
        assert.deepEqual(catalogQuery, [], `${page.path} enlaza a /catalogo con parámetros`);
      } else {
        const catalogQuery = links.filter((href) => CATALOG_QUERY.test(href));
        assert.ok(catalogQuery.length > 0, 'el catálogo pagina con href');
        for (const href of catalogQuery) {
          assert.match(href, /^\/catalogo\?page=\d+$/, href);
        }
      }
    }
  });
});

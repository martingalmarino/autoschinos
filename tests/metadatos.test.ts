import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import type { Metadata } from 'next';
import { metadata as homeMetadata } from '../src/app/page';
import { generateMetadata as catalogMetadata } from '../src/app/catalogo/page';
import { metadata as marcasMetadata } from '../src/app/marcas/page';
import { metadata as aboutMetadata } from '../src/app/acerca-de/page';
import { metadata as calculatorMetadata } from '../src/app/calculadora-ahorro/page';
import { metadata as patentamientosMetadata } from '../src/app/patentamientos-autos-chinos/page';
import { metadata as chargeTimeMetadata } from '../src/app/calculadora-tiempo-carga-auto-electrico/page';
import { metadata as contactMetadata } from '../src/app/contacto/page';
import { metadata as legalNoticeMetadata } from '../src/app/aviso-legal/page';
import { metadata as privacyMetadata } from '../src/app/politica-privacidad/page';
import { metadata as cookiesMetadata } from '../src/app/politica-cookies/page';
import { metadata as termsMetadata } from '../src/app/terminos-condiciones/page';
import { generateMetadata as blogMetadata } from '../src/app/blog/page';
import { generateMetadata as brandMetadata } from '../src/app/marcas/[brand]/page';
import { generateMetadata as modelMetadata } from '../src/app/marcas/[brand]/[model]/page';
import { generateMetadata as postMetadata } from '../src/app/blog/[slug]/page';
import { getPosts } from '../src/lib/blog';
import { blogPath, indexRoutes, proposalIndexMetadata } from '../src/lib/blog-proposal';
import {
  brandSlug,
  getAllModels,
  getPublishedBrandNames,
  modelPath,
  modelSlug,
} from '../src/lib/models';
import { DEFAULT_OG_IMAGE, ogImage, pageTitle, SITE_NAME } from '../src/lib/site';

const DESC_MIN = 120;
const DESC_MAX = 160;
const TITLE_SUFFIX = ` | ${SITE_NAME}`;
const PRICE_WORD = /precio/i;
const AMOUNT = /US\$|\bUSD\b|\bARS\b|\$\s*\d|\b\d{1,3}(?:\.\d{3})+/;

interface PageMeta {
  route: string;
  title: string;
  description: string;
  images: string[];
}

function resolveTitle(title: Metadata['title']): string {
  if (typeof title === 'string') return pageTitle(title);
  if (title && typeof title === 'object') {
    if ('absolute' in title && title.absolute) return title.absolute;
    if ('default' in title && title.default) return title.default;
  }
  return '';
}

function urlsFrom(images: unknown): string[] {
  if (!images) return [];
  const list = Array.isArray(images) ? images : [images];
  return list.flatMap((item) => {
    if (typeof item === 'string') return [item];
    if (item instanceof URL) return [item.toString()];
    if (item && typeof item === 'object' && 'url' in item) {
      const url = item.url;
      if (typeof url === 'string') return [url];
      if (url instanceof URL) return [url.toString()];
    }
    return [];
  });
}

/** Si la página no declara openGraph, hereda la imagen del layout. Si lo declara sin images, no hereda. */
function ogUrls(meta: Metadata): string[] {
  if (meta.openGraph && !meta.openGraph.images) return [];
  return urlsFrom(meta.openGraph?.images ?? ogImage());
}

function readMeta(route: string, meta: Metadata): PageMeta {
  const description = typeof meta.description === 'string' ? meta.description : '';
  return { route, title: resolveTitle(meta.title), description, images: ogUrls(meta) };
}

function publicFile(url: string): string {
  const pathname = new URL(url, 'https://www.autoschinos.ar').pathname;
  return path.join(process.cwd(), 'public', decodeURIComponent(pathname));
}

async function collect(): Promise<PageMeta[]> {
  const pages: PageMeta[] = [
    readMeta('/', homeMetadata),
    readMeta('/catalogo', await catalogMetadata({ searchParams: Promise.resolve({}) })),
    readMeta('/marcas', marcasMetadata),
    readMeta('/acerca-de', aboutMetadata),
    readMeta('/calculadora-ahorro', calculatorMetadata),
    readMeta('/calculadora-tiempo-carga-auto-electrico', chargeTimeMetadata),
    readMeta('/patentamientos-autos-chinos', patentamientosMetadata),
    readMeta('/contacto', contactMetadata),
    readMeta('/aviso-legal', legalNoticeMetadata),
    readMeta('/politica-privacidad', privacyMetadata),
    readMeta('/politica-cookies', cookiesMetadata),
    readMeta('/terminos-condiciones', termsMetadata),
  ];

  for (const route of indexRoutes().filter((item) => !item.category)) {
    const meta = route.page
      ? proposalIndexMetadata(undefined, String(route.page))
      : blogMetadata();
    pages.push(readMeta(blogPath({ page: route.page }), meta));
  }

  for (const brand of getPublishedBrandNames()) {
    const slug = brandSlug(brand);
    pages.push(
      readMeta(`/marcas/${slug}`, await brandMetadata({ params: Promise.resolve({ brand: slug }) }))
    );
  }

  for (const model of getAllModels()) {
    const brand = brandSlug(model.brand);
    const slug = modelSlug(model.nombre);
    pages.push(
      readMeta(
        modelPath(model),
        await modelMetadata({ params: Promise.resolve({ brand, model: slug }) })
      )
    );
  }

  for (const post of getPosts()) {
    pages.push(
      readMeta(
        `/blog/${post.slug}`,
        await postMetadata({ params: Promise.resolve({ slug: post.slug }) })
      )
    );
  }

  return pages;
}

describe('metadatos de longitud, title, og:image e idioma', () => {
  it('las metas entran en 120–160, los titles cierran con el sitio y hay og:image', async () => {
    const layout = fs.readFileSync(path.join(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    assert.match(layout, /<html lang="es-AR"/);
    assert.match(layout, /locale:\s*'es_AR'/);

    const fallback = publicFile(ogImage()[0].url);
    assert.equal(path.basename(fallback), path.basename(DEFAULT_OG_IMAGE));
    assert.ok(fs.statSync(fallback).size > 0, DEFAULT_OG_IMAGE);

    const pages = await collect();
    assert.ok(pages.length > 100);
    for (const page of pages) {
      assert.ok(
        page.description.length >= DESC_MIN && page.description.length <= DESC_MAX,
        `${page.route} ${page.description.length}: ${page.description}`
      );
      if (page.route === '/patentamientos-autos-chinos') {
        assert.equal(page.title, 'Patentamientos de autos chinos por marca · autoschinos.ar');
      } else {
        assert.ok(page.title.endsWith(TITLE_SUFFIX), `${page.route} title: ${page.title}`);
      }
      assert.ok(page.images.length > 0, `${page.route} sin og:image`);
      for (const image of page.images) {
        const file = publicFile(image);
        assert.equal(fs.existsSync(file), true, `${page.route} ${image}`);
        assert.ok(fs.statSync(file).size > 0, `${page.route} ${image}`);
      }
    }
  });

  it('las marcas, la home, /marcas y /catalogo no ponen precios en la meta', async () => {
    const clean = [readMeta('/', homeMetadata), readMeta('/catalogo', await catalogMetadata({ searchParams: Promise.resolve({}) })), readMeta('/marcas', marcasMetadata)];
    for (const brand of getPublishedBrandNames()) {
      const slug = brandSlug(brand);
      clean.push(
        readMeta(`/marcas/${slug}`, await brandMetadata({ params: Promise.resolve({ brand: slug }) }))
      );
    }
    for (const page of clean) {
      const brandPage = page.route.startsWith('/marcas/');
      const fields = brandPage ? [page.title, page.description] : [page.description];
      for (const field of fields) {
        assert.doesNotMatch(field, PRICE_WORD, `${page.route}: ${field}`);
        assert.doesNotMatch(field, AMOUNT, `${page.route}: ${field}`);
      }
    }
  });

  it('la home y el blog no fijan cantidades ni hablan de las notas del blog', () => {
    const home = String(homeMetadata.description);
    assert.doesNotMatch(home, /\d+\s+marcas/);
    assert.equal(
      homeMetadata.openGraph && 'description' in homeMetadata.openGraph
        ? homeMetadata.openGraph.description
        : '',
      home
    );
    assert.equal(homeMetadata.twitter?.description, home);

    const blog = proposalIndexMetadata();
    const blogDescription = String(blog.description);
    assert.doesNotMatch(blogDescription, /notas publicadas|en el blog/i);
    assert.equal(
      blog.openGraph && 'description' in blog.openGraph ? blog.openGraph.description : '',
      blogDescription
    );
    assert.equal(blog.twitter?.description, blogDescription);
  });
});

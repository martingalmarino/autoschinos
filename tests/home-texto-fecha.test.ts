import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import CookieNotice from '../src/components/CookieNotice';
import FAQ from '../src/components/FAQ';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import Footer from '../src/components/Footer';
import {
  calendarDay,
  catalogContentStamp,
  formatCatalogDate,
} from '../src/lib/content-dates';
import { getPosts } from '../src/lib/blog';
import { getBrands, publishedModels } from '../src/lib/models';
import { organizationJsonLd, websiteJsonLd } from '../src/lib/json-ld';

const POSSESSIVE = /\b(nuestro|nuestra|nuestros|nuestras)\b/i;

/**
 * Citas de terceros: el título y la URL de Geely Argentina.
 * No son redacción de autoschinos.ar.
 */
const DATA_QUOTE_EXCEPTIONS: { file: string; snippets: string[] }[] = [
  {
    file: 'src/data/blog/posts/geely-icon-ex5-argentina.json',
    snippets: [
      'Geely Argentina — Nuestra red',
      'https://geelyargentina.com.ar/nuestra-red/',
    ],
  },
];

const HOME_SOURCES = [
  'src/app/page.tsx',
  'src/app/layout.tsx',
  'src/data/editorial/home.ts',
  'src/components/FeaturedCatalog.tsx',
  'src/components/MonthlyPricesLink.tsx',
  'src/components/CookieNotice.tsx',
  'src/components/Footer.tsx',
  'src/components/Hero.tsx',
  'src/components/FAQ.tsx',
  'src/components/BrandPills.tsx',
  'src/components/SearchBlock.tsx',
  'src/components/BlogTeaser.tsx',
  'src/components/CalculatorTeaser.tsx',
  'src/components/Navbar.tsx',
  'src/components/SiteShell.tsx',
];

function walkFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(full));
    else files.push(full);
  }
  return files;
}

function withoutQuotes(file: string, text: string): string {
  const relative = path.relative(process.cwd(), file).split(path.sep).join('/');
  const exception = DATA_QUOTE_EXCEPTIONS.find((item) => item.file === relative);
  if (!exception) return text;
  return exception.snippets.reduce((current, snippet) => current.split(snippet).join(''), text);
}

describe('textos públicos sin nuestro/a', () => {
  it('src/data y la home no usan nuestro, nuestra, nuestros ni nuestras', () => {
    const dataRoot = path.join(process.cwd(), 'src/data');
    for (const file of walkFiles(dataRoot)) {
      if (!/\.(json|ts|tsx|md|txt)$/.test(file)) continue;
      const text = withoutQuotes(file, fs.readFileSync(file, 'utf8'));
      assert.doesNotMatch(text, POSSESSIVE, path.relative(process.cwd(), file));
    }

    for (const file of HOME_SOURCES) {
      const text = fs.readFileSync(path.join(process.cwd(), file), 'utf8');
      assert.doesNotMatch(text, POSSESSIVE, file);
    }

    const published = getPosts()
      .map((post) => JSON.stringify(post))
      .join('\n');
    const publishedClean = DATA_QUOTE_EXCEPTIONS.reduce(
      (current, item) => item.snippets.reduce((text, snippet) => text.split(snippet).join(''), current),
      published
    );
    assert.doesNotMatch(publishedClean, POSSESSIVE, 'posts publicados');

    const models = publishedModels();
    const home = [
      renderToStaticMarkup(createElement(FeaturedCatalog, { models })),
      renderToStaticMarkup(createElement(FAQ, { modelCount: models.length })),
      renderToStaticMarkup(createElement(Footer)),
      renderToStaticMarkup(createElement(CookieNotice)),
      JSON.stringify(organizationJsonLd()),
      JSON.stringify(websiteJsonLd()),
    ].join('\n');
    assert.doesNotMatch(home, POSSESSIVE, 'home');
    assert.match(
      renderToStaticMarkup(createElement(FeaturedCatalog, { models })),
      /marcas disponibles en\s+el catálogo/
    );
    assert.equal(getBrands().length > 0, true);
  });
});

describe('fecha de la home', () => {
  it('sale de los datos del catálogo y no es futura', () => {
    const now = new Date();
    const stamp = catalogContentStamp(now);
    const label = formatCatalogDate(stamp.at);
    const today = calendarDay(now, 'America/Argentina/Cordoba');
    const day = calendarDay(stamp.at, 'America/Argentina/Cordoba');

    assert.ok(stamp.at.getTime() <= now.getTime(), stamp.at.toISOString());
    assert.ok(day <= today, `${day} > ${today}`);
    assert.match(label, /^\d{1,2} de [a-záéíóú]+ de \d{4}$/);

    const source = fs.readFileSync(
      path.join(process.cwd(), 'src/components/FeaturedCatalog.tsx'),
      'utf8'
    );
    assert.match(source, /catalogContentStamp/);
    assert.match(source, /formatCatalogDate/);
    assert.doesNotMatch(source, /Actualizado el \d{1,2} de /);
    assert.doesNotMatch(source, /16 de diciembre de 2026/);

    const html = renderToStaticMarkup(
      createElement(FeaturedCatalog, { models: publishedModels() })
    );
    assert.match(html, new RegExp(`Actualizado el ${label}`));

    const homeLd = [organizationJsonLd(), websiteJsonLd()] as Record<string, unknown>[];
    for (const block of homeLd) {
      if (typeof block.dateModified === 'string') {
        assert.equal(
          calendarDay(new Date(block.dateModified), 'America/Argentina/Cordoba'),
          day
        );
      }
    }
  });
});

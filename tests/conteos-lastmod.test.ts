import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import FAQ from '../src/components/FAQ';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import contentLastmod from '../src/data/content-lastmod.json';
import { homeDescription } from '../src/data/editorial/home';
import { marcasIntroParagraphs } from '../src/data/editorial/marcas';
import { getSheet } from '../src/data/technical';
import { editorialDateTime, getPosts } from '../src/lib/blog';
import { categoryGroups, categoryPath } from '../src/lib/blog-seo';
import {
  brandStamp,
  calendarDay,
  fichaStamp,
  homePageStamp,
  latestPostStamp,
  structuredDay,
  todayKey,
} from '../src/lib/content-dates';
import { brandPath, getTotalBrandCount, modelPath, publishedModels } from '../src/lib/models';
import {
  BLOG_LASTMOD,
  STATIC_PAGE_SOURCES,
  commitTouchesRoute,
  isSharedPath,
  pageContent,
} from '../src/lib/page-sources';
import { contentCommitIso, cordobaCommitIso } from '../scripts/content-commit';

const COUNT_SOURCES = [
  'src/app/page.tsx',
  'src/app/catalogo/page.tsx',
  'src/app/marcas/page.tsx',
  'src/app/layout.tsx',
  'src/components/FeaturedCatalog.tsx',
  'src/components/BrandPills.tsx',
  'src/components/FAQ.tsx',
  'src/data/editorial/home.ts',
  'src/data/editorial/marcas.ts',
  'src/data/editorial/brands.ts',
  'src/data/editorial/models.ts',
];

function countsIn(html: string, word: 'marcas' | 'modelos'): number[] {
  return [...html.matchAll(new RegExp(`(\\d+)\\s+${word}\\b`, 'g'))].map((match) => Number(match[1]));
}

describe('cantidades publicadas', () => {
  it('la home, el catálogo y /marcas usan el conteo de fichas indexables', async () => {
    const brands = getTotalBrandCount();
    const models = publishedModels();
    assert.ok(brands > 0);
    assert.ok(models.length > 0);
    assert.equal(new Set(models.map((model) => model.brand)).size, brands);

    const pills = fs.readFileSync(path.join(process.cwd(), 'src/components/BrandPills.tsx'), 'utf8');
    assert.match(pills, /\{brands\.length\} marcas/);
    const home = [
      homeDescription(),
      renderToStaticMarkup(createElement(FeaturedCatalog, { models })),
      renderToStaticMarkup(createElement(FAQ, { modelCount: models.length })),
    ].join('\n');
    const homeBrands = countsIn(home, 'marcas');
    const homeModels = countsIn(home, 'modelos');
    assert.ok(homeBrands.length >= 1);
    assert.ok(homeModels.length >= 1);
    assert.ok(homeBrands.every((count) => count === brands));
    assert.ok(homeModels.every((count) => count === models.length));

    const catalog = fs.readFileSync(path.join(process.cwd(), 'src/app/catalogo/page.tsx'), 'utf8');
    assert.match(catalog, /\{models\.length\} modelos/);

    const intro = marcasIntroParagraphs().join('\n');
    assert.deepEqual(countsIn(intro, 'marcas'), []);
    assert.deepEqual(countsIn(intro, 'modelos'), []);

    for (const file of COUNT_SOURCES) {
      const source = fs.readFileSync(path.join(process.cwd(), file), 'utf8');
      assert.doesNotMatch(source, /\d+\s+marcas\b/, file);
      assert.doesNotMatch(source, /\d+\s+modelos\b/, file);
    }
  });
});

describe('lastmod del sitemap', () => {
  it('no repite una sola fecha ni usa un día posterior a hoy', () => {
    const items = sitemap();
    const stamps = items.map((item) =>
      item.lastModified ? new Date(item.lastModified).toISOString() : ''
    );
    assert.equal(stamps.some((stamp) => !stamp), false);
    assert.ok(new Set(stamps).size > 1);
    const today = todayKey();
    for (const item of items) {
      const at = new Date(item.lastModified || 0);
      const day = [calendarDay(at, 'UTC'), calendarDay(at, 'America/Argentina/Cordoba')].sort()[0];
      assert.ok(day <= today, `${item.url} ${at.toISOString()}`);
    }

    const future = 'autos-chinos-hibridos-enchufables-phev-argentina';
    assert.equal(
      items.some((item) => item.url.endsWith(`/blog/${future}`)),
      false
    );
    const home = items.find((item) => item.url.endsWith('autoschinos.ar/'));
    assert.equal(new Date(home?.lastModified || 0).toISOString(), homePageStamp().at.toISOString());
    assert.equal(homePageStamp().fuente, 'página /, último cambio registrado');

    const blog = items.find((item) => item.url.endsWith('/blog'));
    assert.equal(
      new Date(blog?.lastModified || 0).toISOString(),
      latestPostStamp(getPosts()).at.toISOString()
    );

    const tiggo = publishedModels().find((model) => model.id === 'chery-tiggo-2-pro-2025');
    const jac = publishedModels().find((model) => model.id === 'jac-s2-2025');
    const shark = publishedModels().find((model) => model.id === 'byd-shark-2026');
    const geely = publishedModels().find((model) => model.id === 'geely-emgrand-gs-2025');
    assert.ok(tiggo && jac && shark && geely);

    const byUrl = new Map(items.map((item) => [item.url, new Date(item.lastModified || 0).toISOString()]));
    const site = 'https://www.autoschinos.ar';
    const tiggoGit = contentLastmod.routes[modelPath(tiggo) as keyof typeof contentLastmod.routes];
    assert.equal(byUrl.get(`${site}${modelPath(tiggo)}`), new Date(tiggoGit).toISOString());
    assert.match(fichaStamp(tiggo).fuente, /^commit registrado/);
    const jacGit = contentLastmod.routes[modelPath(jac) as keyof typeof contentLastmod.routes];
    assert.equal(byUrl.get(`${site}${modelPath(jac)}`), new Date(jacGit).toISOString());
    assert.match(fichaStamp(jac).fuente, /^commit registrado/);
    const sharkGit = contentLastmod.routes[modelPath(shark) as keyof typeof contentLastmod.routes];
    assert.equal(byUrl.get(`${site}${modelPath(shark)}`), new Date(sharkGit).toISOString());
    assert.match(fichaStamp(shark).fuente, /^commit registrado/);

    const geelyGit = contentLastmod.routes[modelPath(geely) as keyof typeof contentLastmod.routes];
    assert.equal(byUrl.get(`${site}${modelPath(geely)}`), new Date(geelyGit).toISOString());
    assert.match(fichaStamp(geely).fuente, /^commit registrado/);

    const chery = items.find((item) => item.url.endsWith('/marcas/chery'));
    assert.equal(new Date(chery?.lastModified || 0).toISOString(), brandStamp('Chery').at.toISOString());
    assert.match(brandStamp('Chery').fuente, /^máximo de /);

    const precios = categoryGroups().find((group) => group.slug === 'precios');
    assert.ok(precios);
    const category = items.find((item) => item.url.endsWith(categoryPath('precios')));
    assert.equal(
      new Date(category?.lastModified || 0).toISOString(),
      latestPostStamp(precios.posts).at.toISOString()
    );
  });

  it('no toma el lastmod de una fecha escrita en el texto de vigencia', () => {
    const items = sitemap();
    const byUrl = new Map(items.map((item) => [item.url, new Date(item.lastModified || 0).toISOString()]));
    const site = 'https://www.autoschinos.ar';
    const models = publishedModels();

    for (const id of ['byd-dolphin-mini-2025', 'byd-yuan-pro-2025']) {
      const model = models.find((item) => item.id === id);
      assert.ok(model);
      const vigencia = (getSheet(id)?.precios ?? []).map((quote) => quote.vigencia).join('\n');
      assert.match(vigencia, /18\/9\/2026/);
      assert.equal(structuredDay(vigencia), null);
      const path = modelPath(model);
      const commit = contentLastmod.routes[path as keyof typeof contentLastmod.routes];
      const stamp = fichaStamp(model);
      assert.notEqual(calendarDay(stamp.at, 'America/Argentina/Cordoba'), '2026-09-18');
      if (id === 'byd-dolphin-mini-2025') {
        assert.equal(stamp.fuente, 'fecha de lista');
        assert.equal(calendarDay(stamp.at, 'America/Argentina/Cordoba'), '2026-12-19');
        assert.equal(byUrl.get(`${site}${path}`), stamp.at.toISOString());
        continue;
      }
      assert.equal(byUrl.get(`${site}${path}`), new Date(commit).toISOString());
      assert.match(stamp.fuente, /^commit registrado/);
      assert.equal(stamp.at.toISOString(), new Date(commit).toISOString());
    }

    for (const [id, lista] of [
      ['byd-seal-u-dm-i-2026', '26/6/2026'],
      ['byd-seal-5-dm-i-2026', '3/9/2026'],
    ] as const) {
      const model = models.find((item) => item.id === id);
      assert.ok(model);
      const quote = getSheet(id)?.precios[0];
      assert.equal(quote?.fechaLista, lista);
      assert.equal(structuredDay(quote?.fechaLista ?? ''), lista === '26/6/2026' ? '2026-06-26' : '2026-09-03');
      const path = modelPath(model);
      const commit = contentLastmod.routes[path as keyof typeof contentLastmod.routes];
      const stamp = fichaStamp(model);
      const listAt = new Date(editorialDateTime(structuredDay(lista) || ''));
      const expected = listAt > new Date(commit) ? listAt : new Date(commit);
      assert.equal(stamp.at.toISOString(), expected.toISOString());
      assert.equal(byUrl.get(`${site}${path}`), expected.toISOString());
    }

    const seal5 = byUrl.get(`${site}/marcas/byd/seal-5-dm-i`);
    const sealU = byUrl.get(`${site}/marcas/byd/seal-u-dm-i`);
    assert.equal(seal5, sealU);
    assert.equal(seal5, new Date('2026-12-20T19:05:11-03:00').toISOString());
    assert.equal(contentLastmod.routes['/marcas/byd/seal-5-dm-i'], '2026-12-20T19:05:11-03:00');
    assert.equal(contentLastmod.routes['/marcas/byd/seal-u-dm-i'], '2026-12-20T19:05:11-03:00');
  });

  it('pasa fechas de commit en Z o UTC a hora de Córdoba', () => {
    assert.equal(cordobaCommitIso('2026-12-19T15:13:07Z'), '2026-12-19T12:13:07-03:00');
    assert.equal(cordobaCommitIso('2026-12-19T15:13:07+00:00'), '2026-12-19T12:13:07-03:00');
    assert.equal(cordobaCommitIso('2026-12-19T15:13:07+0000'), '2026-12-19T12:13:07-03:00');
    assert.equal(cordobaCommitIso('2026-12-19T01:48:25+00:00'), '2026-12-18T22:48:25-03:00');
    assert.equal(cordobaCommitIso('2026-12-18T22:31:18-03:00'), '2026-12-18T22:31:18-03:00');
  });

  it('no usa mtime, la hora del build ni la hora actual', () => {
    const generator = ['scripts/content-lastmod.ts', 'scripts/content-commit.ts']
      .map((file) => fs.readFileSync(path.join(process.cwd(), file), 'utf8'))
      .join('\n')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(generator, /new Date\(/);
    assert.doesNotMatch(generator, /Date\.now\(/);
    assert.doesNotMatch(generator, /mtime|statSync|birthtime/);

    for (const [route, value] of Object.entries(contentLastmod.routes)) {
      assert.match(value, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/, route);
    }

    const now = Date.now();
    const items = sitemap();
    assert.ok(items.length > 1);
    for (const item of items) {
      const at = new Date(item.lastModified || 0);
      assert.equal(at.getTime() % 1000, 0, item.url);
      assert.ok(Math.abs(now - at.getTime()) > 60_000, item.url);
    }
  });

  it('cada ruta estática usa solo sus archivos y el blog usa la nota', () => {
    assert.equal(BLOG_LASTMOD, 'nota publicada más reciente');
    assert.equal(Object.hasOwn(STATIC_PAGE_SOURCES, '/blog'), false);
    const blog = sitemap().find((item) => item.url.endsWith('/blog'));
    assert.equal(
      new Date(blog?.lastModified || 0).toISOString(),
      latestPostStamp(getPosts()).at.toISOString()
    );

    for (const [route, files] of Object.entries(STATIC_PAGE_SOURCES)) {
      for (const file of files) {
        assert.equal(isSharedPath(file), false, `${route} ${file}`);
      }
      const stamp = contentLastmod.routes[route as keyof typeof contentLastmod.routes];
      assert.equal(stamp, contentCommitIso(files), route);
    }
    assert.deepEqual(
      [...STATIC_PAGE_SOURCES['/']],
      ['src/app/page.tsx', 'src/data/editorial/home-destacados.json']
    );
    assert.equal(
      STATIC_PAGE_SOURCES['/'].some((file) => file.startsWith('src/data/editorial/') && file !== 'src/data/editorial/home-destacados.json'),
      false
    );
    assert.equal(STATIC_PAGE_SOURCES['/'].some((file) => file.startsWith('public/home/slider')), false);
    assert.deepEqual([...STATIC_PAGE_SOURCES['/catalogo']], ['src/app/catalogo/page.tsx']);
    assert.deepEqual(
      [...STATIC_PAGE_SOURCES['/marcas']],
      ['src/app/marcas/page.tsx', 'src/data/editorial/marcas.ts']
    );
    assert.deepEqual(
      [...STATIC_PAGE_SOURCES['/calculadora-ahorro']],
      ['src/app/calculadora-ahorro/page.tsx']
    );
    assert.deepEqual(
      [...STATIC_PAGE_SOURCES['/patentamientos-autos-chinos']],
      ['src/app/patentamientos-autos-chinos/page.tsx', 'src/data/patentamientos-chinos.json']
    );

    const sameBody = (description: string) =>
      pageContent(`import x from 'y';
export const metadata = legalMetadata('Título', '${description}', '/contacto');
export default function Page(){ return <p>Cuerpo editorial</p> }`);
    assert.equal(sameBody('corta'), sameBody('description del commit compartido'));
    assert.equal(
      pageContent('export default function Page(){ return <a href="https://x">texto</a> }'),
      pageContent('export default function Page(){ return <ExternalLink href="https://x">texto</ExternalLink> }')
    );
    assert.equal(
      pageContent('export default function Page(){ return <h1 className="text-3xl">Calculá</h1> }'),
      pageContent('export default function Page(){ return <h1 className="font-extrabold">Calculá</h1> }')
    );
    assert.equal(
      pageContent('export default function Page(){ return <p>Cuerpo editorial</p> }'),
      pageContent('/** ISR horario */\nexport const revalidate = 3600;\nexport default function Page(){ return <p>Cuerpo editorial</p> }')
    );
    assert.equal(
      pageContent(`export default async function HomePage() {
  await syncPublishClock();
  return <p>Cuerpo editorial</p>;
}`),
      pageContent(`export const revalidate = 3600;
export default function HomePage() {
  return <p>Cuerpo editorial</p>;
}`)
    );
    assert.equal(
      pageContent('export default async function Page(){ await connection(); return <p>Cuerpo editorial</p> }'),
      pageContent('export default function Page(){ return <p>Cuerpo editorial</p> }')
    );
    assert.notEqual(
      sameBody('corta'),
      pageContent('export default function Page(){ return <p>Otro cuerpo</p> }')
    );
  });

  it('las fichas y marcas de diciembre usan el commit de su archivo de datos', () => {
    const iso = '2026-12-18T22:19:22-03:00';
    const ids = [
      'chery-tiggo-4-hybrid-2026',
      'geely-icon-2026',
      'geely-ex5-2026',
      'haval-h7-2026',
      'haval-h7-hev-2026',
      'haval-jolion-hev-2026',
      'deepal-s05-2026',
      'byd-ti7-2026',
      'leapmotor-b10-2026',
      'leapmotor-c10-2026',
      'tank-300-2026',
      'lynk-co-06-2026',
    ];
    const items = sitemap();
    const byUrl = new Map(items.map((item) => [item.url, new Date(item.lastModified || 0).toISOString()]));
    const site = 'https://www.autoschinos.ar';
    const paths = ids.map((id) => {
      const model = publishedModels().find((item) => item.id === id);
      assert.ok(model, id);
      return modelPath(model);
    });
    assert.deepEqual(paths, [
      '/marcas/chery/tiggo-4-hybrid',
      '/marcas/geely/icon',
      '/marcas/geely/ex5',
      '/marcas/haval/h7',
      '/marcas/haval/h7-hev',
      '/marcas/haval/jolion-hev',
      '/marcas/changan/deepal-s05',
      '/marcas/byd/ti7',
      '/marcas/leapmotor/b10',
      '/marcas/leapmotor/c10',
      '/marcas/tank/tank-300',
      '/marcas/lynk-co/06',
    ]);
    for (const brand of ['Leapmotor', 'Tank', 'Lynk & Co']) paths.push(brandPath(brand));
    for (const path of paths) {
      assert.equal(contentLastmod.routes[path as keyof typeof contentLastmod.routes], iso, path);
      assert.equal(byUrl.get(`${site}${path}`), new Date(iso).toISOString(), path);
    }
    assert.equal(structuredDay('no explicitada'), null);
  });

  it('la home toma el commit de home-destacados.json y no la fecha actualizado', () => {
    const iso = '2026-12-18T22:31:18-03:00';
    const files = STATIC_PAGE_SOURCES['/'];
    assert.deepEqual([...files], ['src/app/page.tsx', 'src/data/editorial/home-destacados.json']);
    assert.equal(contentCommitIso(files), iso);
    assert.equal(contentLastmod.routes['/'], iso);
    assert.equal(
      execFileSync('git', ['log', '-1', '--no-merges', '--format=%cI', '--', 'src/data/editorial/home-destacados.json'], {
        encoding: 'utf8',
      }).trim(),
      iso
    );
    const home = sitemap().find((item) => item.url.endsWith('autoschinos.ar/'));
    assert.equal(new Date(home?.lastModified || 0).toISOString(), new Date(iso).toISOString());
    assert.notEqual(new Date(home?.lastModified || 0).toISOString(), new Date(editorialDateTime('2026-12-19')).toISOString());
  });

  it('sacar syncPublishClock de la home no mueve su lastmod', () => {
    const iso = '2026-12-18T22:31:18-03:00';
    const previousHome = `export default async function HomePage() {
  await syncPublishClock();
  const models = publishedModels();
  return <BlogTeaser posts={homeTeaserPosts(getPosts())} />;
}`;
    const currentHome = fs.readFileSync(path.join(process.cwd(), 'src/app/page.tsx'), 'utf8');
    assert.doesNotMatch(currentHome, /syncPublishClock/);
    assert.match(currentHome, /export default function HomePage/);
    assert.match(currentHome, /homeTeaserPosts\(getPosts\(\)\)/);
    assert.equal(pageContent(previousHome), pageContent(previousHome.replace('async function', 'function').replace(/\s*await syncPublishClock\(\);\n/, '\n')));
    assert.equal(contentCommitIso(STATIC_PAGE_SOURCES['/']), iso);
    assert.equal(contentLastmod.routes['/'], iso);
  });

  it('un commit de layout o de un componente compartido no mueve legales ni contacto', () => {
    const tip = (file: string) =>
      execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
    const layout = tip('src/app/layout.tsx');
    const legalLayout = tip('src/components/LegalLayout.tsx');
    const hero = tip('src/components/Hero.tsx');
    const sharedCommit = '2026-12-18T21:37:46-03:00';
    const expected: Record<string, string> = {
      '/contacto': '2026-09-15T13:06:30-03:00',
      '/terminos-condiciones': '2026-09-15T13:06:30-03:00',
      '/politica-privacidad': '2026-09-15T13:35:51-03:00',
      '/politica-cookies': '2026-09-15T13:35:51-03:00',
      '/aviso-legal': '2026-12-16T22:49:07-03:00',
    };
    for (const [route, iso] of Object.entries(expected)) {
      for (const file of ['src/app/layout.tsx', 'src/components/Hero.tsx', 'src/components/LegalLayout.tsx']) {
        assert.equal(commitTouchesRoute([file], route), false, `${route} ${file}`);
      }
      const stamp = contentLastmod.routes[route as keyof typeof contentLastmod.routes];
      assert.equal(stamp, iso, route);
      assert.notEqual(stamp, layout, route);
      assert.notEqual(stamp, legalLayout, route);
      assert.notEqual(stamp, hero, route);
      assert.notEqual(stamp, sharedCommit, route);
      const item = sitemap().find((entry) => entry.url.endsWith(route));
      assert.equal(new Date(item?.lastModified || 0).toISOString(), new Date(iso).toISOString());
    }
  });
});

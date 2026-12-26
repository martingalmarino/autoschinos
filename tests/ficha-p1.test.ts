import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { generateMetadata } from '../src/app/marcas/[brand]/[model]/page';
import FAQ, { faqItems } from '../src/components/FAQ';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import ModelDetail from '../src/components/ModelDetail';
import { getSheet } from '../src/data/technical';
import { latestMonthlyPricesPost, getPosts } from '../src/lib/blog';
import { toListingCards, toSearchChoices } from '../src/lib/listing-card';
import { displayName } from '../src/lib/display-name';
import { brandEditorial } from '../src/data/editorial/brands';
import { contentStrings } from '../src/lib/content-blocks';
import { getBrandDescription } from '../src/lib/brand-info';
import { getBrandLogoCredit } from '../src/lib/logo-utils';
import { brandSlug, getAllModels, getPublishedBrandNames, indexableModels, modelPath, modelSlug, publishedModels } from '../src/lib/models';
import { brandPageSeo, modelPageSeo } from '../src/lib/page-seo';
import { priceIntro, publicPrices, publicProfile, publicSections } from '../src/lib/technical/editorial';
import type { CarModel } from '../src/lib/models';

const DECEMBER = 'precios-autos-chinos-argentina-diciembre-2026';
const NOVEMBER = 'precios-autos-chinos-argentina-noviembre-2026';
const FIGURE = /US\$\s*[\d.]+|\bUSD\s+[\d.]+|\bARS\s+[\d.]+/;

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function h2s(html: string): string[] {
  return [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
    match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  );
}

async function ogTitle(model: CarModel): Promise<string> {
  const meta = await generateMetadata({
    params: Promise.resolve({
      brand: brandSlug(model.brand),
      model: modelSlug(model.nombre),
    }),
  });
  return meta.openGraph && 'title' in meta.openGraph ? String(meta.openGraph.title) : '';
}

function order(headings: string[], expected: string[], id: string) {
  let from = -1;
  for (const heading of expected) {
    const index = headings.findIndex((item) => item.includes(heading));
    assert.ok(index > from, `${id}: falta o está fuera de orden «${heading}» en ${headings.join(' | ')}`);
    from = index;
  }
}

describe('P1 de fichas: descriptions, leyendas, H2 y nombres', () => {
  it('las descriptions indexables entran en 120–160 y el precio queda solo en la ficha', () => {
    for (const model of indexableModels(getAllModels())) {
      const sheet = getSheet(model.id);
      const profile = publicProfile(model, sheet);
      const seo = modelPageSeo(model, profile);
      assert.ok(seo.description.length >= 120 && seo.description.length <= 160, `${model.id} ${seo.description.length}: ${seo.description}`);
      assert.doesNotMatch(seo.description, /,\./, model.id);
      assert.doesNotMatch(seo.description, /\b(?:sin confirmar|a confirmar|pendiente)\b/i, model.id);
      const priced = publicPrices(sheet).length > 0;
      if (priced) {
        assert.match(seo.description, /\bPrecio del\b/, model.id);
        assert.match(seo.description, FIGURE, model.id);
      } else {
        assert.doesNotMatch(seo.description, /\bprecios?\b/i, model.id);
        assert.doesNotMatch(seo.description, FIGURE, model.id);
      }
    }

    const cards = JSON.stringify(toListingCards(getAllModels()));
    const choices = JSON.stringify(toSearchChoices(getAllModels()));
    assert.doesNotMatch(cards, FIGURE);
    assert.doesNotMatch(choices, FIGURE);
    for (const brand of getPublishedBrandNames()) {
      const seo = brandPageSeo(brandSlug(brand), brand);
      assert.doesNotMatch(seo.title, FIGURE, brand);
      assert.doesNotMatch(seo.description, FIGURE, brand);
    }
    const catalog = renderToStaticMarkup(
      createElement(FeaturedCatalog, { models: indexableModels(getAllModels()) })
    );
    assert.doesNotMatch(catalog, FIGURE);
    assert.match(catalog, new RegExp(DECEMBER));
    assert.doesNotMatch(catalog, new RegExp(NOVEMBER));
  });

  it('rechaza descriptions cortadas, autorreferenciales o con el nombre repetido', () => {
    const midSentenceCapital = /: [A-ZÁÉÍÓÚÑ][a-záéíóúñ]/;
    for (const model of indexableModels(getAllModels())) {
      const description = modelPageSeo(model, publicProfile(model, getSheet(model.id))).description;
      assert.doesNotMatch(description, /con fuentes/i, model.id);
      assert.doesNotMatch(description, /sitio oficial/i, model.id);
      assert.doesNotMatch(description, /Versión de entrada/, model.id);
      assert.doesNotMatch(description, /\bel mismo\b/i, `${model.id}: ${description}`);
      assert.doesNotMatch(description, /NEDC\.\s*$/, `${model.id}: ${description}`);
      assert.doesNotMatch(description, midSentenceCapital, `${model.id}: ${description}`);
      const name = displayName(model.brand, model.nombre);
      const times = description.split(name).length - 1;
      assert.ok(times < 2, `${model.id} repite «${name}»: ${description}`);
    }
  });

  it('la FAQ de la home usa el mismo conteo de modelos que el catálogo', () => {
    const published = publishedModels().length;
    assert.equal(published, indexableModels(getAllModels()).length);
    const answer = faqItems(published).find((item) => item.question === '¿Cuántos modelos hay en el catálogo?');
    assert.ok(answer);
    assert.equal(answer.answer.match(/incluye (\d+) modelos/)?.[1], String(published));

    const faqHtml = renderToStaticMarkup(createElement(FAQ, { modelCount: published }));
    assert.match(faqHtml, new RegExp(`>${answer.answer}<`));
    const faqLd = faqHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(faqLd);
    const faqPage = JSON.parse(faqLd[1]) as {
      '@type': string;
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    assert.equal(faqPage['@type'], 'FAQPage');
    const fromLd = faqPage.mainEntity.find((item) => item.name === answer.question);
    assert.equal(fromLd?.acceptedAnswer.text, answer.answer);

    const home = fs.readFileSync(path.join(process.cwd(), 'src/app/page.tsx'), 'utf8');
    const catalog = fs.readFileSync(path.join(process.cwd(), 'src/app/catalogo/page.tsx'), 'utf8');
    assert.match(home, /const models = publishedModels\(\)/);
    assert.match(home, /<FAQ modelCount=\{models\.length\} \/>/);
    assert.match(catalog, /const models = publishedModels\(\)/);
    assert.match(catalog, /\{models\.length\} modelos/);
  });

  it('rechaza texto visible autorreferencial en fichas y marcas', () => {
    const forbidden = [/sitio oficial/i, /el sitio lo/i, /con fuentes/i, /Versión de entrada/];
    const visible = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    for (const model of getAllModels()) {
      const html = visible(renderToStaticMarkup(createElement(ModelDetail, { model })));
      for (const pattern of forbidden) assert.doesNotMatch(html, pattern, model.id);
    }
    for (const brand of getPublishedBrandNames()) {
      const slug = brandSlug(brand);
      const editorial = brandEditorial[slug];
      const text = [
        getBrandDescription(slug, brand),
        editorial?.title,
        editorial?.description,
        editorial?.h1,
        ...contentStrings(editorial?.sections ?? []),
        getBrandLogoCredit(brand),
      ]
        .filter(Boolean)
        .join('\n');
      for (const pattern of forbidden) assert.doesNotMatch(text, pattern, brand);
    }
  });

  it('pasa la leyenda de precio a diciembre cuando la fuente de diciembre está verificada', () => {
    const dated = [
      'haval-h6-2025',
      'haval-h6gt-2025',
      'haval-jolion-pro-hev-2025',
      'greatwall-poer-luxury-2025',
      'greatwall-poer-elite-2025',
      'chery-tiggo-2-pro-2025',
    ];
    for (const id of dated) {
      const model = byId(id);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const intro = priceIntro(publicPrices(getSheet(id))) ?? '';
      assert.match(intro, /actualizado en diciembre 2026/, id);
      assert.doesNotMatch(html, /actualizado en noviembre 2026|actualizado en octubre 2026/, id);
      assert.match(html, new RegExp(`href="/blog/${DECEMBER}"`), id);
    }

    const elite = publicPrices(getSheet('greatwall-poer-elite-2025'));
    assert.deepEqual(
      elite.map((price) => price.amount),
      ['USD 28.700', 'USD 32.700']
    );
    assert.deepEqual(
      elite.map((price) => price.bonificado),
      ['USD 28.000', 'USD 30.700']
    );
    assert.equal(publicPrices(getSheet('chery-tiggo-4-pro-2025'))[0]?.amount, 'USD 29.200');
    assert.equal(publicPrices(getSheet('chery-tiggo-8-pro-2023'))[0]?.amount, 'USD 42.800');
    assert.equal(publicPrices(getSheet('haval-h6-2025'))[0]?.amount, 'USD 39.900');
    assert.equal(publicPrices(getSheet('haval-jolion-pro-hev-2025'))[0]?.amount, 'USD 32.990');
    const x55 = publicPrices(getSheet('baic-x55-ii-2025')).map((price) => price.amount);
    assert.deepEqual(x55.sort(), ['USD 36.900', 'USD 36.900']);
  });

  it('ordena los H2 con el nombre del modelo en las fichas prioritarias', () => {
    const cases: Array<[string, string[]]> = [
      [
        'haval-jolion-2025',
        [
          'Versiones del Haval Jolion',
          'Ficha técnica del Haval Jolion',
          'Motor y consumo del Haval Jolion',
          'Medidas del Haval Jolion',
          'Comparar el Haval Jolion',
          'Preguntas frecuentes sobre el Haval Jolion',
          'Notas sobre el Haval Jolion',
          'Modelos parecidos al Haval Jolion',
        ],
      ],
      [
        'dongfeng-uvan-414-cargo-2025',
        [
          'Ficha técnica del Dongfeng U-Van 414 Cargo',
          'Medidas',
          'Comparar el Dongfeng U-Van 414 Cargo',
          'Preguntas frecuentes sobre el Dongfeng U-Van 414 Cargo',
          'Notas sobre el Dongfeng U-Van 414 Cargo',
          'Modelos parecidos al Dongfeng U-Van 414 Cargo',
        ],
      ],
      [
        'jac-t8-2024',
        [
          'Ficha técnica del JAC T8',
          'Medidas',
          'Comparar el JAC T8',
          'Preguntas frecuentes sobre el JAC T8',
        ],
      ],
      [
        'dongfeng-captain-c1217-2025',
        [
          'Ficha técnica del Dongfeng Captain C 1217',
          'Medidas',
          'Preguntas frecuentes sobre el Dongfeng Captain C 1217',
        ],
      ],
      [
        'haval-h6-2025',
        ['Versión del Haval H6', 'Ficha técnica del Haval H6', 'Medidas del Haval H6'],
      ],
      [
        'chery-tiggo-4-pro-2025',
        ['Ficha técnica del Chery Tiggo 4 Pro', 'Medidas del Chery Tiggo 4 Pro'],
      ],
      [
        'jac-s2-2025',
        ['Versión del JAC S2', 'Ficha técnica del JAC S2', 'Medidas del JAC S2'],
      ],
      [
        'byd-song-pro-dmi-2025',
        [
          'Precio del BYD Song Pro',
          'Versiones del BYD Song Pro',
          'Ficha técnica del BYD Song Pro',
          'Medidas del BYD Song Pro',
        ],
      ],
    ];

    for (const [id, expected] of cases) {
      const html = renderToStaticMarkup(createElement(ModelDetail, { model: byId(id) }));
      order(h2s(html), expected, id);
    }

    const gt = h2s(renderToStaticMarkup(createElement(ModelDetail, { model: byId('haval-h6gt-2025') })));
    assert.ok(gt.some((heading) => heading === 'Ficha técnica del Haval H6GT'));
    assert.equal(gt.some((heading) => /Medidas del Haval H6GT/.test(heading)), false);
  });

  it('usa el nombre de búsqueda sin duplicar la marca', async () => {
    for (const [id, titlePart, intro] of [
      ['mg-3-2025', 'MG 3 (New MG 3)', 'New MG 3'],
      ['mg-zs-2025', 'MG ZS (New MG ZS)', 'New MG ZS'],
    ] as const) {
      const model = byId(id);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const seo = modelPageSeo(model, publicProfile(model, getSheet(id)));
      const h1 = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      assert.equal(h1, titlePart, id);
      const og = await ogTitle(model);
      assert.match(seo.title, new RegExp(titlePart.replace(/[()]/g, '\\$&')));
      assert.equal(og, `${seo.title} | autoschinos.ar`, id);
      assert.doesNotMatch(`${h1} ${og} ${html}`, /MG New MG/, id);
      assert.match(html, new RegExp(intro));
    }

    const song = modelPageSeo(
      byId('byd-song-pro-dmi-2025'),
      publicProfile(byId('byd-song-pro-dmi-2025'), getSheet('byd-song-pro-dmi-2025'))
    );
    assert.match(song.title, /BYD Song Pro DM-i/);
    assert.equal(await ogTitle(byId('byd-song-pro-dmi-2025')), `${song.title} | autoschinos.ar`);
    assert.match(song.description, /BYD Song Pro/);

    const x55 = renderToStaticMarkup(createElement(ModelDetail, { model: byId('baic-x55-ii-2025') }));
    assert.match(x55, /X55 de BAIC/);
    const c35 = renderToStaticMarkup(createElement(ModelDetail, { model: byId('dfsk-c35-2025') }));
    assert.match(c35, /DFSK C35 \(Cargo Van\)|Cargo Van/);
  });

  it('enlaza el relevamiento de diciembre y no las fichas noindex', () => {
    const monthly = latestMonthlyPricesPost(getPosts());
    assert.equal(monthly?.slug, DECEMBER);
    const blocked = getAllModels().filter((model) => model.noindex === true).map((model) => modelPath(model));
    assert.ok(blocked.length >= 4);
    for (const model of indexableModels(getAllModels())) {
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      assert.match(html, new RegExp(`href="/blog/${DECEMBER}"`), model.id);
      assert.equal(html.includes(`href="/blog/${NOVEMBER}"`) && !html.includes(`href="/blog/${DECEMBER}"`), false, model.id);
      for (const path of blocked) assert.equal(html.includes(`href="${path}"`), false, `${model.id} → ${path}`);
    }
  });

  it('no completa la View CS2 con cifras sin fuente argentina', async () => {
    const model = byId('foton-view-cs2-2025');
    const sheet = getSheet(model.id);
    assert.ok(sheet);
    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    const seo = modelPageSeo(model, publicProfile(model, sheet));
    assert.equal(publicSections(sheet).length, 0);
    assert.equal(publicPrices(sheet).length, 0);
    assert.doesNotMatch(html, /129\s*HP|70 L|2\.0L|2\.378|136 CV|5\.380/);
    assert.doesNotMatch(seo.description, /129\s*HP|70 L|2\.0|136 CV|5\.380/);
    assert.doesNotMatch(seo.title, /\bprecio\b/i);
    assert.equal(await ogTitle(model), `${seo.title} | autoschinos.ar`);
  });
});

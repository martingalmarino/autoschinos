import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { metadata as homeMetadata } from '../src/app/page';
import { metadata as marcasMetadata } from '../src/app/marcas/page';
import { generateMetadata as brandMetadata } from '../src/app/marcas/[brand]/page';
import { generateMetadata as modelMetadata } from '../src/app/marcas/[brand]/[model]/page';
import BlogTeaser from '../src/components/BlogTeaser';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import ContentSections from '../src/components/ContentSections';
import ModelDetail from '../src/components/ModelDetail';
import { brandEditorial } from '../src/data/editorial/brands';
import { homeDescription, HOME_TITLE } from '../src/data/editorial/home';
import {
  MARCAS_DESCRIPTION,
  MARCAS_H1,
  MARCAS_TITLE,
  marcasIntroParagraphs,
  marcasSections,
} from '../src/data/editorial/marcas';
import { modelEditorial } from '../src/data/editorial/models';
import { getAllPosts, getPosts } from '../src/lib/blog';
import { linkifyParagraph } from '../src/lib/blog-links';
import { brandPath, modelPath } from '../src/lib/catalog';
import { contentStrings } from '../src/lib/content-blocks';
import { getBrandDescription } from '../src/lib/brand-info';
import { getAllModels, getBrandNames, getModelBySlugs, getTotalBrandCount } from '../src/lib/models';
import { pageTitle, SITE_NAME } from '../src/lib/site';
import { getSheet } from '../src/data/technical';
import { publicProfile } from '../src/lib/technical/editorial';

const BANNED_PATHS = [
  '/marcas/jaecoo',
];

const DRAFT_IDS = [
  'foton-v9-2025',
  'foton-view-cs2-2025',
  'greatwall-wingle-7-2025',
  'mg-4-2025',
  'dongfeng-captain-d-2025',
];

function knownPaths(): Set<string> {
  const paths = new Set<string>([
    '/marcas',
    '/catalogo',
    '/calculadora-ahorro',
    '/calculadora-tiempo-carga-auto-electrico',
    '/blog',
  ]);
  for (const model of getAllModels()) paths.add(modelPath(model));
  for (const brand of getBrandNames()) paths.add(brandPath(brand));
  for (const post of getAllPosts()) paths.add(`/blog/${post.slug}`);
  return paths;
}

function assertCopy(texts: string[], routes: Set<string>) {
  const joined = texts.join('\n');
  assert.doesNotMatch(joined, /sin confirmar|pendiente|borrador/i);
  for (const banned of BANNED_PATHS) assert.equal(joined.includes(banned), false, banned);
  for (const text of texts) {
    for (const part of linkifyParagraph(text)) {
      if (part.kind === 'text') {
        assert.doesNotMatch(part.value, /https?:\/\//);
        continue;
      }
      assert.equal(/^https?:\/\//.test(part.label), false, part.label);
      if (part.kind === 'internal') {
        assert.equal(routes.has(part.href), true, part.href);
      }
    }
  }
}

describe('textos de fichas, marcas y home', () => {
  const routes = knownPaths();

  it('usa title y description propios en Jolion y Song Pro, y la plantilla en el resto', async () => {
    const jolion = getModelBySlugs('haval', 'jolion');
    const song = getModelBySlugs('byd', 'song-pro-dm-i');
    const tiggo = getModelBySlugs('chery', 'tiggo-2-pro');
    assert.ok(jolion && song && tiggo);

    const jolionMeta = await modelMetadata({ params: Promise.resolve({ brand: 'haval', model: 'jolion' }) });
    assert.equal(jolionMeta.title, 'Haval Jolion: ficha técnica, versiones y medidas');
    assert.equal(
      jolionMeta.description,
      'El Haval Jolion naftero en Argentina ofrece versiones Deluxe y Supreme, con motor 1.5 turbo de 141 HP, caja DCT de 7 marchas y tanque de 55 L.'
    );

    const songMeta = await modelMetadata({
      params: Promise.resolve({ brand: 'byd', model: 'song-pro-dm-i' }),
    });
    assert.equal(songMeta.title, 'BYD Song Pro DM-i: desde US$ 35.490 y ficha técnica');
    assert.match(String(songMeta.description), /GL y GS/);

    const tiggoMeta = await modelMetadata({
      params: Promise.resolve({ brand: 'chery', model: 'tiggo-2-pro' }),
    });
    assert.equal(tiggoMeta.title, 'Chery Tiggo 2 Pro: desde US$ 23.000 y ficha técnica');
    const plantilla = getModelBySlugs('chery', 'tiggo-4-pro');
    assert.ok(plantilla);
    assert.equal(modelEditorial[plantilla.id], undefined);

    assert.equal(
      publicProfile(jolion, getSheet(jolion.id)).descripcion,
      'El Haval Jolion es el SUV compacto naftero de Haval en versiones Deluxe y Supreme, con motor 1.5 turbo de 141 HP, caja automática DCT de 7 marchas y tracción delantera. Es distinto del Jolion HEV y del Jolion PRO HEV, los híbridos de la familia Jolion que GWM ofrece hoy en Argentina.'
    );
    assert.doesNotMatch(jolion.descripcion, /32\.990|28\.990/);
  });

  it('muestra precios solo en la ficha y no publica el archivo 07', () => {
    for (const id of DRAFT_IDS) {
      const entry = modelEditorial[id];
      if (id === 'foton-view-cs2-2025') {
        assert.equal(entry?.sections, undefined, id);
        assert.match(entry?.description ?? '', /Foton View CS2/);
        continue;
      }
      assert.equal(entry, undefined, id);
    }

    const jolion = getModelBySlugs('haval', 'jolion');
    const song = getModelBySlugs('byd', 'song-pro-dm-i');
    assert.ok(jolion && song);

    const jolionHtml = renderToStaticMarkup(createElement(ModelDetail, { model: jolion }));
    assert.match(jolionHtml, /Versiones del Haval Jolion/);
    assert.doesNotMatch(jolionHtml, /28\.990|32\.990|30\.990/);
    assert.doesNotMatch(jolionHtml, /Precio del Haval Jolion/);
    assert.match(jolionHtml, /href="\/marcas\/haval\/jolion-pro-hev"/);
    assert.match(jolionHtml, /Modelos parecidos/);
    assert.doesNotMatch(jolionHtml, />https?:\/\//);
    assert.doesNotMatch(jolionHtml, /Jolion Deluxe[\s\S]{0,80}28\.990/);

    const songHtml = renderToStaticMarkup(createElement(ModelDetail, { model: song }));
    assert.match(songHtml, /35\.490/);
    assert.match(songHtml, /37\.490/);
    assert.match(songHtml, /href="\/calculadora-ahorro"/);
    assert.match(songHtml, /36\.990/);
    assert.doesNotMatch(songHtml, /34\.990|51\.900\.000/);
    assert.doesNotMatch(songHtml, />https?:\/\//);

    const havalText = contentStrings(brandEditorial.haval.sections ?? []).join('\n');
    const introText = marcasIntroParagraphs().join('\n');
    const marcasSectionsText = contentStrings(marcasSections()).join('\n');
    assert.equal(marcasIntroParagraphs().length, 1);
    assert.match(introText, /10,1 %/);
    assert.match(introText, /\[AutodataAR\]\(https:\/\/www\.autodataar\.com\/nota\/autos-chinos-en-argentina\)/);
    assert.match(introText, /\[BYD\]\(\/marcas\/byd\)/);
    assert.match(introText, /\[BAIC\]\(\/marcas\/baic\)/);
    assert.match(introText, /\[Geely\]\(\/marcas\/geely\)/);
    assert.match(introText, /\[ORA\]\(\/marcas\/ora\)/);
    assert.match(
      introText,
      /\[precios de autos chinos de enero de 2027\]\(\/blog\/precios-autos-chinos-argentina-enero-2027\)/
    );
    assert.doesNotMatch(introText, /45\.360|1\.245|\/marcas\/kaiyi|\/marcas\/jaecoo|\/marcas\/deepal|\/guias\//);
    assert.doesNotMatch(introText, /19 marcas|20 marcas|78 modelos|82 modelos/);
    assert.doesNotMatch(introText, /Notas para|TODO|FIXME|borrador|pendiente/i);
    assert.doesNotMatch(havalText, /US\$|\bUSD\b|\d{2}\.\d{3}/);
    assert.doesNotMatch(introText, /US\$|\bUSD\b|\d{2}\.\d{3}/);
    assert.doesNotMatch(marcasSectionsText, /US\$|\bUSD\b|\d{2}\.\d{3}/);
    assert.match(havalText, /\/marcas\/haval\/jolion/);
    assert.equal(getBrandDescription('haval', 'Haval').includes('US$'), false);
  });

  it('arma /marcas y Haval con enlaces internos que existen', async () => {
    const sections = [...(brandEditorial.haval.sections ?? []), ...marcasSections()];
    assertCopy([...marcasIntroParagraphs(), ...contentStrings(sections)], routes);
    assertCopy(contentStrings(modelEditorial['haval-jolion-2025'].sections ?? []), routes);
    assertCopy(contentStrings(modelEditorial['byd-song-pro-dmi-2025'].sections ?? []), routes);

    const html = renderToStaticMarkup(createElement(ContentSections, { sections: marcasSections() }));
    assert.match(html, /Marcas de autos chinos en Argentina/);
    assert.doesNotMatch(html, /Logos de marcas de autos chinos/);
    assert.match(html, /href="\/marcas\/great-wall"/);
    assert.match(html, /href="\/marcas\/jetour"/);
    assert.match(html, /href="\/marcas\/soueast"/);
    assert.match(html, /href="\/marcas\/omoda"/);
    assert.match(html, /href="\/marcas\/kaiyi"/);
    assert.doesNotMatch(html, /Otras marcas chinas con representación oficial/);
    assert.doesNotMatch(html, /Jaecoo comparte empresa/);
    assert.doesNotMatch(html, /href="\/catalogo"/);
    assert.doesNotMatch(html, /href="\/marcas\/jaecoo"/);

    const haval = await brandMetadata({ params: Promise.resolve({ brand: 'haval' }) });
    assert.equal(haval.title, 'Haval en Argentina: modelos y fichas técnicas');
    assert.equal(haval.description?.toString().includes('US$'), false);
    const chery = await brandMetadata({ params: Promise.resolve({ brand: 'chery' }) });
    assert.equal(chery.title, 'Chery Argentina: Modelos y Ficha Técnica');

    assert.equal(MARCAS_H1, 'Marcas de autos chinos en Argentina: modelos y representantes');
    assert.equal(MARCAS_TITLE, MARCAS_H1);
    assert.equal(marcasMetadata.title, MARCAS_TITLE);
    assert.equal(typeof marcasMetadata.title, 'string');
    assert.equal(String(marcasMetadata.title).includes('|'), false);
    const renderedTitle = pageTitle(MARCAS_TITLE);
    assert.equal(
      renderedTitle,
      'Marcas de autos chinos en Argentina: modelos y representantes | autoschinos.ar'
    );
    const layoutSource = fs.readFileSync(path.join(__dirname, '../src/app/layout.tsx'), 'utf8');
    const titleTemplate = layoutSource.match(/template:\s*`([^`]+)`/)?.[1] ?? '';
    assert.equal(titleTemplate, `%s | \${SITE_NAME}`);
    assert.equal(`%s | ${SITE_NAME}`.replace('%s', String(marcasMetadata.title)), renderedTitle);
    assert.equal(marcasMetadata.openGraph?.title, renderedTitle);
    assert.equal(marcasMetadata.twitter?.title, renderedTitle);
    assert.equal(marcasMetadata.description, MARCAS_DESCRIPTION);
    assert.equal(
      marcasMetadata.description,
      'Qué modelos vende cada marca china en Argentina, quién la representa y a qué grupo pertenece. SUV, pick-ups, utilitarios, híbridos y eléctricos.'
    );
    assert.equal(marcasMetadata.openGraph?.description, MARCAS_DESCRIPTION);
    assert.equal(marcasMetadata.twitter?.description, MARCAS_DESCRIPTION);
    const metaBlob = [
      MARCAS_H1,
      String(marcasMetadata.title),
      String(marcasMetadata.description),
      String(marcasMetadata.openGraph?.title),
      String(marcasMetadata.openGraph?.description),
      String(marcasMetadata.twitter?.title),
      String(marcasMetadata.twitter?.description),
    ].join('\n');
    assert.doesNotMatch(metaBlob, /\blogos\b|\blista\b/i);
  });

  it('actualiza title y description de la home', () => {
    assert.deepEqual(homeMetadata.title, {
      absolute: pageTitle(HOME_TITLE),
    });
    assert.equal(homeMetadata.description, homeDescription());
    assert.equal(
      homeMetadata.openGraph && 'description' in homeMetadata.openGraph
        ? homeMetadata.openGraph.description
        : '',
      homeDescription()
    );
    assert.equal(homeMetadata.twitter?.description, homeDescription());
    assert.equal(pageTitle(HOME_TITLE), 'Autos chinos en Argentina 2027: marcas y precios | autoschinos.ar');
    assert.doesNotMatch(homeDescription(), /US\$|\d{2}\.\d{3}|\d+\s+marcas/);
    const teaser = renderToStaticMarkup(createElement(BlogTeaser, { posts: getPosts() }));
    assert.doesNotMatch(teaser, /US\$|\bUSD\b|\d{2}\.\d{3}/);
    assert.match(teaser, /diciembre 2026/);
  });

  it('la home y /marcas muestran el mismo conteo de marcas publicadas', () => {
    const count = getTotalBrandCount();
    const home = renderToStaticMarkup(
      createElement(FeaturedCatalog, { models: getAllModels() })
    );
    const intro = marcasIntroParagraphs().join('\n');
    assert.match(home, new RegExp(`Explorá modelos de las ${count} marcas`));
    assert.doesNotMatch(intro, /19 marcas|78 modelos/);
    assert.doesNotMatch(String(homeMetadata.description), /\d+\s+marcas/);
    assert.equal(homeMetadata.description, homeDescription());
    assert.equal(count, 32);
    assert.doesNotMatch(home, /16 marcas/);
    assert.doesNotMatch(intro, /16 marcas/);
  });
});

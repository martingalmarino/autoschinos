import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AppRouterContext,
  type AppRouterInstance,
} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import sitemap from '../src/app/sitemap';
import BaratosPage, { metadata as baratosMeta } from '../src/app/autos-chinos-mas-baratos-argentina/page';
import ElectricosPage, { metadata as electricosMeta } from '../src/app/autos-chinos-electricos-argentina/page';
import HibridosPage, { metadata as hibridosMeta } from '../src/app/autos-chinos-hibridos-argentina/page';
import ChicosPage, { metadata as chicosMeta } from '../src/app/autos-chinos-chicos-argentina/page';
import SuvPage, { metadata as suvMeta } from '../src/app/suv-chinos-argentina/page';
import PickupsPage, { metadata as pickupsMeta } from '../src/app/pick-ups-chinas-argentina/page';
import Footer from '../src/components/Footer';
import {
  FOOTER_LANDING_PATHS,
  LANDING_PATHS,
  baratosRows,
  chicosRows,
  electricosRows,
  hibridosHevRows,
  hibridosPhevRows,
  landingCopy,
  landingPriceCell,
  landingView,
  pickupRows,
  suvRows,
} from '../src/lib/landings';
import { getAllModels, isIndexableModel, modelPath } from '../src/lib/models';
import { linkifyParagraph } from '../src/lib/blog-links';
import { staticPageStamp } from '../src/lib/content-dates';

const BANNED = [
  '/marcas/foton/v9',
  '/marcas/mg/mg-4',
  '/marcas/great-wall/wingle-7',
  '/marcas/dongfeng/captain-d',
  '/marcas/haval/jolion',
  '/marcas/deepal',
  '/marcas/jaecoo',
];

const FORBIDDEN_COPY =
  /sin confirmar|a confirmar|pendiente|sin stock|nota interna|cada semana|todos los meses actualiz/i;

const INTERNAL_VISIBLE =
  /cobertura|históric[oa]s?|sin confirmar|a confirmar|pendiente|sin stock/i;

function visibleText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');
}

const router: AppRouterInstance = {
  back() {},
  forward() {},
  refresh() {},
  push() {},
  replace() {},
  prefetch() {},
};

const PAGES = [
  {
    path: '/autos-chinos-mas-baratos-argentina' as const,
    Page: BaratosPage,
    metadata: baratosMeta,
    title: 'Autos chinos más baratos en Argentina 2027: ranking de precios | autoschinos.ar',
    h1: 'Autos chinos más baratos en Argentina',
    description:
      'Ranking de los autos chinos más baratos en Argentina en diciembre de 2026, por precio publicado, con la versión de entrada y enlace a cada ficha.',
  },
  {
    path: '/autos-chinos-electricos-argentina' as const,
    Page: ElectricosPage,
    metadata: electricosMeta,
    title: 'Autos chinos eléctricos en Argentina 2027: modelos y precios | autoschinos.ar',
    h1: 'Autos chinos eléctricos en Argentina',
    description:
      'Autos chinos 100% eléctricos en Argentina, ordenados por precio publicado: autonomía declarada, batería y enlace a la ficha técnica de cada modelo.',
  },
  {
    path: '/autos-chinos-hibridos-argentina' as const,
    Page: HibridosPage,
    metadata: hibridosMeta,
    title: 'Autos chinos híbridos en Argentina 2027: modelos y precios | autoschinos.ar',
    h1: 'Autos chinos híbridos en Argentina',
    description:
      'Autos chinos híbridos en Argentina: autorrecargables (HEV), enchufables (PHEV) y REEV, ordenados por precio de lista, con enlace a la ficha de cada modelo.',
  },
  {
    path: '/autos-chinos-chicos-argentina' as const,
    Page: ChicosPage,
    metadata: chicosMeta,
    title: 'Autos chinos chicos en Argentina 2027: modelos y precios | autoschinos.ar',
    h1: 'Autos chinos chicos en Argentina',
    description:
      'Autos chinos chicos en Argentina: hatchbacks y SUV de hasta 4,35 m de largo, con medidas oficiales, motorización y precio publicado de cada modelo.',
  },
  {
    path: '/suv-chinos-argentina' as const,
    Page: SuvPage,
    metadata: suvMeta,
    title: 'SUV chinos en Argentina 2027: modelos y precios | autoschinos.ar',
    h1: 'SUV chinos en Argentina',
    description:
      'SUV chinos en Argentina: modelos compactos, medianos, de 7 plazas y todoterreno, nafteros, híbridos y eléctricos, con precio de lista y enlace a la ficha.',
  },
  {
    path: '/pick-ups-chinas-argentina' as const,
    Page: PickupsPage,
    metadata: pickupsMeta,
    title: 'Pick-ups chinas en Argentina 2027: modelos y 4x4 | autoschinos.ar',
    h1: 'Pick-ups chinas en Argentina',
    description:
      'Pick-ups chinas en Argentina: modelos diésel, nafteros, híbridos y eléctricos, con cabina, tracción 4x4, carga útil y precio de lista, y enlace a cada ficha.',
  },
];

function renderPage(path: string, Page: () => React.ReactElement) {
  return renderToStaticMarkup(
    createElement(
      AppRouterContext.Provider,
      { value: router },
      createElement(PathnameContext.Provider, { value: path }, createElement(Page))
    )
  );
}

function cardsHtml(html: string): string {
  const start = html.indexOf('Modelos de la lista');
  const end = html.indexOf('uno por uno', start);
  const feminineEnd = html.indexOf('una por una', start);
  const hybridEnd = html.indexOf('Cómo armamos', start);
  const textEnd = end === -1 ? feminineEnd : end;
  const stop = textEnd === -1 ? hybridEnd : textEnd;
  assert.ok(start >= 0 && stop > start);
  return html.slice(start, stop);
}

function hrefs(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1] ?? '');
}

describe('landings del footer', () => {
  it('renderiza cada landing con title, H1, fecha y schema', () => {
    for (const spec of PAGES) {
      const html = renderPage(spec.path, spec.Page);
      assert.deepEqual(spec.metadata.title, { absolute: spec.title });
      assert.equal(spec.metadata.description, spec.description);
      assert.match(html, new RegExp(`<h1[^>]*>${spec.h1}</h1>`));
      assert.equal(spec.h1.includes('2026'), false);
      if (spec.path === '/suv-chinos-argentina' || spec.path === '/pick-ups-chinas-argentina') {
        assert.match(html, /Precios de diciembre de 2026 · Actualizado el 21\/12\/2026/);
      } else {
        assert.match(html, /Precios actualizados al 20\/12\/2026/);
      }
      assert.match(html, /"@type":"CollectionPage"/);
      assert.match(html, /"@type":"ItemList"/);
      assert.match(html, /"@type":"FAQPage"/);
      assert.match(html, /"@type":"BreadcrumbList"/);
      assert.doesNotMatch(html, /"@type":"Product"|"@type":"Offer"/);
      assert.doesNotMatch(html, FORBIDDEN_COPY);
      assert.doesNotMatch(visibleText(html), INTERNAL_VISIBLE);
      assert.doesNotMatch(html, /\bUSD\b|\bARS\b/);
      const copy = landingCopy(spec.path);
      const view = landingView(spec.path);
      const cuales = view.faq.find((item) =>
        /cuáles son|qué autos chinos eléctricos se venden|cuántos suv chinos|qué pick-ups chinas hay/i.test(item.pregunta)
      );
      assert.ok(cuales, spec.path);
      assert.match(html, new RegExp(cuales.pregunta.replace(/[¿?]/g, '\\$&')));
      const expectedCount =
        spec.path === '/autos-chinos-hibridos-argentina' ? view.phev.length : view.rows.length;
      assert.match(cuales.respuesta, new RegExp(String(expectedCount)));
      assert.equal(copy.seo.title, spec.title);
    }
  });

  it('pone Precio de concesionaria en la celda del Dolphin Mini cuando la tabla no tiene columna de tipo', () => {
    const labeled = 'US$ 23.990 · Precio de concesionaria';
    for (const spec of PAGES) {
      const html = renderPage(spec.path, spec.Page);
      const tables = [...html.matchAll(/<table[\s\S]*?<\/table>/g)].map((match) => match[0]).join('\n');
      const dolphinRows = [...tables.matchAll(/<tr\b[\s\S]*?<\/tr>/g)]
        .map((match) => match[0])
        .filter((row) => row.includes('/marcas/byd/dolphin-mini'));
      const view = landingView(spec.path);
      const dolphin = view.rows.find((row) => row.id === 'byd-dolphin-mini-2025');
      if (!dolphin) {
        assert.equal(dolphinRows.length, 0, spec.path);
        continue;
      }
      assert.ok(dolphinRows.length > 0, spec.path);
      const cell = landingPriceCell(dolphin, spec.path);
      if (spec.path === '/autos-chinos-mas-baratos-argentina') {
        assert.equal(cell, 'US$ 23.990');
        for (const row of dolphinRows) {
          assert.match(row, /US\$ 23\.990/);
          assert.match(row, /Precio de concesionaria/);
        }
        continue;
      }
      assert.equal(cell, labeled, spec.path);
      for (const row of dolphinRows) {
        assert.match(row, /US\$ 23\.990 · Precio de concesionaria/);
        assert.doesNotMatch(row, />US\$ 23\.990</);
      }
    }

    const chicos = renderPage('/autos-chinos-chicos-argentina', ChicosPage);
    const chicosTables = [...chicos.matchAll(/<table[\s\S]*?<\/table>/g)].map((match) => match[0]).join('\n');
    assert.match(chicosTables, /US\$ 23\.990 · Precio de concesionaria/);
    const otherChicos = chicosRows().find((row) => row.id !== 'byd-dolphin-mini-2025' && row.priceLabel);
    assert.ok(otherChicos);
    assert.equal(landingPriceCell(otherChicos, '/autos-chinos-chicos-argentina'), otherChicos.priceLabel);

    const electricos = renderPage('/autos-chinos-electricos-argentina', ElectricosPage);
    const electricTables = [...electricos.matchAll(/<table[\s\S]*?<\/table>/g)].map((match) => match[0]).join('\n');
    assert.match(electricTables, /US\$ 23\.990 · Precio de concesionaria/);
  });

  it('muestra precios solo en la tabla y no en las cards', () => {
    for (const spec of PAGES) {
      const html = renderPage(spec.path, spec.Page);
      const cards = cardsHtml(html);
      assert.doesNotMatch(cards, /US\$|\$\s?\d/);
      assert.match(html, /proposal-table/);
      const view = landingView(spec.path);
      for (const row of view.rows) {
        if (row.priceLabel) assert.match(html, new RegExp(row.priceLabel.replace('$', '\\$')));
      }
    }
  });

  it('arma las listas desde las fichas con los criterios pedidos', () => {
    const baratos = baratosRows();
    assert.equal(baratos.length, 10);
    assert.equal(baratos[0]?.id, 'jmev-easy-3-2026');
    assert.equal(baratos[0]?.priceLabel, 'US$ 17.900');
    assert.ok(baratos.every((row) => row.priceAmount != null));
    for (let index = 1; index < baratos.length; index += 1) {
      assert.ok((baratos[index - 1]?.priceAmount ?? 0) <= (baratos[index]?.priceAmount ?? 0));
    }

    const electricos = electricosRows();
    assert.ok(electricos.length > 0);
    assert.ok(electricos.every((row) => /el[eé]ctrico/i.test(row.fuel)));
    assert.ok(electricos.every((row) => !/h[ií]brido|phev|hev|reev|mhev/i.test(row.fuel)));
    assert.equal(electricos.some((row) => row.id === 'jmev-easy-3-2026'), true);
    assert.equal(electricos.some((row) => row.href === '/marcas/jmev/easy-3'), true);

    const hev = hibridosHevRows();
    const phev = hibridosPhevRows();
    assert.ok(hev.every((row) => row.system === 'HEV'));
    assert.equal(hev.some((row) => /mhev/i.test(row.fuel)), false);
    assert.equal(phev.some((row) => /mhev/i.test(row.fuel) && !/phev/i.test(row.fuel)), false);
    const deepal = phev.find((row) => row.id === 'deepal-s05-2026');
    assert.ok(deepal);
    assert.equal(deepal.system, 'PHEV');
    assert.equal(deepal.priceLabel, '');
    assert.equal(deepal.priceAmount, null);
    assert.equal(phev.some((row) => row.id === 'byd-shark-2026'), true);
    assert.equal(phev.some((row) => row.id === 'byd-ti7-2026'), true);
    const leap = phev.filter((row) => row.id === 'leapmotor-b10-2026' || row.id === 'leapmotor-c10-2026');
    assert.equal(leap.length, 2);
    assert.ok(leap.every((row) => row.system === 'REEV'));
    const tiggo7 = phev.find((row) => row.id === 'chery-tiggo-7-pro-2026');
    assert.equal(tiggo7?.priceLabel, 'US$ 38.100');
    const x55 = hev.find((row) => row.id === 'baic-x55-ii-2025');
    assert.equal(x55?.priceLabel, 'US$ 36.900');

    const chicos = chicosRows();
    assert.ok(chicos.length > 0);
    assert.ok(chicos.every((row) => row.lengthMm != null && row.lengthMm <= 4350));
    assert.equal(chicos.some((row) => row.id === 'jmev-easy-3-2026'), true);
    assert.equal(chicos.some((row) => /van|furg|pick-?up|carga/i.test(`${row.body} ${row.name}`)), false);
    for (let index = 1; index < chicos.length; index += 1) {
      assert.ok((chicos[index - 1]?.lengthMm ?? 0) <= (chicos[index]?.lengthMm ?? 0));
    }

    const html = renderPage('/autos-chinos-hibridos-argentina', HibridosPage);
    assert.match(html, /id="hev"/);
    assert.match(html, /id="phev"/);
    assert.equal(phev.find((row) => row.id === 'deepal-s05-2026')?.priceLabel, '');
    assert.doesNotMatch(html, /Deepal S05[\s\S]{0,240}US\$ 33\.990/);
    assert.match(html, /Deepal S05/);

    const suv = suvRows();
    assert.equal(suv.length, 75);
    assert.equal(suv.some((row) => row.id === 'haval-jolion-2025'), false);
    assert.equal(suv.some((row) => row.id === 'geely-emgrand-gs-2025'), false);
    assert.equal(suv.some((row) => row.href === '/marcas/lifan/x70'), false);
    assert.ok(suv.every((row) => /suv|crossover/i.test(row.body)));
    const deepalSuv = suv.find((row) => row.id === 'deepal-s05-2026');
    assert.ok(deepalSuv);
    assert.equal(deepalSuv.priceLabel, '');
    assert.equal(deepalSuv.priceAmount, null);
    const priced = suv.filter((row) => row.priceAmount != null);
    for (let index = 1; index < priced.length; index += 1) {
      assert.ok((priced[index - 1]?.priceAmount ?? 0) <= (priced[index]?.priceAmount ?? 0));
    }
    const suvHtml = renderPage('/suv-chinos-argentina', SuvPage);
    assert.equal(deepalSuv.priceLabel, '');
    assert.doesNotMatch(suvHtml, /Deepal S05[\s\S]{0,240}US\$ 33\.990/);
    assert.match(suvHtml, /<th>Modelo<\/th><th>Precio<\/th><th>Tipo de SUV<\/th>/);
    assert.match(suvHtml, /href="\/autos-chinos-hibridos-argentina"/);
    assert.match(suvHtml, />autos chinos híbridos</);
    assert.match(suvHtml, /href="\/pick-ups-chinas-argentina"/);

    const pickups = pickupRows();
    assert.equal(pickups.length, 19);
    assert.deepEqual(
      pickups.map((row) => row.id),
      [
        'greatwall-poer-elite-2025',
        'chery-himla-2026',
        'jac-t8-2024',
        'greatwall-poer-luxury-2025',
        'byd-shark-2026',
        'dfsk-c31-2025',
        'dfsk-c32-2025',
        'dfsk-ec31-2026',
        'foton-tunland-g7-2025',
        'foton-tunland-v7-2026',
        'jac-t9-2026',
        'jmc-grand-avenue-gl-slx-2026',
        'jmc-grand-avenue-pro-2026',
        'maxus-eterron-9-2026',
        'maxus-t60-ma-2026',
        'maxus-t60-cs-2026',
        'maxus-t60-max-2026',
        'rely-r8-2026',
        'shineray-t32-2026',
      ]
    );
    assert.equal(pickups.find((row) => row.id === 'jac-t8-2024')?.priceLabel, 'US$ 37.900');
    assert.equal(pickups.some((row) => row.id === 'greatwall-wingle-7-2025'), false);
    assert.equal(pickups.some((row) => /aumark|wonder|actis|md201|gratour|mamut/i.test(row.id)), false);
    const pickupHtml = renderPage('/pick-ups-chinas-argentina', PickupsPage);
    assert.match(pickupHtml, /<th>Modelo<\/th><th>Precio<\/th><th>Tipo<\/th>/);
    assert.match(pickupHtml, /pick-ups, o camionetas con caja de carga/);
    assert.match(pickupHtml, /¿Qué camionetas chinas pick-up hay en Argentina\?/);
    assert.equal((pickupHtml.match(/camionetas/gi) ?? []).length, 3);
    assert.match(pickupHtml, /comparativa de pick-ups medianas diésel/);
    assert.doesNotMatch(pickupHtml, /href="\/blog\/pick-ups-chinas-argentina-comparativa"/);
    const previousBlogAsOf = process.env.BLOG_AS_OF;
    process.env.BLOG_AS_OF = '2026-12-21T10:00:00-03:00';
    try {
      const pickupHtmlPublished = renderPage('/pick-ups-chinas-argentina', PickupsPage);
      assert.match(
        pickupHtmlPublished,
        /<a\b[^>]*href="\/blog\/pick-ups-chinas-argentina-comparativa"[^>]*>comparativa de pick-ups medianas diésel<\/a>/
      );
      assert.doesNotMatch(
        pickupHtmlPublished,
        /<a\b[^>]*href="\/blog\/pick-ups-chinas-argentina-comparativa"[^>]*rel="[^"]*nofollow/
      );
      assert.match(
        pickupHtmlPublished,
        /La comparación de motor, caja, tracción y carga de ese grupo está en la <a\b[^>]*href="\/blog\/pick-ups-chinas-argentina-comparativa"/
      );
    } finally {
      if (previousBlogAsOf == null) delete process.env.BLOG_AS_OF;
      else process.env.BLOG_AS_OF = previousBlogAsOf;
    }
    assert.match(pickupHtml, /href="\/suv-chinos-argentina"/);
    for (const row of pickups) {
      assert.ok(row.pickupKind, `${row.id} sin Tipo`);
    }
    assert.equal(pickups.find((row) => row.id === 'maxus-t60-cs-2026')?.cabin, 'Simple');
    assert.equal(pickups.find((row) => row.id === 'maxus-t60-cs-2026')?.pickupKind, 'Mediana');
    for (const id of [
      'jmc-grand-avenue-gl-slx-2026',
      'jmc-grand-avenue-pro-2026',
      'maxus-eterron-9-2026',
      'maxus-t60-ma-2026',
      'maxus-t60-cs-2026',
      'maxus-t60-max-2026',
    ]) {
      assert.equal(pickups.find((row) => row.id === id)?.pickupKind, 'Mediana', id);
    }
    const pickupSources = [
      'https://jmcargentina.com.ar/index.php/vehiculos/jmc-grand-avenue-gl-slx',
      'https://jmcargentina.com.ar/index.php/vehiculos/jmc-grand-avenue-pro',
      'https://maxus.com.ar/documents/t60ma_maxus_expoagro_mar25.pdf',
      'https://maxus.com.ar/documents/Maxus_FT_T60_JUL27.pdf',
      'https://maxus.com.ar/documents/Maxus_FT_T60Max_OCT25.pdf',
      'https://maxus.com.ar/documents/Maxus_FT_eTerron9_OCT25.pdf',
    ];
    for (const href of pickupSources) {
      assert.match(
        pickupHtml,
        new RegExp(`<a\\b[^>]*href="${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*rel="[^"]*nofollow`)
      );
    }
    assert.match(pickupHtml, /<details(?![^>]*\sopen)[^>]*>[\s\S]*Fuentes \(/);
    const suvSources = [
      'https://gacmotorargentina.com/modelos/emzoom',
      'https://gacmotorargentina.com/modelos/emkoo',
      'https://gacmotorargentina.com/modelos/gs4',
      'https://gacmotorargentina.com/modelos/aion-v',
      'https://gacmotorargentina.com/modelos/gs8',
      'https://gacmotorargentina.com/modelos/s7',
      'https://forthing.com.ar/wp-content/uploads/2025/10/Ficha-Tecnica-T5-EVO.pdf',
      'https://forthing.com.ar/modelos/t5-evo/',
      'https://forthing.com.ar/wp-content/uploads/2025/10/Ficha-tecnica-T5-HEV.pdf',
      'https://forthing.com.ar/modelos/t5-hev/',
      'https://forthing.com.ar/wp-content/uploads/2025/10/ficha-tecnica-t5mt.pdf',
      'https://forthing.com.ar/modelos/t5-mt/',
      'https://forthing.com.ar/wp-content/uploads/2026/09/FICHA-TECNICA-FRIDAY-REEV.pdf',
      'https://forthing.com.ar/friday/',
      'https://arcfox.com.ar/especificaciones-tecnicas-arcfox-t5/',
      'https://maxus.com.ar/documents/d90_maxus_expoagro_mar25.pdf',
    ];
    for (const href of suvSources) {
      assert.match(
        suvHtml,
        new RegExp(`<a\\b[^>]*href="${href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*rel="[^"]*nofollow`)
      );
    }
    assert.match(suvHtml, /<details(?![^>]*\sopen)[^>]*>[\s\S]*Fuentes \(/);
  });

  it('no enlaza fichas prohibidas ni páginas no indexables', () => {
    const models = getAllModels();
    const indexable = new Set(models.filter(isIndexableModel).map((model) => modelPath(model)));
    for (const spec of PAGES) {
      const html = renderPage(spec.path, spec.Page);
      const links = hrefs(html);
      for (const banned of BANNED) {
        assert.equal(
          links.some((href) => href === banned || href.startsWith(`${banned}/`) || href.startsWith(`${banned}#`)),
          false,
          `${spec.path} ${banned}`
        );
      }
      assert.doesNotMatch(html, /\/marcas\/jaecoo|\/marcas\/deepal/);
      for (const href of links) {
        if (!href.startsWith('/marcas/')) continue;
        const path = href.split('#')[0] ?? href;
        if (path.split('/').filter(Boolean).length < 3) continue;
        assert.equal(indexable.has(path), true, `${spec.path} ${path}`);
      }
      const view = landingView(spec.path);
      const texts = [
        view.intro,
        view.copy.metodologia.texto,
        ...view.faq.map((item) => item.respuesta),
        ...Object.values(view.copy.textos),
      ];
      for (const text of texts) {
        assert.doesNotMatch(text, /https?:\/\/(?:www\.)?autoschinos\.ar/);
        for (const part of linkifyParagraph(text)) {
          if (part.kind === 'internal') {
            assert.equal(part.href.includes('nofollow'), false);
            for (const banned of BANNED) {
              assert.equal(part.href === banned || part.href.startsWith(`${banned}/`), false, part.href);
            }
          }
        }
      }
    }
  });

  it('muestra en la card el mismo combustible que la tabla', () => {
    for (const spec of PAGES) {
      const html = renderPage(spec.path, spec.Page);
      const view = landingView(spec.path);
      const cards = cardsHtml(html);
      for (const [index, row] of view.rows.entries()) {
        const card = view.cards[index];
        assert.ok(card, row.id);
        const tableFuel =
          spec.path === '/autos-chinos-hibridos-argentina' ? row.system : row.fuel;
        const cardFuel = (card.detalle ?? '').split(' · ')[0] ?? '';
        assert.equal(cardFuel, tableFuel, `${spec.path} ${row.id}`);
        assert.match(cards, new RegExp(tableFuel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      }
      if (spec.path === '/autos-chinos-hibridos-argentina') {
        const x55 = view.cards.find((card) => card.id === 'baic-x55-ii-2025');
        assert.ok(x55);
        assert.match(x55.detalle ?? '', /^HEV\b/);
        assert.doesNotMatch(x55.detalle ?? '', /Nafta/);
        assert.match(html, /<td>HEV<\/td>/);
      }
    }
  });

  it('pone el precio junto al modelo y acorta fuente y tipo en baratos', () => {
    const html = renderPage('/autos-chinos-mas-baratos-argentina', BaratosPage);
    const desktop = html.slice(html.indexOf('hidden lg:block'));
    const header = desktop.slice(desktop.indexOf('<thead>'), desktop.indexOf('</thead>'));
    assert.match(header, /<th>#<\/th><th>Modelo<\/th><th>Precio<\/th><th>Versión de entrada<\/th>/);

    const electricos = renderPage('/autos-chinos-electricos-argentina', ElectricosPage);
    const electricHeader = electricos.slice(electricos.indexOf('hidden lg:block'));
    assert.match(
      electricHeader.slice(electricHeader.indexOf('<thead>'), electricHeader.indexOf('</thead>')),
      /<th>Modelo<\/th><th>Precio<\/th><th>Versión de entrada<\/th>/
    );

    const hibridos = renderPage('/autos-chinos-hibridos-argentina', HibridosPage);
    const hybridDesktop = hibridos.slice(hibridos.indexOf('hidden lg:block'));
    assert.match(
      hybridDesktop.slice(hybridDesktop.indexOf('<thead>'), hybridDesktop.indexOf('</thead>')),
      /<th>Modelo<\/th><th>Precio<\/th><th>Tipo de sistema<\/th>/
    );

    const chicos = renderPage('/autos-chinos-chicos-argentina', ChicosPage);
    const chicosDesktop = chicos.slice(chicos.indexOf('hidden lg:block'));
    assert.match(
      chicosDesktop.slice(chicosDesktop.indexOf('<thead>'), chicosDesktop.indexOf('</thead>')),
      /<th>Modelo<\/th><th>Largo × ancho × alto<\/th>/
    );

    const rows = baratosRows();
    const expected = [
      ['jmev-easy-3-2026', 'Sugerido', 'JMEV Argentina'],
      ['mg-3-2025', 'Publicado por la marca', 'MG Motor Argentina'],
      ['kaiyi-x3-2026', 'Publicado por la marca', 'Kaiyi Argentina'],
      ['chery-tiggo-2-pro-2025', 'Lista', 'Lista Chery N°16'],
      ['mg-3-hybrid-2026', 'Publicado por la marca', 'MG Motor Argentina'],
      ['jac-s2-2025', 'Sugerido', 'JAC Motors Argentina'],
      ['byd-dolphin-mini-2025', 'Precio de concesionaria', 'BYD ArgenDreams'],
      ['mg-zs-2025', 'Publicado por la marca', 'MG Motor Argentina'],
      ['dongfeng-box-430-2026', 'Publicado por la marca', 'Dongfeng Argentina · válido hasta el 31/12/2026'],
      ['baic-u5-plus-2025', 'Lista', 'Autocosmos'],
    ] as const;
    assert.equal(rows.length, expected.length);
    for (const [id, kind, source] of expected) {
      const row = rows.find((item) => item.id === id);
      assert.ok(row, id);
      assert.equal(row.priceKind, kind, id);
      assert.equal(row.priceNote, source, id);
      assert.match(html, new RegExp(row.priceDetail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    }
    assert.match(html, /Consultado el 16 de diciembre de 2026/);
    assert.match(html, /Consultado el 19 de diciembre de 2026/);
    assert.match(html, /Consultado el 20 de diciembre de 2026/);
    assert.match(html, /Consultado el 18 de diciembre de 2026/);
    assert.match(html, /Lista del 4 de diciembre de 2026/);
    assert.match(html, /Lista pública Chery Argentina N°16/);
    assert.match(html, /Legales de modelos Dongfeng Argentina/);
    const tables = [...html.matchAll(/<table[\s\S]*?<\/table>/g)].map((match) => match[0]).join('\n');
    assert.doesNotMatch(tables, /Precio sugerido|Precio de lista|Precio de concesionaria oficial|Precio publicado por la marca/);
    assert.match(tables, />Sugerido</);
    assert.match(tables, />Lista</);
    assert.match(tables, />Precio de concesionaria</);
    assert.match(tables, />Publicado por la marca</);
  });

  it('formatea la autonomía eléctrica en km y con la norma entre paréntesis', () => {
    const electricos = electricosRows();
    const dolphin = electricos.find((row) => row.id === 'byd-dolphin-mini-2025');
    assert.equal(dolphin?.autonomy, '280 km (NEDC)');
    assert.equal(dolphin?.battery, '30,08 kWh');
    for (const row of electricos) {
      assert.doesNotMatch(row.autonomy, /kWh/i, row.id);
      if (!row.autonomy) continue;
      if (/\b(?:NEDC|WLTP|WLTC|CLTC|LEV)\b/i.test(row.autonomy)) {
        assert.match(row.autonomy, /\d[\d.]* km(?: combinados)? \((?:NEDC|WLTP|WLTC|CLTC|LEV)\)/, row.id);
        assert.doesNotMatch(row.autonomy, /\d+\s*km\s+(?:NEDC|WLTP|WLTC|CLTC|LEV)\b/, row.id);
      } else {
        assert.match(row.autonomy, /\d[\d.]* km\b/, row.id);
      }
    }
    const html = renderPage('/autos-chinos-electricos-argentina', ElectricosPage);
    assert.match(html, /280 km \(NEDC\)/);
    assert.doesNotMatch(html, /30,08 kWh y 280 km NEDC/);
  });

  it('suma las landings al sitemap, el footer y el lastmod del JSON', () => {
    const urls = sitemap().map((item) => item.url);
    const footer = renderToStaticMarkup(createElement(Footer));
    assert.match(footer, /Guías de autos chinos/);
    assert.match(footer, /Sitios relacionados/);
    for (const path of LANDING_PATHS) {
      const item = sitemap().find((entry) => entry.url.endsWith(path));
      assert.ok(item, path);
      assert.equal(item.changeFrequency, 'monthly');
      assert.equal(item.priority, 0.85);
      assert.equal(new Date(item.lastModified || 0).toISOString(), staticPageStamp(path).at.toISOString());
      assert.equal(urls.filter((url) => url.endsWith(path)).length, 1);
    }
    for (const path of FOOTER_LANDING_PATHS) {
      assert.match(footer, new RegExp(`href="${path}"`));
    }
    assert.match(footer, />Autos chinos más baratos</);
    assert.match(footer, />Autos chinos chicos</);
    assert.match(footer, />Autos chinos eléctricos</);
    assert.match(footer, />Autos chinos híbridos</);
    assert.match(footer, />SUV chinos en Argentina</);
    assert.match(footer, />Pick-ups chinas en Argentina</);
    assert.match(
      footer,
      /<a\b[^>]*href="\/suv-chinos-argentina"[^>]*>SUV chinos en Argentina<\/a>/
    );
    assert.match(
      footer,
      /<a\b[^>]*href="\/pick-ups-chinas-argentina"[^>]*>Pick-ups chinas en Argentina<\/a>/
    );
    assert.doesNotMatch(
      footer,
      /<a\b[^>]*href="\/suv-chinos-argentina"[^>]*rel="[^"]*nofollow/
    );
    assert.doesNotMatch(
      footer,
      /<a\b[^>]*href="\/pick-ups-chinas-argentina"[^>]*rel="[^"]*nofollow/
    );
  });

  it('cada modelo de una landing de segmento tiene párrafo uno por uno', () => {
    const segments = [
      {
        path: '/suv-chinos-argentina' as const,
        Page: SuvPage,
        rows: suvRows(),
        heading: 'uno por uno',
      },
      {
        path: '/pick-ups-chinas-argentina' as const,
        Page: PickupsPage,
        rows: pickupRows(),
        heading: 'una por una',
      },
    ];
    for (const segment of segments) {
      const copy = landingCopy(segment.path);
      assert.equal(
        Object.keys(copy.textos).length,
        segment.rows.length,
        `${segment.path} párrafos ${Object.keys(copy.textos).length} modelos ${segment.rows.length}`
      );
      const html = renderPage(segment.path, segment.Page);
      const start = html.indexOf(segment.heading);
      assert.ok(start >= 0, segment.path);
      const section = html.slice(start);
      for (const row of segment.rows) {
        const texto = copy.textos[row.id];
        assert.ok(texto?.trim(), `${segment.path} ${row.id} sin párrafo`);
        const links = [...texto.matchAll(/\[[^\]]+\]\((\/marcas\/[^)]+)\)/g)].map((match) => match[1]);
        assert.equal(links.length, 1, `${segment.path} ${row.id} enlaces ${links.length}`);
        assert.equal(links[0], row.href, `${segment.path} ${row.id}`);
        assert.match(section, new RegExp(`href="${row.href}"`));
      }
    }
  });
});

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AppRouterContext,
  type AppRouterInstance,
} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import sitemap from '../src/app/sitemap';
import PatentamientosPage, { metadata } from '../src/app/patentamientos-autos-chinos/page';
import Footer from '../src/components/Footer';
import {
  acumular,
  agruparModelo,
  contarMes,
  enAlcance,
  esMarcaChina,
  parseCsv,
} from '../src/lib/patentamientos-conteo';
import {
  ENLACES_PERMITIDOS,
  PATENTAMIENTOS_DESCRIPTION,
  PATENTAMIENTOS_H1,
  PATENTAMIENTOS_TITLE,
  faqPatentamientos,
  loadPatentamientos,
} from '../src/lib/patentamientos';
import { STATIC_PAGE_SOURCES } from '../src/lib/page-sources';

const fixture = fs.readFileSync(
  path.join(process.cwd(), 'tests/fixtures/patentamientos-muestra.csv'),
  'utf8'
);

const router: AppRouterInstance = {
  back() {},
  forward() {},
  refresh() {},
  push() {},
  replace() {},
  prefetch() {},
};

function renderPage() {
  return renderToStaticMarkup(
    createElement(
      AppRouterContext.Provider,
      { value: router },
      createElement(
        PathnameContext.Provider,
        { value: '/patentamientos-autos-chinos' },
        createElement(PatentamientosPage)
      )
    )
  );
}

describe('conteo de patentamientos DNRPA', () => {
  it('cuenta filas, aplica el recorte y agrupa versiones', () => {
    const filas = parseCsv(fixture);
    assert.equal(filas.length, 18);
    const mes = contarMes('2026-11', filas);
    assert.equal(mes.denominador, 15);
    assert.equal(mes.chinos, 7);
    assert.equal(mes.autos, 4);
    assert.equal(mes.comercialesLivianos, 3);
    assert.equal(mes.marcas.find((item) => item.clave === 'BYD')?.unidades, 2);
    assert.equal(mes.marcas.find((item) => item.clave === 'CHERY')?.unidades, 2);
    assert.equal(mes.modelos.find((item) => item.clave === 'CHERY|TIGGO 7 PRO')?.unidades, 2);
    assert.equal(mes.modelos.find((item) => item.clave === 'BYD|ATTO 2')?.unidades, 2);
    assert.equal(esMarcaChina(' rely '), true);
    assert.equal(esMarcaChina('VOLVO'), false);
    assert.equal(enAlcance('CAMION'), false);
    assert.equal(enAlcance('PICK-UP'), true);
    assert.equal(enAlcance('FURGONETA'), true);
    assert.equal(enAlcance('COUPE'), true);
    assert.equal(enAlcance('COUPE ROADSTER'), true);
    assert.equal(enAlcance('MICROCOUPE'), true);
    assert.equal(enAlcance('COUPE CONVERTIBLE'), true);
    assert.equal(enAlcance('COUPE SEDAN 2 PUERTAS'), true);
    assert.equal(enAlcance('COUPE SPORT'), true);
    assert.equal(enAlcance('CHASIS CON CABINA'), false);
    assert.deepEqual(agruparModelo('CHERY', 'TIGGO 7 PRO HYBRID 1.5T PHEV PREMIUM'), {
      clave: 'CHERY|TIGGO 7 PRO',
      nombre: 'Chery Tiggo 7 Pro',
    });
    const ytd = acumular([mes, mes]);
    assert.equal(ytd.chinos, 14);
    assert.equal(ytd.denominador, 30);
  });
});

describe('página de patentamientos', () => {
  it('publica título, H1, JSON, FAQ y schema sin precios', () => {
    const data = loadPatentamientos();
    assert.equal(metadata.title && typeof metadata.title === 'object' && 'absolute' in metadata.title
      ? metadata.title.absolute
      : '', PATENTAMIENTOS_TITLE);
    assert.equal(metadata.description, PATENTAMIENTOS_DESCRIPTION);
    assert.equal(PATENTAMIENTOS_TITLE.length, 57);
    assert.equal(PATENTAMIENTOS_DESCRIPTION.length, 153);

    const html = renderPage();
    const pageHtml = html.replace(/<footer[\s\S]*<\/footer>/, '');
    assert.match(html, new RegExp(PATENTAMIENTOS_H1));
    assert.match(html, /Marcas chinas con más patentamientos en /);
    assert.match(html, /Modelos chinos más patentados en /);
    assert.match(html, /Patentamientos de autos chinos por provincia/);
    assert.match(html, /Evolución mensual de los patentamientos de autos chinos en /);
    assert.match(html, /Metodología/);
    assert.match(html, /Preguntas frecuentes/);
    assert.match(html, /¿Qué son los patentamientos\?/);
    assert.match(html, /Creative Commons Atribución 4.0/);
    assert.equal((html.match(/datos\.jus\.gob\.ar/g) || []).length >= 1, true);
    assert.doesNotMatch(
      html,
      /datos\.jus\.gob\.ar, bajo licencia[\s\S]{0,80}datos\.jus\.gob\.ar/
    );
    assert.match(html, /"@type":"Dataset"/);
    assert.match(html, /"@type":"FAQPage"/);
    assert.match(html, /"@type":"BreadcrumbList"/);
    assert.match(html, /rel="nofollow"/);
    assert.doesNotMatch(html, /US\$|sin confirmar/i);
    assert.doesNotMatch(html, /\/marcas\/mg\/mg-4|\/marcas\/deepal|\/marcas\/jaecoo|wingle-7|captain-d|\/marcas\/foton\/v9/);
    assert.match(html, /4\.376/);
    assert.match(html, /36\.461/);
    assert.match(html, /12,0 %/);
    assert.equal(data.acumulado.denominador, 486561);
    assert.equal(data.meses.find((item) => item.mes === '2026-01')?.denominador, 62646);
    assert.equal(data.meses.find((item) => item.mes === '2026-02')?.denominador, 39149);
    assert.equal(data.meses.find((item) => item.mes === '2026-03')?.denominador, 46217);
    assert.equal(data.meses.find((item) => item.mes === '2026-04')?.denominador, 44278);
    assert.match(html, /486\.561/);

    const hrefs = [...pageHtml.matchAll(/href="(\/[^"]*)"/g)].map((match) => match[1]);
    for (const href of hrefs) {
      if (href.startsWith('/marcas') || href === '/catalogo' || href.startsWith('/blog/')) {
        if (href === '/patentamientos-autos-chinos') continue;
        assert.equal(
          ENLACES_PERMITIDOS.has(href) || href === '/marcas' || href.startsWith('/blog/precios-'),
          true,
          href
        );
      }
    }

    const faq = faqPatentamientos(data);
    assert.equal(faq.length, 6);
    for (const item of faq) {
      assert.match(html, new RegExp(item.question.replace(/[¿?]/g, '\\$&')));
    }
  });

  it('suma el enlace del footer, el sitemap y las fuentes de lastmod', () => {
    const footer = renderToStaticMarkup(createElement(Footer));
    assert.match(footer, /href="\/patentamientos-autos-chinos"/);
    assert.match(footer, />Patentamientos de autos chinos por marca</);
    const ahorro = footer.indexOf('Calculadora de ahorro con eléctricos e híbridos');
    const patentamientos = footer.indexOf('Patentamientos de autos chinos por marca');
    const carga = footer.indexOf('Tiempo de carga de un auto eléctrico');
    assert.ok(ahorro >= 0 && patentamientos > ahorro && carga > patentamientos);

    const item = sitemap().find((entry) => entry.url.endsWith('/patentamientos-autos-chinos'));
    assert.ok(item);
    assert.deepEqual(
      [...STATIC_PAGE_SOURCES['/patentamientos-autos-chinos']],
      ['src/app/patentamientos-autos-chinos/page.tsx', 'src/data/patentamientos-chinos.json']
    );
  });
});

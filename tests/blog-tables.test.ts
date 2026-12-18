import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DataTable } from '../src/components/blog-proposal/Blocks';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import { getAllPosts, type BlogPost, type BlogTableBlock } from '../src/lib/blog';
import { presentArticle } from '../src/lib/blog-proposal';
import { tableCellTone } from '../src/lib/blog-table';
import { listedPrices } from '../src/lib/price-agreement';

const CONSUMO = 'consumo-autos-chinos-hibridos-argentina';
const GEELY = 'geely-icon-ex5-argentina';
const JAC = 'jac-s2-vs-chery-tiggo-2-pro';

function bySlug(slug: string): BlogPost {
  const found = getAllPosts().find((item) => item.slug === slug);
  assert.ok(found, slug);
  return found;
}

function tablesOf(post: BlogPost): BlogTableBlock[] {
  return post.sections.flatMap((section) => section.blocks).filter((block) => block.type === 'table');
}

function articleHtml(post: BlogPost): string {
  return renderToStaticMarkup(
    createElement(ProposalArticleBody, { view: presentArticle(post), path: `/blog/${post.slug}` })
  );
}

describe('tono de las celdas', () => {
  it('deja en una línea precio, fecha y versión corta, y envuelve el texto largo', () => {
    assert.equal(tableCellTone('Precio', 'US$ 21.900'), 'nowrap');
    assert.equal(tableCellTone('Precio (US$)', '28.700'), 'nowrap');
    assert.equal(tableCellTone('Vigencia', '17/12/2026'), 'nowrap');
    assert.equal(tableCellTone('Versión', '1.5L Luxury'), 'nowrap');
    assert.equal(tableCellTone('Modelo', 'New MG 3'), 'nowrap');
    assert.equal(tableCellTone('Modelo'), 'nowrap');
    assert.equal(
      tableCellTone('Tipo de precio', 'Sugerido por JAC a su red de concesionarios'),
      'text'
    );
    assert.equal(tableCellTone('Revisiones impares: 10.000, 30.000 km… (en pesos)'), 'text');
  });
});

describe('tablas del blog', () => {
  it('distingue comparaciones de fichas y listados sin duplicar los datos en móvil', () => {
    const cases = [
      ['compare', ['Dato', 'MG 3 Hybrid', 'New MG 3']],
      ['compare', ['Rubro', 'BYD', 'Haval']],
      ['compare', ['Equipamiento', 'Haval', 'Chery']],
      ['compact', ['Modelo', 'Autonomía', 'Ciclo']],
      ['compact', ['Dato', 'Geely ICON']],
      ['wide', ['Modelo', 'Versión', 'Precio', 'Tipo de precio']],
    ] as const;
    for (const [layout, headers] of cases) {
      const html = renderToStaticMarkup(createElement(DataTable, {
        block: { type: 'table', headers: [...headers], rows: [headers.map((_, i) => 'Celda ' + i)] },
      }));
      assert.ok(html.includes('data-layout="' + layout + '"'));
      assert.equal(html.match(/scope="row"/g)?.length, 1);
      assert.equal(html.match(/scope="col"/g)?.length, headers.length);
      assert.equal(html.match(/Celda /g)?.length, headers.length);
    }
  });

  it('no deja una columna Moneda ni escribe USD o ARS', () => {
    const posts = getAllPosts().filter((post) => tablesOf(post).length > 0);
    assert.ok(posts.length >= 16);
    for (const post of posts) {
      for (const table of tablesOf(post)) {
        assert.equal(
          table.headers.some((header) => header.trim().toLowerCase() === 'moneda'),
          false,
          `${post.slug} ${table.caption || table.headers.join('|')}`
        );
        for (const row of table.rows) {
          assert.equal(row.length, table.headers.length, post.slug);
          for (const cell of row) {
            assert.doesNotMatch(cell, /\bUSD\b|\bARS\b/, `${post.slug} ${cell}`);
          }
        }
      }
    }
  });

  it('fusiona moneda y precio del híbrido y acorta la vigencia sin perder importes', () => {
    const post = bySlug(CONSUMO);
    const prices = tablesOf(post).find((table) => table.caption === 'Precios del híbrido y del naftero de cada modelo');
    assert.ok(prices);
    assert.deepEqual(prices.headers, ['Modelo', 'Versión', 'Motorización', 'Precio', 'Tipo de precio', 'Vigencia']);
    assert.deepEqual(
      prices.rows.map((row) => row[3]),
      [
        'US$ 21.900',
        'US$ 23.500',
        'US$ 25.900',
        'US$ 24.900',
        'US$ 27.500',
        'US$ 29.900',
        'US$ 29.200',
        'US$ 32.500',
      ]
    );
    assert.deepEqual(
      prices.rows.map((row) => row[5]),
      [
        '17/12/2026',
        '17/12/2026',
        '17/12/2026',
        '17/12/2026',
        '17/12/2026',
        '17/12/2026',
        'Lista N°16 del 4/12/2026',
        'Lista N°16 del 4/12/2026',
      ]
    );
    assert.match(prices.note || '', /consultado el 17\/12\/2026/);
    assert.match(prices.note || '', /lista de precios N°16 del 4\/12\/2026/);

    const diff = tablesOf(post).find((table) => table.caption === 'Diferencia de precio entre el híbrido y el naftero');
    assert.ok(diff);
    assert.deepEqual(diff.headers, ['Modelo', 'Híbrido', 'Naftero', 'Diferencia', 'Vigencia']);
    assert.deepEqual(diff.rows[0], ['MG 3', 'US$ 23.500', 'US$ 21.900', 'US$ 1.600', 'Diciembre de 2026']);
    assert.equal(diff.rows[2]?.[3], 'US$ 3.300');

    const listed = listedPrices(post).map((row) => [row.model, row.version, row.amount]);
    assert.deepEqual(listed, [
      ['New MG 3', '1.5L Luxury', 21900],
      ['MG 3 Hybrid', '1.5L HEV Comfort', 23500],
      ['MG 3 Hybrid', '1.5L HEV Luxury', 25900],
      ['New MG ZS', '1.5T Comfort', 24900],
      ['MG ZS Hybrid', '1.5L AT Comfort', 27500],
      ['MG ZS Hybrid', '1.5L AT Luxury', 29900],
      ['Chery Tiggo 4 Pro', '1.5T CVT Luxury FL', 29200],
      ['Chery Tiggo 4 Hybrid', '1.5L DHT HEV Premium', 32500],
    ]);
  });

  it('acorta la vigencia de Geely y JAC y deja la fecha en la nota', () => {
    const geely = tablesOf(bySlug(GEELY)).find((table) => table.headers.includes('Vigencia'));
    assert.ok(geely);
    assert.deepEqual(
      geely.rows.map((row) => row.at(-1)),
      ['17/12/2026', '17/12/2026']
    );
    assert.match(geely.note || '', /consultados el 17\/12\/2026/);
    assert.equal(geely.rows[0]?.[3], '30.800');
    assert.equal(geely.rows[1]?.[3], '34.800');

    const jac = tablesOf(bySlug(JAC)).find((table) => table.headers.includes('Vigencia'));
    assert.ok(jac);
    assert.equal(jac.rows[0]?.at(-1), '17/12/2026');
    assert.equal(jac.rows[1]?.at(-1), '17/12/2026');
    assert.equal(jac.rows[2]?.at(-1), 'Lista N°16, desde el 04/12/2026');
    assert.match(jac.note || '', /consultado el 17 de diciembre de 2026/);
    assert.match(jac.note || '', /N°16/);
  });

  it('renderiza scroll horizontal, nowrap en el precio y corte en espacios para el texto largo', () => {
    const html = renderToStaticMarkup(
      createElement(DataTable, {
        block: {
          type: 'table',
          caption: 'Precios de ejemplo',
          headers: ['Modelo', 'Precio', 'Tipo de precio'],
          rows: [['New MG 3', 'US$ 21.900', 'Sugerido por JAC a su red de concesionarios']],
          note: 'Consultado el 17/12/2026.',
        },
      })
    );
    assert.match(html, /overflow-x-auto/);
    assert.match(html, /role="region"/);
    assert.match(html, /aria-label="Precios de ejemplo"/);
    assert.match(html, /class="[^"]*is-nowrap[^"]*is-price[^"]*"[^>]*>US\$ 21\.900</);
    assert.match(html, /class="proposal-table-text"/);
    assert.match(html, /data-label="Precio"/);
    assert.doesNotMatch(html, /display:\s*block/);

    const article = articleHtml(bySlug(CONSUMO));
    assert.match(article, /US\$ 21\.900/);
    assert.match(article, /overflow-x-auto/);
    assert.match(article, /class="[^"]*is-nowrap[^"]*"[^>]*>New MG 3</);
    assert.doesNotMatch(article, />Moneda</);

    const css = fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8');
    assert.match(css, /#f9fafb/);
    assert.match(css, /overflow-wrap:\s*normal/);
    assert.doesNotMatch(css, /content:\s*attr\(data-label\)/);
    assert.match(
      fs.readFileSync(path.join(process.cwd(), 'src/data/blog/FORMATO.md'), 'utf8'),
      /Deslizá hacia el costado para ver toda la tabla/
    );
  });
});

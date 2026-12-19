import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import sharp from 'sharp';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import FeaturedCatalog from '../src/components/FeaturedCatalog';
import Hero from '../src/components/Hero';
import {
  editorialIssues,
  FALLBACK_SLIDE_IDS,
  loadHomeEditorial,
  orderHomeFeatured,
  parseHomeEditorial,
  selectHomeSlides,
  type HomeEditorial,
} from '../src/lib/home-destacados';
import { toListingCards } from '../src/lib/listing-card';
import { getAllModels, modelPath, publishedModels } from '../src/lib/models';

const FILE = new URL('../src/data/editorial/home-destacados.json', import.meta.url);
const SLIDER = [
  'chery-tiggo-7-pro-2026',
  'byd-dolphin-mini-2025',
  'byd-atto-2-dm-i-2026',
  'byd-song-pro-dmi-2025',
  'baic-bj30-2025',
  'byd-yuan-pro-2025',
];
const DESTACADOS = [
  'chery-tiggo-4-pro-2025',
  'byd-seal-5-dm-i-2026',
  'dongfeng-van-312-2025',
  'haval-h6-hev-2025',
  'byd-seal-u-dm-i-2026',
  'dongfeng-captain-w412-2025',
  'baic-eu5-2025',
  'byd-shark-2026',
  'baic-bj60-2025',
  'ora-3-2025',
  'changan-cs55-plus-2026',
  'jac-t8-2024',
];
const EXCLUIDOS = [
  'haval-jolion-2025',
  'foton-gratour-t3-cd-2025',
  'foton-v9-2025',
  'mg-4-2025',
  'greatwall-wingle-7-2025',
  'dongfeng-captain-d-2025',
];

function editorial(): HomeEditorial {
  const loaded = loadHomeEditorial(FILE.pathname);
  assert.ok(loaded);
  return loaded;
}

describe('criterio mensual de la home', () => {
  it('rechaza slugs inexistentes, noindex o repetidos', () => {
    const models = getAllModels();
    const current = editorial();
    assert.deepEqual(editorialIssues(current, models), []);
    assert.deepEqual(current.slider.map((item) => item.slug), SLIDER);
    assert.deepEqual(current.destacados.map((item) => item.slug), DESTACADOS);
    assert.deepEqual(current.excluidos.map((item) => item.slug), EXCLUIDOS);
    for (const slug of EXCLUIDOS) {
      assert.equal(SLIDER.includes(slug), false, slug);
      assert.equal(DESTACADOS.includes(slug), false, slug);
    }

    const broken: HomeEditorial = {
      ...current,
      slider: [
        ...current.slider,
        { ...current.slider[0], slug: 'no-existe-2026' },
        { ...current.slider[0], slug: 'foton-v9-2025' },
        { ...current.slider[0], slug: current.slider[0].slug },
      ],
      destacados: [
        ...current.destacados,
        { slug: 'mg-4-2025', motivo: 'busqueda' },
        { slug: current.destacados[0].slug, motivo: 'vendido' },
      ],
    };
    const issues = editorialIssues(broken, models);
    assert.ok(issues.some((issue) => issue.includes('inexistente: no-existe-2026')));
    assert.ok(issues.some((issue) => issue.includes('no elegible: foton-v9-2025')));
    assert.ok(issues.some((issue) => issue.includes('no elegible: mg-4-2025')));
    assert.ok(issues.some((issue) => issue.includes(`repetido: ${current.slider[0].slug}`)));
    assert.ok(issues.some((issue) => issue.includes(`repetido: ${current.destacados[0].slug}`)));
  });

  it('no guarda precios y la home cae al orden anterior si el archivo falta o está vacío', () => {
    const raw = fs.readFileSync(FILE, 'utf8');
    assert.equal(/US\$|\bUSD\b|"precio"/i.test(raw), false);
    const models = publishedModels();
    assert.deepEqual(selectHomeSlides(models, null).map((model) => model.id), [...FALLBACK_SLIDE_IDS]);
    assert.deepEqual(orderHomeFeatured(models, null).map((model) => model.id), models.map((model) => model.id));
    assert.equal(parseHomeEditorial('{"slider":[],"destacados":[]}'), null);
    assert.equal(loadHomeEditorial('/tmp/home-destacados-que-no-existe.json'), null);
    assert.deepEqual(
      selectHomeSlides(models, loadHomeEditorial('/tmp/home-destacados-que-no-existe.json')).map((model) => model.id),
      [...FALLBACK_SLIDE_IDS],
    );
  });

  it('deja afuera del slider y de los destacados a los excluidos', () => {
    const models = publishedModels();
    const current = editorial();
    const blocked: HomeEditorial = {
      ...current,
      slider: [
        { ...current.slider[0], slug: 'haval-jolion-2025' },
        { ...current.slider[0], slug: 'foton-gratour-t3-cd-2025' },
        ...current.slider,
      ],
      destacados: [
        { slug: 'haval-jolion-2025', motivo: 'busqueda' },
        { slug: 'foton-v9-2025', motivo: 'busqueda' },
        { slug: 'mg-4-2025', motivo: 'busqueda' },
        ...current.destacados,
      ],
      excluidos: [
        ...current.excluidos,
        { slug: 'haval-jolion-2025', motivo: 'no promocionar', fecha: '18/12/2026' },
        { slug: 'no-esta', motivo: 'otro' as 'discontinuado', fecha: '18-12-2026' },
      ],
    };
    const issues = editorialIssues(blocked, getAllModels());
    assert.ok(issues.some((issue) => issue.includes('excluido: haval-jolion-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido: foton-gratour-t3-cd-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido: foton-v9-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido: mg-4-2025')));
    assert.ok(issues.some((issue) => issue.includes('excluido repetido: haval-jolion-2025')));
    assert.ok(issues.some((issue) => issue.includes('motivo de exclusión inválido: no-esta')));
    assert.ok(issues.some((issue) => issue.includes('fecha de exclusión inválida: no-esta')));
    assert.ok(issues.some((issue) => issue.includes('excluido inexistente: no-esta')));
    assert.deepEqual(selectHomeSlides(models, blocked).map((model) => model.id), SLIDER);
    assert.deepEqual(orderHomeFeatured(models, blocked).slice(0, 12).map((model) => model.id), DESTACADOS);
    assert.equal(
      orderHomeFeatured(models, blocked).slice(0, 12).some((model) => EXCLUIDOS.includes(model.id)),
      false,
    );
  });

  it('arma el slider y los 12 destacados sin cambiar las tarjetas ni colar un importe', () => {
    const models = publishedModels();
    const picks = editorial();
    const slides = selectHomeSlides(models, picks);
    const featured = orderHomeFeatured(models, picks);
    assert.deepEqual(slides.map((model) => model.id), SLIDER);
    assert.deepEqual(featured.slice(0, 12).map((model) => model.id), DESTACADOS);
    assert.equal(new Set(featured.map((model) => model.id)).size, featured.length);
    assert.deepEqual(featured.slice(12).map((model) => model.id), models.filter((model) => !DESTACADOS.includes(model.id)).map((model) => model.id));

    const cards = toListingCards(slides);
    assert.equal('precio' in cards[0], false);
    assert.equal(cards[0].imagen, slides[0].imagen);
    const html = renderToStaticMarkup(createElement(Hero, { slides: cards }))
      + renderToStaticMarkup(createElement(FeaturedCatalog, { models: featured }));
    assert.doesNotMatch(html, /US\$|\bUSD\b|Consultar precio/);
    assert.ok(html.includes(`href="${modelPath(slides[0])}"`));
    assert.ok(html.includes(encodeURIComponent(slides[0].imagen)));
    let cursor = html.indexOf('Autos chinos destacados');
    for (const model of featured.slice(0, 12)) {
      const at = html.indexOf(`href="${modelPath(model)}"`, cursor);
      assert.ok(at > cursor, model.id);
      cursor = at;
    }
  });

  it('cada slide usa un recorte con transparencia y la ficha conserva su foto', async () => {
    const models = publishedModels();
    const picks = editorial();
    const slides = selectHomeSlides(models, picks);
    assert.equal(slides.length, 6);
    assert.match(picks.regla, /sin imagen recortada no entra/);
    assert.deepEqual(
      picks.reservaSlider?.map((item) => item.slug),
      ['chery-tiggo-4-pro-2025', 'mg-zs-2025', 'haval-h6-hev-2025'],
    );
    assert.equal(picks.reservaSlider?.[2].imagenSlider, undefined);
    const recortes = [
      ...picks.slider,
      ...(picks.reservaSlider ?? []).filter((item) => item.imagenSlider),
    ];
    for (const [index, item] of picks.slider.entries()) {
      assert.ok(item.imagenSlider, item.slug);
      assert.equal(slides[index].imagen, item.imagenSlider);
      const ficha = models.find((model) => model.id === item.slug);
      assert.ok(ficha);
      assert.notEqual(ficha.imagen, item.imagenSlider);
      assert.match(ficha.imagen, /\.jpe?g$/);
    }
    for (const item of recortes) {
      const file = path.join(process.cwd(), 'public', item.imagenSlider!.slice(1));
      assert.equal(fs.existsSync(file), true, item.imagenSlider);
      const image = sharp(file);
      const meta = await image.metadata();
      assert.equal(meta.hasAlpha, true, item.slug);
      const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const alphaAt = (x: number, y: number) => data[(y * info.width + x) * info.channels + 3];
      let borderMax = 0;
      let minX = info.width;
      let minY = info.height;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < info.height; y += 1) {
        for (let x = 0; x < info.width; x += 1) {
          const alpha = alphaAt(x, y);
          if (x === 0 || y === 0 || x === info.width - 1 || y === info.height - 1) {
            borderMax = Math.max(borderMax, alpha);
          }
          if (alpha > 8) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      assert.equal(borderMax, 0, `${item.slug}: el borde no quedó en alfa 0`);
      assert.ok(maxX >= minX && maxY >= minY, item.slug);
      const fillW = (maxX - minX + 1) / info.width;
      const fillH = (maxY - minY + 1) / info.height;
      assert.ok(fillW >= 0.9, `${item.slug}: el auto sigue chico a lo ancho (${fillW.toFixed(3)})`);
      assert.ok(fillH >= 0.82, `${item.slug}: el auto sigue chico a lo alto (${fillH.toFixed(3)})`);
    }
  });

  it('un slide sin recorte no entra y lo reemplaza el siguiente con ficha y recorte', () => {
    const models = publishedModels();
    const current = editorial();
    const sinRecorte: HomeEditorial = {
      ...current,
      slider: current.slider.map((item, index) => (
        index === 0 ? { ...item, imagenSlider: undefined } : item
      )),
    };
    assert.deepEqual(
      selectHomeSlides(models, sinRecorte).map((model) => model.id),
      [...SLIDER.slice(1), 'chery-tiggo-4-pro-2025'],
    );
    assert.equal(
      selectHomeSlides(models, sinRecorte).at(-1)?.imagen,
      '/home/slider/chery-tiggo-4-pro-2025.webp',
    );
    assert.ok(editorialIssues(sinRecorte, getAllModels()).some((issue) => issue.includes('sin imagen recortada')));

    const dosSinRecorte: HomeEditorial = {
      ...current,
      slider: current.slider.map((item, index) => (
        index < 2 ? { ...item, imagenSlider: undefined } : item
      )),
    };
    assert.deepEqual(
      selectHomeSlides(models, dosSinRecorte).map((model) => model.id),
      [...SLIDER.slice(2), 'chery-tiggo-4-pro-2025', 'mg-zs-2025'],
    );

    const reemplazo: HomeEditorial = {
      ...sinRecorte,
      reservaSlider: [
        {
          slug: 'chery-tiggo-4-pro-2025',
          posicion: 10,
          unidades: 112,
          imagenSlider: current.slider[1].imagenSlider,
          fuente: current.slider[0].fuente,
        },
      ],
    };
    const slides = selectHomeSlides(models, reemplazo);
    assert.deepEqual(slides.map((model) => model.id), [...SLIDER.slice(1), 'chery-tiggo-4-pro-2025']);
    assert.equal(slides.at(-1)?.imagen, current.slider[1].imagenSlider);
  });

  it('si el JSON existe y no queda ningún slide válido, el slider no queda vacío', () => {
    const models = publishedModels();
    const current = editorial();
    const sinValidos: HomeEditorial = {
      ...current,
      slider: current.slider.map((item) => ({ ...item, imagenSlider: undefined })),
      reservaSlider: (current.reservaSlider ?? []).map((item) => ({ ...item, imagenSlider: undefined })),
    };
    const recuperados = selectHomeSlides(models, sinValidos);
    assert.equal(recuperados.length, 6);
    assert.deepEqual(recuperados.map((model) => model.id), SLIDER);
    for (const model of recuperados) {
      assert.match(model.imagen, /^\/home\/slider\/.+\.webp$/);
      assert.equal(fs.existsSync(path.join(process.cwd(), 'public', model.imagen.slice(1))), true, model.imagen);
    }

    const vacio = fs.mkdtempSync(path.join('/tmp', 'slider-sin-recorte-'));
    try {
      const anteriores = selectHomeSlides(models, sinValidos, vacio);
      assert.ok(anteriores.length > 0);
      assert.deepEqual(anteriores.map((model) => model.id), [...FALLBACK_SLIDE_IDS]);
    } finally {
      fs.rmSync(vacio, { recursive: true, force: true });
    }
  });
});

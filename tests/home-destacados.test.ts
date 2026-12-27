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

function touchCutouts(slugs: string[]): string {
  const dir = fs.mkdtempSync(path.join('/tmp', 'slider-recortes-'));
  const folder = path.join(dir, 'home', 'slider');
  fs.mkdirSync(folder, { recursive: true });
  for (const slug of slugs) fs.writeFileSync(path.join(folder, `${slug}.webp`), '');
  return dir;
}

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
    const conRecorte = [
      'chery-tiggo-4-pro-2025',
      'chery-tiggo-7-pro-2026',
      'baic-bj30-2025',
      'mg-zs-2025',
      'byd-song-pro-dmi-2025',
      'byd-dolphin-mini-2025',
    ];
    const sinArchivo = selectHomeSlides(models, null);
    assert.deepEqual(sinArchivo.map((model) => model.id), conRecorte);
    for (const model of sinArchivo) {
      assert.match(model.imagen, /^\/home\/slider\/[a-z0-9-]+\.(webp|png)$/);
      assert.notEqual(model.imagen, models.find((item) => item.id === model.id)?.imagen);
    }
    assert.deepEqual(orderHomeFeatured(models, null).map((model) => model.id), models.map((model) => model.id));
    assert.equal(parseHomeEditorial('{"slider":[],"destacados":[]}'), null);
    assert.equal(loadHomeEditorial('/tmp/home-destacados-que-no-existe.json'), null);
    assert.deepEqual(
      selectHomeSlides(models, loadHomeEditorial('/tmp/home-destacados-que-no-existe.json')).map((model) => model.id),
      conRecorte,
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
      ['chery-tiggo-4-pro-2025', 'haval-h6-hev-2025'],
    );
    assert.equal(picks.reservaSlider?.some((item) => item.slug === 'mg-zs-2025'), false);
    assert.equal(picks.reservaSlider?.[1].imagenSlider, undefined);
    const recortes = [
      ...picks.slider,
      ...(picks.reservaSlider ?? []).filter((item) => item.imagenSlider),
      { slug: 'mg-zs-2025', imagenSlider: '/home/slider/mg-zs-2025.webp' },
    ];
    for (const [index, item] of picks.slider.entries()) {
      assert.ok(item.imagenSlider, item.slug);
      assert.equal(slides[index].imagen, item.imagenSlider);
      const ficha = models.find((model) => model.id === item.slug);
      assert.ok(ficha);
      assert.notEqual(ficha.imagen, item.imagenSlider);
      assert.match(ficha.imagen, /\.(jpe?g|webp)$/);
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

  it('un slide sin recorte no entra y lo reemplaza la reserva que sí tiene', () => {
    const models = publishedModels();
    const current = editorial();
    const sinRecorte: HomeEditorial = {
      ...current,
      slider: current.slider.map((item, index) => (
        index === 0 ? { ...item, imagenSlider: undefined } : item
      )),
    };
    const dir = touchCutouts([...SLIDER.slice(1), 'chery-tiggo-4-pro-2025']);
    try {
      const slides = selectHomeSlides(models, sinRecorte, dir);
      assert.deepEqual(slides.map((model) => model.id), [...SLIDER.slice(1), 'chery-tiggo-4-pro-2025']);
      assert.equal(slides.at(-1)?.imagen, '/home/slider/chery-tiggo-4-pro-2025.webp');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
    assert.ok(editorialIssues(sinRecorte, getAllModels()).some((issue) => issue.includes('sin imagen recortada')));

    const dosSinRecorte: HomeEditorial = {
      ...current,
      slider: current.slider.map((item, index) => (
        index < 2 ? { ...item, imagenSlider: undefined } : item
      )),
    };
    const dirDos = touchCutouts([...SLIDER.slice(2), 'chery-tiggo-4-pro-2025', 'mg-zs-2025']);
    try {
      const slides = selectHomeSlides(models, dosSinRecorte, dirDos);
      assert.equal(dosSinRecorte.reservaSlider?.some((item) => item.slug === 'mg-zs-2025'), false);
      assert.deepEqual(
        slides.map((model) => model.id),
        [...SLIDER.slice(2), 'chery-tiggo-4-pro-2025', 'mg-zs-2025'],
      );
      assert.equal(slides.at(-1)?.imagen, '/home/slider/mg-zs-2025.webp');
      assert.equal(modelPath(slides.at(-1)!), '/marcas/mg/new-mg-zs');
    } finally {
      fs.rmSync(dirDos, { recursive: true, force: true });
    }
  });

  it('si faltan titulares, completa con reservas y después con otros recortes hasta 6', () => {
    const base = publishedModels();
    const current = editorial();
    const deepal = { ...base[0], id: 'deepal-s05-2026', brand: 'Deepal', nombre: 'S05' };
    const jaecoo = { ...base[0], id: 'jaecoo-j7-2026', brand: 'Jaecoo', nombre: 'J7' };
    const models = [...base, deepal, jaecoo];
    const titulares = SLIDER.slice(3);
    const reservas = ['chery-tiggo-4-pro-2025'];
    const otro = 'chery-tiggo-2-pro-2025';
    const zs = 'mg-zs-2025';
    const excluidos = [
      'haval-jolion-2025',
      'foton-v9-2025',
      'mg-4-2025',
      'greatwall-wingle-7-2025',
      'dongfeng-captain-d-2025',
      'deepal-s05-2026',
      'jaecoo-j7-2026',
    ];
    const picks: HomeEditorial = {
      ...current,
      slider: [
        ...current.slider.map((item, index) => (
          index < 3 ? { ...item, imagenSlider: undefined } : item
        )),
        current.slider[5],
      ],
    };
    const dir = touchCutouts([...titulares, ...reservas, otro, zs, ...excluidos]);
    try {
      const slides = selectHomeSlides(models, picks, dir);
      assert.equal(picks.reservaSlider?.some((item) => item.slug === zs), false);
      assert.deepEqual(slides.map((model) => model.id), [...titulares, ...reservas, otro, zs]);
      assert.equal(slides.at(-1)?.imagen, `/home/slider/${zs}.webp`);
      assert.equal(modelPath(slides.at(-1)!), '/marcas/mg/new-mg-zs');
      assert.equal(slides.length, 6);
      assert.equal(new Set(slides.map((model) => model.id)).size, slides.length);
      for (const model of slides) {
        assert.match(model.imagen, /^\/home\/slider\/[a-z0-9-]+\.(webp|png)$/);
        const ficha = models.find((item) => item.id === model.id);
        assert.notEqual(model.imagen, ficha?.imagen);
      }
      assert.equal(slides.some((model) => excluidos.includes(model.id)), false);
      const html = renderToStaticMarkup(createElement(Hero, { slides: toListingCards(slides) }));
      assert.doesNotMatch(html, /\/images\/models\/|hero-bg\.jpg/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('si no hay ningún recorte válido, la sección del slider no se renderiza', () => {
    const models = publishedModels();
    const current = editorial();
    const vacio = fs.mkdtempSync(path.join('/tmp', 'slider-sin-recorte-'));
    try {
      const slides = selectHomeSlides(models, current, vacio);
      assert.deepEqual(slides, []);
      const page = fs.readFileSync(new URL('../src/app/page.tsx', import.meta.url), 'utf8');
      assert.match(page, /slides\.length > 0 \? <Hero slides=\{toListingCards\(slides\)\} \/> : null/);
      const section = slides.length > 0
        ? renderToStaticMarkup(createElement(Hero, { slides: toListingCards(slides) }))
        : null;
      assert.equal(section, null);
    } finally {
      fs.rmSync(vacio, { recursive: true, force: true });
    }
  });
});

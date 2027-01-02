import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import ModelDetail from '../src/components/ModelDetail';
import { brandEditorial } from '../src/data/editorial/brands';
import { brandDirectory } from '../src/data/editorial/marcas';
import { modelEditorial } from '../src/data/editorial/models';
import { modelPhotoCredit } from '../src/data/model-images';
import { getSheet } from '../src/data/technical';
import { contentStrings } from '../src/lib/content-blocks';
import { displayName } from '../src/lib/display-name';
import { modelFaqs } from '../src/lib/model-faq';
import { getAllModels, getBrands, getModelBySlugs, modelPath } from '../src/lib/models';
import { modelPageSeo } from '../src/lib/page-seo';
import { publicPrices, publicProfile } from '../src/lib/technical/editorial';

const FICHAS = [
  {
    brand: 'mg',
    slug: 'mg-3-hybrid',
    id: 'mg-3-hybrid-2026',
    nombre: 'MG 3 Hybrid',
    title: 'MG 3 Hybrid: precio US$ 25.900 y ficha técnica',
    fuel: 'Híbrido (HEV)',
    length: '4.113',
    price: 25900,
  },
  {
    brand: 'mg',
    slug: 'mg-hs-hybrid',
    id: 'mg-hs-hybrid-2026',
    nombre: 'MG HS Hybrid',
    title: 'MG HS Hybrid: precio US$ 33.900 y ficha técnica',
    fuel: 'Híbrido (HEV)',
    length: '4.670',
    price: 33900,
  },
  {
    brand: 'dongfeng',
    slug: 'box-430',
    id: 'dongfeng-box-430-2026',
    nombre: 'BOX 430',
    title: 'Dongfeng BOX 430: precio US$ 24.990 y ficha técnica',
    fuel: '100% Eléctrico',
    length: '4.020',
    price: 24990,
  },
  {
    brand: 'ora',
    slug: 'ora-5-hev',
    id: 'ora-5-hev-2026',
    nombre: 'ORA 5 HEV',
    title: 'ORA 5 HEV: precio US$ 30.990 y ficha técnica',
    fuel: 'Híbrido (HEV)',
    length: '4.471',
    price: 30990,
  },
  {
    brand: 'jac',
    slug: 'e30x',
    id: 'jac-e30x-2026',
    nombre: 'E30X',
    title: 'JAC E30X: ficha técnica, versiones y medidas',
    fuel: '100% Eléctrico',
    length: '4.025',
    price: null,
  },
  {
    brand: 'jmev',
    slug: 'easy-3',
    id: 'jmev-easy-3-2026',
    nombre: 'Easy 3',
    title: 'JMEV Easy 3: precio US$ 17.900 y ficha técnica',
    fuel: '100% Eléctrico',
    length: '3.720',
    price: 17900,
  },
] as const;

describe('fichas sumadas en diciembre', () => {
  it('publica las fichas nuevas con largo, combustible y precio oficial o sin precio', () => {
    for (const item of FICHAS) {
      const model = getModelBySlugs(item.brand, item.slug);
      assert.ok(model, item.id);
      assert.equal(model.id, item.id);
      assert.equal(model.nombre, item.nombre);
      assert.equal(modelPath(model), `/marcas/${item.brand}/${item.slug}`);
      assert.equal(model.combustible, item.fuel);
      assert.notEqual(model.imagen, '/images/models/placeholder.svg');
      assert.match(model.imagen, /^\/images\/models\/.+\.(jpg|webp)$/);

      const sheet = getSheet(item.id);
      assert.ok(sheet, item.id);
      const medidas = sheet.secciones
        .flatMap((section) => section.hechos)
        .find((fact) => fact.etiqueta === 'Medidas');
      assert.ok(medidas?.valor.startsWith(item.length), item.id);
      assert.equal(medidas?.fuenteId.endsWith('pdf') || medidas?.fuenteId.includes('pdf'), true, item.id);

      const prices = publicPrices(sheet);
      if (item.price == null) {
        assert.equal(prices.length, 0, item.id);
        assert.equal(model.precioOrden, null);
      } else {
        assert.ok(prices.length >= 1, item.id);
        assert.equal(prices.every((price) => price.note === 'Precio publicado por la marca'), true, item.id);
        assert.equal(model.precioOrden?.monto, item.price);
      }

      const seo = modelPageSeo(model, publicProfile(model, sheet));
      assert.equal(seo.title, item.title, item.id);
      assert.ok(seo.description.length >= 120 && seo.description.length <= 160, seo.description);
      assert.equal(displayName(model.brand, model.nombre).includes(model.brand) || item.nombre.startsWith(model.brand), true);
    }

    assert.equal(getModelBySlugs('deepal', 'deepal-s05'), null);
    assert.equal(getModelBySlugs('changan', 'deepal-s05')?.combustible, 'Híbrido enchufable (PHEV)');

    const jmev = getBrands().find((brand) => brand.slug === 'jmev');
    assert.ok(jmev);
    assert.ok(jmev.modelCount > 0);
    assert.equal(getModelBySlugs('jmev', 'easy-3')?.id, 'jmev-easy-3-2026');
    const directory = brandDirectory().find((brand) => brand.slug === 'jmev');
    assert.ok(directory);
    assert.equal(directory.group, 'Chan-One S.A. (JMEV Argentina)');
    assert.equal(directory.models.length > 0, true);
    const urls = sitemap().map((item) => item.url);
    assert.equal(urls.some((url) => url.endsWith('/marcas/jmev')), true);
    assert.equal(urls.some((url) => url.endsWith('/marcas/jmev/easy-3')), true);

    const mg3 = getSheet('mg-3-2025');
    const largo = mg3?.secciones.flatMap((section) => section.hechos).find((fact) => fact.etiqueta === 'Medidas');
    assert.equal(largo?.valor, '4.120 × 1.799 × 1.501 mm');
    assert.equal(largo?.fuenteId, 'mg3-ice');
    assert.equal(mg3?.fuentes.find((source) => source.id === 'mg3-ice')?.url?.includes('new-mg-3_2025.pdf'), true);
  });

  it('la página de marca JMEV no publica precios', () => {
    const text = [
      brandEditorial.jmev?.description,
      brandEditorial.jmev?.h1,
      ...contentStrings(brandEditorial.jmev?.sections ?? []),
    ]
      .filter(Boolean)
      .join('\n');
    assert.doesNotMatch(text, /\bprecios?\b/i);
    assert.doesNotMatch(text, /US\$\s*[\d.]+/);
    assert.equal(
      (brandEditorial.jmev?.sections ?? []).some((section) => /precio/i.test(section.heading)),
      false
    );
  });

  it('cada ficha muestra un solo bloque de preguntas frecuentes', () => {
    for (const model of getAllModels()) {
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const headings = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
        match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      );
      const faqHeadings = headings.filter((heading) => /preguntas frecuentes/i.test(heading));
      assert.ok(faqHeadings.length <= 1, `${model.id}: ${faqHeadings.join(' | ')}`);
    }

    for (const item of FICHAS) {
      const model = getModelBySlugs(item.brand, item.slug);
      assert.ok(model, item.id);
      const editorialFaqs = modelEditorial[item.id]?.faqs ?? [];
      assert.ok(editorialFaqs.length > 0, item.id);
      const faqs = modelFaqs(model, getSheet(item.id));
      const questions = faqs.map((faq) => faq.question);
      assert.equal(new Set(questions).size, questions.length, item.id);
      for (const faq of editorialFaqs) {
        assert.equal(questions.includes(faq.question), true, `${item.id}: ${faq.question}`);
      }
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const faqHeadings = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)]
        .map((match) => match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
        .filter((heading) => /preguntas frecuentes/i.test(heading));
      assert.equal(faqHeadings.length, 1, item.id);
      assert.match(html, /FAQPage/);
      for (const faq of editorialFaqs) {
        assert.equal(html.includes(faq.question), true, `${item.id}: ${faq.question}`);
      }
    }

    assert.equal(modelPhotoCredit('mg-3-hybrid-2026'), 'Imagen: MG Motor Argentina');
    assert.equal(modelPhotoCredit('mg-hs-hybrid-2026'), 'Imagen: MG Motor Argentina');
  });
});

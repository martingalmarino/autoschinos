import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProposalArticleBody } from '../src/components/blog-proposal/ProposalArticle';
import ModelDetail from '../src/components/ModelDetail';
import { modelEditorial } from '../src/data/editorial/models';
import { getSheet } from '../src/data/technical';
import { getPostBySlug, getPosts, latestMonthlyPricesPost, monthlyPricesLinkText } from '../src/lib/blog';
import { itemListJsonLd } from '../src/lib/json-ld';
import { getBrandDescription } from '../src/lib/brand-info';
import { getBrandLogo } from '../src/lib/logo-utils';
import { modelFaqs } from '../src/lib/model-faq';
import { presentArticle } from '../src/lib/blog-proposal';
import { modelsInPost, notesForModel } from '../src/lib/model-links';
import {
  getAllModels,
  getModelBySlugs,
  getModelsByBrand,
  modelPath,
  type CarModel,
} from '../src/lib/models';
import { fichaTitle, modelCrumbs, modelPageSeo } from '../src/lib/page-seo';
import { priceMismatches } from '../src/lib/price-agreement';
import { publicProfile } from '../src/lib/technical/editorial';

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function textContent(html: string): string {
  return html.replace(/<[^>]+>/g, '');
}

function hrefs(html: string): string[] {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
}

describe('title de la ficha', () => {
  it('arma el title con la plantilla de precio o de ficha y respeta uno propio', () => {
    for (const model of getAllModels()) {
      const profile = publicProfile(model, getSheet(model.id));
      const title = fichaTitle(model.brand, model.nombre, profile.precios);
      if (model.id === 'deepal-s05-2026') {
        assert.equal(title, 'Deepal S05: precio US$ 33.990 y ficha técnica');
      } else {
        assert.ok(title.startsWith(model.brand), model.id);
      }
      assert.match(title, / /);
      const seo = modelPageSeo(model, profile);
      const custom = modelEditorial[model.id]?.title?.trim();
      assert.equal(seo.title, custom || title, model.id);
    }

    const h6Model = byId('haval-h6-2025');
    const h6 = fichaTitle('Haval', 'H6', publicProfile(h6Model, getSheet(h6Model.id)).precios);
    assert.match(h6, /Haval H6/);
    assert.match(h6, /precio US\$|desde US\$/);
    assert.match(h6, /ficha técnica/);

    const jolion = byId('haval-jolion-2025');
    const previous = modelEditorial[jolion.id];
    modelEditorial[jolion.id] = { title: 'Título propio de la ficha', description: 'Descripción propia.' };
    try {
      const seo = modelPageSeo(jolion, publicProfile(jolion, getSheet(jolion.id)));
      assert.equal(seo.title, 'Título propio de la ficha');
      assert.equal(seo.description, 'Descripción propia.');
    } finally {
      if (previous) modelEditorial[jolion.id] = previous;
      else delete modelEditorial[jolion.id];
    }
  });
});

describe('cabecera, versiones y enlaces de la ficha', () => {
  it('el H1 separa marca y modelo, y las migas repiten esos nombres', () => {
    for (const id of ['haval-h6-2025', 'haval-jolion-2025', 'chery-tiggo-8-pro-2023', 'foton-view-cs2-2025']) {
      const model = byId(id);
      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      const h1 = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '';
      assert.equal(textContent(h1), `${model.brand} ${model.nombre}`, id);
      assert.match(h1, new RegExp(`${model.brand}</span> <span`));
      const crumbs = modelCrumbs(model);
      assert.equal(crumbs[2]?.name, model.brand);
      assert.equal(crumbs[3]?.name, model.nombre);
      assert.notEqual(crumbs[3]?.name, `${model.brand} ${model.nombre}`);
    }
  });

  it('muestra el precio con fecha en la Tiggo 8 Pro y la lista mensual si no hay precio', () => {
    const tiggo = renderToStaticMarkup(
      createElement(ModelDetail, { model: byId('chery-tiggo-8-pro-2023') })
    );
    assert.match(tiggo, /Precio de lista oficial en US\$, actualizado en diciembre 2026, fuente Lista pública Chery Argentina N°16/);
    assert.match(tiggo, /US\$ 42\.800/);
    assert.match(tiggo, /Lista del 4 de diciembre de 2026/);
    assert.match(tiggo, /Tiggo 8 PRO 290T 1\.6T 7DCT Luxury/);
    assert.doesNotMatch(tiggo, /41\.800/);
    const table = tiggo.match(/<table[\s\S]*?<\/table>/)?.[0] ?? '';
    assert.match(table, /290T/);
    assert.equal(table.includes('href='), false);

    const post = latestMonthlyPricesPost(getPosts());
    assert.ok(post);
    const jolion = renderToStaticMarkup(createElement(ModelDetail, { model: byId('haval-jolion-2025') }));
    assert.match(jolion, new RegExp(`href="/blog/${post.slug}"`));
    assert.match(jolion, new RegExp(monthlyPricesLinkText(post)));
    assert.doesNotMatch(jolion, /USD\s[\d.]+/);
    assert.doesNotMatch(jolion, /id="versiones"/);
    assert.match(jolion, /Notas sobre el Haval Jolion/);
  });

  it('enlaza la ficha con las notas y la nota con las fichas, en el HTML inicial', () => {
    const model = byId('chery-tiggo-8-pro-2023');
    const december = getPostBySlug('precios-autos-chinos-argentina-diciembre-2026');
    assert.ok(december);
    const notes = notesForModel(model);
    assert.ok(notes.some((post) => post.slug === december.slug));
    assert.equal(notes[0]?.slug, latestMonthlyPricesPost(getPosts())?.slug);

    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    assert.match(html, /Notas sobre el Chery Tiggo 8 Pro/);
    assert.match(html, new RegExp(`href="/blog/${december.slug}"`));
    for (const href of hrefs(html)) {
      const path = href.split('?')[0];
      if (/^\/marcas\/[^/]+\/[^/]+$/.test(path)) {
        const [, , brand, slug] = path.split('/');
        assert.ok(getModelBySlugs(brand, slug), path);
      }
      if (path.startsWith('/blog/')) {
        assert.ok(getPostBySlug(path.slice('/blog/'.length)), path);
      }
    }

    const article = renderToStaticMarkup(
      createElement(ProposalArticleBody, {
        view: presentArticle(december),
        path: `/blog/${december.slug}`,
      })
    );
    assert.match(article, /Modelos mencionados/);
    assert.match(article, /href="\/marcas\/chery\/tiggo-8-pro"/);
    assert.match(article, /Chery Tiggo 8 Pro/);
    assert.doesNotMatch(article, /ORA ORA|MG MG/);
    const linked = modelsInPost(december).map((item) => item.id);
    assert.ok(linked.includes(model.id));
  });

  it('la pregunta frecuente sale solo con datos visibles y el schema copia ese texto', () => {
    const priced = byId('chery-tiggo-8-pro-2023');
    const faqs = modelFaqs(priced, getSheet(priced.id));
    assert.ok(faqs.some((item) => item.question.startsWith('¿Cuánto sale')));
    assert.ok(faqs.some((item) => /medidas/i.test(item.question)));
    const html = renderToStaticMarkup(createElement(ModelDetail, { model: priced }));
    assert.match(html, /FAQPage/);
    for (const item of faqs) {
      assert.match(html, new RegExp(item.question.replace(/[¿?]/g, (char) => `\\${char}`)));
      assert.equal(html.includes(item.answer), true);
    }

    const thin = byId('foton-v9-2025');
    assert.equal(modelFaqs(thin, getSheet(thin.id)).length, 0);
    const thinHtml = renderToStaticMarkup(createElement(ModelDetail, { model: thin }));
    assert.equal(thinHtml.includes('FAQPage'), false);
    assert.equal(thinHtml.includes('Preguntas frecuentes'), false);
  });

  it('el precio de la ficha coincide con el del relevamiento mensual vigente', () => {
    const post = latestMonthlyPricesPost(getPosts());
    assert.ok(post);
    const mismatches = priceMismatches(getAllModels(), post);
    assert.deepEqual(mismatches, [
      {
        ficha: 'baic-x55-ii-2025',
        version: 'HEV',
        fichaAmount: 36900,
        postModel: 'X55 II',
        postVersion: 'HEV',
        postAmount: 34500,
        campo: 'lista',
      },
    ]);
    const tiggo = publicProfile(byId('chery-tiggo-8-pro-2023'), getSheet('chery-tiggo-8-pro-2023'));
    assert.equal(tiggo.precios[0]?.amount, 'USD 42.800');
    assert.equal(tiggo.precios[0]?.actualizado, 'diciembre 2026');
  });
});

describe('marcas nuevas', () => {
  it('la página de marca lista los modelos sin precio y una marca sin ficha no exige logo propio', () => {
    const haval = getModelsByBrand('Haval');
    const list = JSON.stringify(
      itemListJsonLd(
        'Modelos Haval',
        haval.map((model) => ({ name: `${model.brand} ${model.nombre}`, path: modelPath(model) }))
      )
    );
    assert.match(list, /ItemList/);
    assert.match(list, /Haval H6/);
    assert.doesNotMatch(list, /USD|39\.900|precio/i);

    assert.match(getBrandDescription('jetour', 'Jetour'), /Jetour/);
    assert.equal(getBrandLogo('Jetour'), '/images/brands/logos/jetour-logo.png');
    assert.equal(getBrandLogo('Soueast'), '/images/brands/logos/soueast-logo.png');
    assert.equal(getBrandLogo('Omoda'), '/images/brands/logos/omoda-logo.png');
    assert.equal(getBrandLogo('Kaiyi'), '/images/brands/logos/kaiyi-logo.png');
    assert.equal(getBrandLogo('Maxus'), '/images/brands/logos/maxus-logo.png');
    assert.equal(getBrandLogo('GAC'), '/images/brands/logos/gac-logo.png');
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ModelDetail from '../src/components/ModelDetail';
import { getSheet } from '../src/data/technical';
import { vehicleJsonLd } from '../src/lib/json-ld';
import { modelFaqs } from '../src/lib/model-faq';
import { getModelBySlugs, modelPath } from '../src/lib/models';

describe('nombre de versión del BYD Atto 2 DM-i', () => {
  it('la ficha no contiene «YUAN PRO» y Offer.name es «Atto 2 DM-i» con price 33990', () => {
    const model = getModelBySlugs('byd', 'atto-2-dm-i');
    assert.ok(model);
    const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
    assert.equal(html.includes('YUAN PRO'), false);
    assert.match(html, /Atto 2 DM-i/);

    const faqs = modelFaqs(model, getSheet(model.id));
    const priceFaq = faqs.find((item) => item.question === '¿Cuánto sale el BYD Atto 2 DM-i en Argentina?');
    assert.ok(priceFaq);
    assert.equal(priceFaq.answer.includes('YUAN PRO'), false);
    assert.match(priceFaq.answer, /Atto 2 DM-i/);
    assert.equal(html.includes(priceFaq.answer), true);

    const faqLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1] ?? '{}') as { '@type'?: string; mainEntity?: Array<{ name: string; acceptedAnswer: { text: string } }> })
      .find((item) => item['@type'] === 'FAQPage');
    assert.ok(faqLd);
    const fromLd = faqLd.mainEntity?.find((item) => item.name === priceFaq.question);
    assert.equal(fromLd?.acceptedAnswer.text, priceFaq.answer);
    assert.equal(fromLd?.acceptedAnswer.text.includes('YUAN PRO'), false);

    const data = vehicleJsonLd(model, modelPath(model));
    const offers = data.offers == null ? [] : Array.isArray(data.offers) ? data.offers : [data.offers];
    assert.equal(offers.length, 1);
    const offer = offers[0] as { name?: string; price?: string };
    assert.equal(offer.name, 'Atto 2 DM-i');
    assert.equal(offer.price, '33990');
    assert.equal(JSON.stringify(data).includes('YUAN PRO'), false);
  });
});

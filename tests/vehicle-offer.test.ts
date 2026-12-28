import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getSheet } from '../src/data/technical';
import {
  OFFER_IN_STOCK,
  OFFER_PRE_ORDER,
  isProductSnippetType,
  offerAvailability,
  officialVehicleOffers,
  vehicleJsonLd,
} from '../src/lib/json-ld';
import { getAllModels, modelPath, type CarModel } from '../src/lib/models';
import { absoluteUrl } from '../src/lib/site';
import { publicPrices } from '../src/lib/technical/editorial';

function byId(id: string): CarModel {
  const model = getAllModels().find((item) => item.id === id);
  assert.ok(model, id);
  return model;
}

function offersOf(model: CarModel) {
  const data = vehicleJsonLd(model, modelPath(model));
  if (data.offers == null) return [];
  return (Array.isArray(data.offers) ? data.offers : [data.offers]) as Array<Record<string, unknown>>;
}

describe('Offer del schema Vehicle', () => {
  it('incluye Offer solo con precio oficial, fuente primaria y fecha real', () => {
    let withOffer = 0;
    let withoutOffer = 0;

    for (const model of getAllModels()) {
      const sheet = getSheet(model.id);
      const path = modelPath(model);
      const offers = offersOf(model);
      const expected = officialVehicleOffers(model, sheet, path);
      const visible = publicPrices(sheet);
      const officialVisible = visible.filter((price) => {
        const quote = sheet?.precios.find(
          (item) =>
            item.version === price.version &&
            item.lista != null &&
            (item.estado === 'lista-fechada' || item.estado === 'observado-sin-vencimiento')
        );
        const source = sheet?.fuentes.find((item) => item.id === quote?.fuenteId);
        return source?.tipo === 'primaria';
      });

      assert.equal(offers.length, expected.length, model.id);

      if (officialVisible.length === 0) {
        assert.equal(offers.length, 0, model.id);
        withoutOffer += 1;
        continue;
      }

      assert.ok(offers.length > 0, model.id);
      withOffer += 1;

      for (const offer of offers) {
        assert.equal(offer['@type'], 'Offer', model.id);
        assert.match(String(offer.price), /^\d+$/, model.id);
        assert.ok(offer.priceCurrency === 'USD' || offer.priceCurrency === 'ARS', model.id);
        assert.equal(offer.url, absoluteUrl(path), model.id);
        assert.equal(
          offer.availability,
          offerAvailability(model, sheet),
          model.id
        );
        assert.ok(
          offer.availability === OFFER_IN_STOCK || offer.availability === OFFER_PRE_ORDER,
          model.id
        );
        assert.ok(offer.priceValidUntil || offer.validFrom, model.id);
        if (offer.priceValidUntil) assert.match(String(offer.priceValidUntil), /^\d{4}-\d{2}-\d{2}$/, model.id);
        if (offer.validFrom) assert.match(String(offer.validFrom), /^\d{4}-\d{2}-\d{2}$/, model.id);
        const seller = offer.seller as { '@type'?: string; name?: string } | undefined;
        assert.equal(seller?.['@type'], 'Organization', model.id);
        assert.ok(seller?.name, model.id);
      }
    }

    assert.equal(withOffer + withoutOffer, getAllModels().length);
    assert.ok(withOffer > 0);
    assert.ok(withoutOffer > 0);
  });

  it('usa la fecha de lista, el vencimiento publicado y el importador cuando están en los datos', () => {
    const tiggo = offersOf(byId('chery-tiggo-2-pro-2025'));
    assert.ok(tiggo.length >= 1);
    assert.equal(tiggo[0]?.price, '23000');
    assert.equal(tiggo[0]?.priceCurrency, 'USD');
    assert.equal(tiggo[0]?.validFrom, '2026-12-04');
    assert.equal(tiggo[0]?.priceValidUntil, undefined);
    assert.equal((tiggo[0]?.seller as { name: string }).name, 'Chery');
    assert.equal(tiggo[0]?.url, absoluteUrl('/marcas/chery/tiggo-2-pro'));

    const jetour = offersOf(byId('jetour-x50-2025'));
    assert.equal(jetour[0]?.price, '26900');
    assert.equal(jetour[0]?.priceValidUntil, '2026-12-31');
    assert.equal((jetour[0]?.seller as { name: string }).name, 'Lifcar S.A.');

    const box = offersOf(byId('dongfeng-box-430-2026'));
    assert.equal(box[0]?.price, '24990');
    assert.equal(box[0]?.priceValidUntil, '2026-12-31');
    assert.equal(box[0]?.validFrom, '2026-12-20');
    assert.equal((box[0]?.seller as { name: string }).name, 'Dongfeng');
  });

  it('omite Offer si el precio visible es secundario, histórico o no tiene fuente oficial', () => {
    for (const id of [
      'baic-x55-ii-2025',
      'baic-x35-2025',
      'byd-dolphin-mini-2025',
      'byd-shark-2026',
      'omoda-o5-2026',
      'dfsk-c35-2025',
    ]) {
      const model = byId(id);
      assert.equal(offersOf(model).length, 0, id);
      assert.equal(JSON.stringify(vehicleJsonLd(model, modelPath(model))).includes('Offer'), false, id);
    }

    assert.ok(publicPrices(getSheet('byd-dolphin-mini-2025')).length > 0);
    assert.ok(publicPrices(getSheet('baic-x35-2025')).length > 0);
    assert.equal(publicPrices(getSheet('omoda-o5-2026')).length, 0);
  });

  it('declara availability respaldada y no inventa una fecha que no esté en la cotización o en su fuente', () => {
    const song = offersOf(byId('byd-song-pro-dmi-2025'));
    assert.deepEqual(
      song.map((offer) => offer.price),
      ['35490', '36990', '37490']
    );
    for (const offer of song) {
      assert.equal(offer.validFrom, '2026-12-16');
      assert.equal(offer.priceValidUntil, undefined);
      assert.equal(offer.availability, OFFER_IN_STOCK);
    }

    const poer = offersOf(byId('greatwall-poer-elite-2025'));
    assert.ok(poer.some((offer) => offer.price === '28700'));
    assert.ok(poer.some((offer) => offer.price === '28000'));
    for (const offer of poer) {
      assert.equal(offer.validFrom, '2026-12-16');
      assert.equal(offer.availability, OFFER_IN_STOCK);
      assert.equal((offer.seller as { name: string }).name, 'Great Wall');
    }
  });

  it('el Tiggo 4 Pro y el Atto 2 DM-i llevan Offer con availability, y las fichas sin precio no son product snippet', () => {
    const tiggo = vehicleJsonLd(byId('chery-tiggo-4-pro-2025'), '/marcas/chery/tiggo-4-pro');
    assert.equal(tiggo['@type'], 'Vehicle');
    const tiggoOffers = offersOf(byId('chery-tiggo-4-pro-2025'));
    assert.ok(tiggoOffers.length >= 1);
    assert.equal(tiggoOffers[0]?.availability, OFFER_IN_STOCK);
    assert.equal(tiggoOffers[0]?.price, '29200');

    const atto = vehicleJsonLd(byId('byd-atto-2-dm-i-2026'), '/marcas/byd/atto-2-dm-i');
    assert.equal(atto['@type'], 'Vehicle');
    const attoOffers = offersOf(byId('byd-atto-2-dm-i-2026'));
    assert.equal(attoOffers.length, 1);
    assert.equal(attoOffers[0]?.price, '33990');
    assert.equal(attoOffers[0]?.priceCurrency, 'USD');
    assert.equal(attoOffers[0]?.availability, OFFER_IN_STOCK);
    assert.equal(attoOffers[0]?.validFrom, '2026-12-26');
    assert.equal(attoOffers[0]?.url, absoluteUrl('/marcas/byd/atto-2-dm-i'));

    for (const id of ['haval-jolion-2025', 'leapmotor-c10-2026', 'jac-t9-2026', 'leapmotor-b10-2026']) {
      const model = byId(id);
      const data = vehicleJsonLd(model, modelPath(model));
      assert.equal(offersOf(model).length, 0, id);
      assert.equal(data['@type'], 'WebPage', id);
      assert.equal(isProductSnippetType(data['@type']), false, id);
      assert.equal(JSON.stringify(data).includes('"Offer"'), false, id);
      assert.equal(JSON.stringify(data).includes('"Product"'), false, id);
      assert.equal(JSON.stringify(data).includes('"Vehicle"'), false, id);
      const about = data.about as Record<string, unknown> | undefined;
      assert.equal(about?.['@type'], 'Thing', id);
      assert.ok(about?.name, id);
      const allowed = new Set(['@type', 'name', 'image', 'url', 'description', 'sameAs']);
      for (const key of Object.keys(about ?? {})) {
        assert.equal(allowed.has(key), true, `${id} ${key}`);
      }
      assert.equal('brand' in (about ?? {}), false, id);
      assert.equal('model' in (about ?? {}), false, id);
      assert.equal(JSON.stringify(about).includes('"Car"'), false, id);
    }

    const jolion = vehicleJsonLd(byId('haval-jolion-2025'), '/marcas/haval/jolion');
    const jolionAbout = jolion.about as Record<string, unknown>;
    assert.equal(jolionAbout.sameAs, undefined);
    const c10 = vehicleJsonLd(byId('leapmotor-c10-2026'), '/marcas/leapmotor/c10');
    assert.equal((c10.about as Record<string, unknown>).sameAs, undefined);
    const t9 = vehicleJsonLd(byId('jac-t9-2026'), '/marcas/jac/t9');
    assert.equal((t9.about as Record<string, unknown>).sameAs, 'https://jacargentina.com.ar/modelos/jact9/');
    assert.equal(tiggo.brand != null, true);
    assert.equal(tiggo.model, 'Tiggo 4 Pro');
  });

  it('el Thing de las fichas sin Offer solo lleva name, image, url, description y sameAs', () => {
    const allowed = new Set(['@type', 'name', 'image', 'url', 'description', 'sameAs']);
    for (const model of getAllModels()) {
      const data = vehicleJsonLd(model, modelPath(model));
      if (data['@type'] !== 'WebPage') continue;
      const about = data.about as Record<string, unknown>;
      assert.equal(about['@type'], 'Thing', model.id);
      for (const key of Object.keys(about)) {
        assert.equal(allowed.has(key), true, `${model.id} ${key}`);
      }
      assert.equal(typeof about.name, 'string', model.id);
      assert.equal(typeof about.url, 'string', model.id);
      if (about.sameAs != null) assert.match(String(about.sameAs), /^https?:\/\//, model.id);
    }
  });

  it('usa PreOrder solo cuando la ficha habla de preventa', () => {
    const model = byId('chery-tiggo-4-pro-2025');
    const sheet = getSheet(model.id);
    assert.ok(sheet);
    assert.equal(offerAvailability(model, sheet), OFFER_IN_STOCK);
    assert.equal(
      offerAvailability(model, {
        ...sheet,
        public: { ...sheet.public, descripcion: `${sheet.public.descripcion} Preventa oficial.` },
      }),
      OFFER_PRE_ORDER
    );
  });
});

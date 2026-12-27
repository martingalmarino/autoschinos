import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ModelDetail from '../src/components/ModelDetail';
import { modelPhotoAlt, modelPhotoCredit, modelPhotoMeta } from '../src/data/model-images';
import { getBrandLogo } from '../src/lib/logo-utils';
import { getAllModels, getBrands, getModelBySlugs } from '../src/lib/models';

const PUBLIC_DIR = path.join(process.cwd(), 'public');

const SIN_FOTO = new Set<string>([]);

/** Una URL remota solo pasa si está listada acá. El catálogo publicado usa archivos locales. */
const ALLOWED_REMOTE_IMAGES = new Set<string>([]);

const NUEVAS = [
  ['jetour', 'x50', '/images/models/jetour/jetour-x50-2025.webp'],
  ['jetour', 'x70-fl', '/images/models/jetour/jetour-x70-fl-2026.webp'],
  ['jetour', 'x70-plus', '/images/models/jetour/jetour-x70-plus-2025.webp'],
  ['jetour', 'dashing', '/images/models/jetour/jetour-dashing-2026.webp'],
  ['jetour', 't1', '/images/models/jetour/jetour-t1-2025.webp'],
  ['jetour', 't1-hibrido', '/images/models/jetour/jetour-t1-hibrido-2026.webp'],
  ['jetour', 't2', '/images/models/jetour/jetour-t2-2025.webp'],
  ['jetour', 't2-hibrido', '/images/models/jetour/jetour-t2-hibrido-2026.webp'],
  ['soueast', 's06', '/images/models/soueast/soueast-s06-2026.webp'],
  ['omoda', 'o5', '/images/models/omoda/omoda-o5-2026.webp'],
  ['omoda', 'e5', '/images/models/omoda/omoda-e5-2026.webp'],
  ['omoda', 'o7', '/images/models/omoda/omoda-o7-2026.webp'],
  ['kaiyi', 'x3', '/images/models/kaiyi/kaiyi-x3-2026.webp'],
  ['kaiyi', 'x3-pro', '/images/models/kaiyi/kaiyi-x3-pro-2026.webp'],
  ['kaiyi', 'x7-pro', '/images/models/kaiyi/kaiyi-x7-pro-2026.webp'],
  ['kaiyi', 'x7-hybrid', '/images/models/kaiyi/kaiyi-x7-hybrid-2026.webp'],
  ['chery', 'himla', '/images/models/chery/chery-himla-2026.webp'],
  ['chery', 'tiggo-7-pro', '/images/models/chery/chery-tiggo-7-pro-2026.webp'],
  ['jac', 't9', '/images/models/jac/jac-t9-2026.jpg'],
  ['jac', 'js6-phev', '/images/models/jac/jac-js6-phev-2026.webp'],
  ['byd', 'shark', '/images/models/byd/byd-shark-2026.webp'],
  ['byd', 'atto-2-dm-i', '/images/models/byd/byd-atto-2-dm-i-2026.webp'],
  ['byd', 'seal-5-dm-i', '/images/models/byd/byd-seal-5-dm-i-2026.webp'],
  ['byd', 'seal-u-dm-i', '/images/models/byd/byd-seal-u-dm-i-2026.webp'],
  ['changan', 'cs55-plus', '/images/models/changan/changan-cs55-plus-2026.webp'],
  ['changan', 'eado-plus', '/images/models/changan/changan-eado-plus-2026.webp'],
  ['chery', 'tiggo-4-hybrid', '/images/models/chery/chery-tiggo-4-hybrid-2026.jpg'],
  ['haval', 'h7', '/images/models/haval/haval-h7-2026.jpg'],
  ['haval', 'h7-hev', '/images/models/haval/haval-h7-hev-2026.jpg'],
  ['haval', 'jolion-hev', '/images/models/haval/haval-jolion-hev-2026.jpg'],
  ['changan', 'deepal-s05', '/images/models/deepal/deepal-s05-2026.webp'],
  ['leapmotor', 'b10', '/images/models/leapmotor/leapmotor-b10-2026.jpg'],
  ['leapmotor', 'c10', '/images/models/leapmotor/leapmotor-c10-2026.webp'],
  ['tank', 'tank-300', '/images/models/tank/tank-300-2026.jpg'],
  ['geely', 'icon', '/images/models/geely/geely-icon-2026.webp'],
  ['geely', 'ex5', '/images/models/geely/geely-ex5-2026.webp'],
  ['lynk-co', '06', '/images/models/lynk-co/lynk-co-06-2026.webp'],
  ['byd', 'ti7', '/images/models/byd/byd-ti7-2026.webp'],
  ['mg', 'mg-zs-hybrid', '/images/models/mg/mg-zs-hybrid-2026.jpg'],
  ['mg', 'mg-3-hybrid', '/images/models/mg/mg-3-hybrid-2026.webp'],
  ['mg', 'mg-hs-hybrid', '/images/models/mg/mg-hs-hybrid-2026.webp'],
  ['dongfeng', 'box-430', '/images/models/dongfeng/dongfeng-box-430-2026.webp'],
  ['ora', 'ora-5-hev', '/images/models/haval/ora-5-hev-2026.jpg'],
  ['jac', 'e30x', '/images/models/jac/jac-e30x-2026.jpg'],
  ['jmev', 'easy-3', '/images/models/jmev/jmev-easy-3-2026.webp'],
  ['forthing', 't5-evo', '/images/models/forthing/forthing-t5-evo-2026.webp'],
  ['forthing', 't5-hev', '/images/models/forthing/forthing-t5-hev-2026.webp'],
  ['forthing', 't5-mt', '/images/models/forthing/forthing-t5-mt-2026.webp'],
  ['forthing', 'friday', '/images/models/forthing/forthing-friday-2026.jpg'],
  ['forthing', 's7-reev', '/images/models/forthing/forthing-s7-reev-2026.webp'],
  ['gac', 'aion-ut', '/images/models/gac/gac-aion-ut-2026.jpg'],
  ['gac', 'aion-v', '/images/models/gac/gac-aion-v-2026.webp'],
  ['gac', 'aion-es', '/images/models/gac/gac-aion-es-2026.jpg'],
  ['gac', 's7', '/images/models/gac/gac-s7-2026.webp'],
  ['gac', 'emkoo', '/images/models/gac/gac-emkoo-2026.webp'],
  ['gac', 'gs4', '/images/models/gac/gac-gs4-2026.webp'],
  ['gac', 'gs8', '/images/models/gac/gac-gs8-2026.webp'],
  ['gac', 'empow', '/images/models/gac/gac-empow-2026.jpg'],
  ['gac', 'gs3-emzoom', '/images/models/gac/gac-gs3-emzoom-2026.webp'],
  ['arcfox', 't1', '/images/models/arcfox/arcfox-t1-2026.webp'],
  ['arcfox', 's5', '/images/models/arcfox/arcfox-s5-2026.webp'],
  ['arcfox', 't5', '/images/models/arcfox/arcfox-t5-2026.jpg'],
  ['arcfox', 'kaola-s', '/images/models/arcfox/arcfox-kaola-s-2026.webp'],
  ['maxus', 't60-max', '/images/models/maxus/maxus-t60-max-2026.jpg'],
  ['maxus', 't60-cs', '/images/models/maxus/maxus-t60-cs-2026.webp'],
  ['maxus', 't60', '/images/models/maxus/maxus-t60-ma-2026.webp'],
  ['maxus', 'eterron-9', '/images/models/maxus/maxus-eterron-9-2026.webp'],
  ['maxus', 'edeliver-5', '/images/models/maxus/maxus-edeliver-5-2026.webp'],
  ['maxus', 'edeliver-9', '/images/models/maxus/maxus-edeliver-9-2026.jpg'],
  ['maxus', 'd90', '/images/models/maxus/maxus-d90-2026.webp'],
  ['jmc', 'grand-avenue-gl-slx', '/images/models/jmc/jmc-grand-avenue-gl-slx-2026.webp'],
  ['jmc', 'grand-avenue-pro', '/images/models/jmc/jmc-grand-avenue-pro-2026.jpg'],
  ['jmc', 'n900', '/images/models/jmc/jmc-n900-2026.jpg'],
  ['shineray', 't30', '/images/models/shineray/shineray-t30-2026.webp'],
  ['shineray', 't50', '/images/models/shineray/shineray-t50-2026.webp'],
  ['shineray', 't52', '/images/models/shineray/shineray-t52-2026.webp'],
  ['shineray', 't50-box', '/images/models/shineray/shineray-t50-box-2026.webp'],
  ['shineray', 'm7-furgon', '/images/models/shineray/shineray-m7-furgon-2026.webp'],
  ['shineray', 'm7-van', '/images/models/shineray/shineray-m7-van-2026.webp'],
] as const;

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function localFile(src: string): string {
  assert.equal(src.startsWith('/'), true, src);
  assert.equal(src.includes('..'), false, src);
  const file = path.join(PUBLIC_DIR, src.slice(1));
  assert.equal(file.startsWith(PUBLIC_DIR + path.sep), true, src);
  return file;
}

function assertPng192(file: string): void {
  const buf = readFileSync(file);
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file);
  assert.equal(buf.readUInt32BE(16), 192, file);
  assert.equal(buf.readUInt32BE(20), 192, file);
}

function assertResolvableImage(src: string, label: string): void {
  if (/^https:\/\//.test(src)) {
    assert.equal(ALLOWED_REMOTE_IMAGES.has(src), true, `${label}: URL remota no permitida ${src}`);
    return;
  }
  assert.equal(src.startsWith('data:'), false, `${label}: no es un archivo ${src}`);
  assert.equal(existsSync(localFile(src)), true, `${label}: falta public${src}`);
}

describe('imágenes publicadas', () => {
  it('cada ficha apunta a un archivo del repo o a una URL remota permitida', () => {
    const models = getAllModels();
    assert.ok(models.length > 0);
    for (const model of models) {
      assertResolvableImage(model.imagen, model.id);
      if (SIN_FOTO.has(model.id)) {
        assert.equal(model.imagen, '/images/models/placeholder.svg', model.id);
      } else {
        assert.notEqual(model.imagen, '/images/models/placeholder.svg', model.id);
      }
    }
  });

  it('cada marca publicada tiene logo en un archivo, una URL permitida o el fallback', () => {
    for (const brand of getBrands()) {
      const logo = getBrandLogo(brand.name);
      if (logo.startsWith('data:image/svg+xml')) continue;
      assertResolvableImage(logo, brand.slug);
    }

    for (const slug of ['jetour', 'soueast', 'omoda', 'kaiyi']) {
      const logo = `/images/brands/logos/${slug}-logo.png`;
      assert.equal(getBrandLogo(slug), logo);
      assert.equal(existsSync(localFile(logo)), true, logo);
    }
  });

  it('cada marca con página publicada tiene su PNG de logo en public/', () => {
    const brands = getBrands();
    assert.ok(brands.length > 0);
    for (const brand of brands) {
      const logo = `/images/brands/logos/${brand.slug}-logo.png`;
      assert.equal(getBrandLogo(brand.name), logo, brand.name);
      const file = localFile(logo);
      assert.equal(existsSync(file), true, `${brand.slug}: falta public${logo}`);
      assertPng192(file);
    }
  });

  it('las fichas nuevas muestran la foto oficial, con alt y crédito', () => {
    assert.equal(NUEVAS.length, 79);
    for (const [brand, slug, src] of NUEVAS) {
      const model = getModelBySlugs(brand, slug);
      assert.ok(model, `${brand}/${slug}`);
      assert.equal(model.imagen, src);
      assert.equal(existsSync(localFile(src)), true, src);
      const meta = modelPhotoMeta[model.id];
      assert.ok(meta, model.id);
      assert.equal(modelPhotoAlt(model), meta.alt);
      assert.match(meta.alt, new RegExp(model.nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      assert.equal(modelPhotoCredit(model.id), meta.credit);
      assert.match(meta.credit, /^Imagen: /);

      const html = renderToStaticMarkup(createElement(ModelDetail, { model }));
      assert.match(html, new RegExp(`src="${src}"`));
      assert.match(html, new RegExp(`alt="${meta.alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
      assert.match(html, new RegExp(`<figcaption[^>]*>${escapeHtml(meta.credit)}</figcaption>`));
    }
  });
});

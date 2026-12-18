'use client';

import React, { useState } from 'react';
import { ArrowRightIcon, MagnifyingGlassIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import type { brandDirectory } from '@/data/editorial/marcas';

type Brands = ReturnType<typeof brandDirectory>;
const columns = 'lg:grid lg:grid-cols-[22%_30%_1fr] lg:items-center lg:gap-4';
const limit = 3;

function normalize(value: string) {
  return value.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function filterDirectory(brands: Brands, query: string) {
  const term = normalize(query);
  if (!term) return brands;
  return brands.flatMap((brand) => {
    if ([brand.name, brand.group].some((text) => normalize(text).includes(term))) return [brand];
    const models = brand.models.filter(({ label }) => normalize(label).includes(term));
    return models.length ? [{ ...brand, models }] : [];
  });
}

function countModels(count: number) {
  return count + (count === 1 ? ' modelo' : ' modelos');
}

function BrandRow({ brand, searching }: { brand: Brands[number]; searching: boolean }) {
  const [open, setOpen] = useState(searching);
  const [expanded, setExpanded] = useState(false);
  const { slug, name, group, models, href } = brand;
  const id = 'modelos-' + slug;
  const more = models.length - limit;
  const Toggle = open ? MinusIcon : PlusIcon;
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={brand.logo} alt="" width={48} height={48} className="size-12 shrink-0 object-contain" />
  );

  return (
    <li className={columns + ' px-4 lg:px-6 lg:py-4 last:rounded-b-2xl hover:bg-gray-50'}>
      <a href={href} className="hidden lg:flex items-center gap-3 font-bold text-lg hover:text-primary-700">
        {logo}{name}<ArrowRightIcon className="size-4 text-primary-700" />
      </a>
      <span className="hidden lg:block text-[15px] text-gray-600">{group}</span>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 py-4 text-left lg:hidden">
        {logo}
        <span className="flex-1">
          <strong className="block text-lg">{name}</strong>
          <span className="block text-sm text-gray-600">{group}</span>
          <span className="text-xs font-semibold text-gray-600">{countModels(models.length)}</span>
        </span>
        <Toggle className="size-5 shrink-0 text-primary-700" />
      </button>
      <div id={id} className={(open ? 'flex' : 'hidden') + ' lg:flex flex-wrap items-center gap-2 pb-4 lg:pb-0'}>
        {models.map((model, i) => (
          <a key={model.href} href={model.href} aria-label={model.label}
            className={'inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-2.5 lg:py-1.5 text-sm font-medium hover:border-primary-600 hover:text-primary-700 ' +
              (i >= limit && !expanded && !searching ? 'lg:hidden' : '')}>
            {model.name}
          </a>
        ))}
        {more > 0 && !searching && (
          <button type="button" aria-expanded={expanded}
            aria-label={expanded ? 'Mostrar menos modelos de ' + name : 'Ver ' + countModels(more) + ' más de ' + name}
            onClick={() => setExpanded(!expanded)}
            className="hidden lg:block rounded-full px-3 py-1.5 text-sm font-bold bg-red-50 text-primary-700 hover:bg-red-100">
            {expanded ? 'Ver menos' : '+' + more}
          </button>
        )}
        <a href={href} className="w-full pt-3 pb-1 font-semibold text-primary-700 lg:hidden">Explorar {name} →</a>
      </div>
    </li>
  );
}

export default function BrandDirectory({ brands }: { brands: Brands }) {
  const [query, setQuery] = useState('');
  const results = filterDirectory(brands, query);
  const total = results.reduce((sum, brand) => sum + brand.models.length, 0);
  const searching = Boolean(normalize(query));

  return (
    <section id="representantes" aria-labelledby="titulo-representantes"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8">
      <h2 id="titulo-representantes" className="ac-title">¿Quién representa a cada marca en Argentina?</h2>
      <p className="mt-3 text-gray-600">
        Consultá el grupo o representante de cada marca y accedé a las fichas de sus modelos.
      </p>
      <div className="my-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full sm:max-w-md">
          <MagnifyingGlassIcon className="absolute left-4 top-3 size-5 text-gray-500" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            aria-label="Buscar por marca, modelo, grupo o representante"
            placeholder="Marca, modelo o grupo"
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-11 pr-3 text-base focus:outline-primary-600" />
        </label>
        <span role="status" className="text-sm font-semibold text-gray-600">
          {results.length} {results.length === 1 ? 'marca' : 'marcas'} · {countModels(total)}
        </span>
      </div>
      <div className="rounded-2xl border border-gray-200">
        <div aria-hidden="true" className={columns + ' hidden rounded-t-2xl bg-[#171A20] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white'}>
          <span>Marca</span><span>Grupo o representación en Argentina</span><span>Modelos en el catálogo</span>
        </div>
        <ul className="divide-y divide-gray-200">
          {results.map((brand) => (
            <BrandRow key={brand.slug + searching} brand={brand} searching={searching} />
          ))}
        </ul>
        {!results.length && (
          <div className="py-10 text-center">
            <p>No encontramos coincidencias.</p>
            <button type="button" onClick={() => setQuery('')} className="mt-3 font-bold text-primary-700 hover:underline">
              Ver todas las marcas
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

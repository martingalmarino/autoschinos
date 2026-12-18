'use client';

import React, { useState } from 'react';
import { ArrowUpRightIcon, MagnifyingGlassIcon, MinusIcon, PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export interface DirectoryBrand {
  name: string;
  href: string;
  logo: string;
  models: { label: string; href: string }[];
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function matchingBrands(brands: DirectoryBrand[], search: string) {
  const query = normalize(search);
  if (!query) return brands;
  return brands.map((brand) => ({
    ...brand,
    models: brand.models.filter((model) => normalize(model.label).includes(query)),
  })).filter((brand) => brand.models.length);
}

export default function ModelDirectory({ brands }: { brands: DirectoryBrand[] }) {
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string[]>([]);
  const matches = matchingBrands(brands, search);
  const total = matches.reduce((sum, brand) => sum + brand.models.length, 0);
  const searching = Boolean(normalize(search));
  const allOpen = matches.every((brand) => expanded.includes(brand.name));

  return (
    <nav aria-label="Todas las fichas del catálogo" id="fichas" className="mt-12 rounded-xl bg-[#f5f6f8] p-4 md:p-7 scroll-mt-24">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="ac-title">Fichas técnicas por marca</h2>
          <p className="mt-2 text-sm text-gray-600" aria-live="polite">
            {total} {total === 1 ? 'modelo' : 'modelos'} · {matches.length} {matches.length === 1 ? 'marca' : 'marcas'}
          </p>
        </div>
        <div className="relative md:w-80">
          <MagnifyingGlassIcon aria-hidden="true" className="absolute top-3 left-3 h-5 w-5 text-gray-500" />
          <input type="text" value={search} aria-label="Buscar ficha por marca o modelo"
            placeholder="Buscar marca o modelo" className="h-11 w-full rounded-lg border border-gray-300 bg-white px-10"
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Escape') setSearch(''); }} />
          {search && (
            <button type="button" aria-label="Limpiar búsqueda de fichas" className="absolute right-0 top-0 p-3"
              onClick={() => setSearch('')}>
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {!searching && (
        <button type="button" className="md:hidden min-h-11 font-semibold text-sm text-primary-700"
          onClick={() => setExpanded(allOpen ? [] : brands.map((brand) => brand.name))}>
          {allOpen ? 'Contraer todas' : 'Expandir todas'}
        </button>
      )}
      {!total && (
        <p className="mt-5 rounded-lg bg-white p-5 text-sm">
          No encontramos fichas con esa búsqueda.{' '}
          <button type="button" className="font-semibold text-primary-700 underline" onClick={() => setSearch('')}>
            Ver todas las fichas
          </button>
        </p>
      )}
      <div className="md:mt-6 md:columns-2 lg:columns-3 gap-5">
        {matches.map(({ name, href, logo, models }) => {
          const open = searching || expanded.includes(name);
          const id = 'fichas-' + href.split('/').pop();
          const Icon = open ? MinusIcon : PlusIcon;
          const heading = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 object-contain" />
              <span className="text-xl font-bold tracking-tight">{name}</span>
              <span className="text-xs text-gray-600">{models.length} {models.length === 1 ? 'modelo' : 'modelos'}</span>
            </>
          );
          return (
            <section key={name} className="mb-3 md:mb-5 break-inside-avoid rounded-[10px] bg-white px-4 md:px-5">
              <h3>
                {!searching && (
                  <button className="flex w-full items-center gap-3 py-3 text-left md:hidden" type="button"
                    aria-expanded={open} aria-controls={id}
                    onClick={() => setExpanded(open ? expanded.filter((item) => item !== name) : [...expanded, name])}>
                    {heading}
                    <Icon aria-hidden="true" className="ml-auto h-5 w-5 shrink-0 text-primary-700" />
                  </button>
                )}
                <a href={href} className={`${searching ? 'flex' : 'hidden md:flex'} items-center gap-3 py-4 hover:text-primary-700`}>
                  {heading}
                  <ArrowUpRightIcon aria-hidden="true" className="ml-auto h-4 w-4" />
                </a>
              </h3>
              <div id={id} className={open ? 'pb-2' : 'hidden md:block md:pb-2'}>
                <ul className="divide-y divide-gray-100 border-t border-gray-200">
                  {models.map((model) => (
                    <li key={model.href}>
                      <a href={model.href} aria-label={model.label}
                        className="group flex min-h-11 items-center justify-between gap-2 py-2 text-[15px] font-medium hover:text-primary-700 focus-visible:text-primary-700">
                        {model.label.startsWith(name + ' ') ? model.label.slice(name.length + 1) : model.label}
                        <ArrowUpRightIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-primary-700" />
                      </a>
                    </li>
                  ))}
                </ul>
                {!searching && <a className="flex min-h-11 items-center text-sm font-semibold text-primary-700 md:hidden" href={href}>Ver marca {name} →</a>}
              </div>
            </section>
          );
        })}
      </div>
    </nav>
  );
}

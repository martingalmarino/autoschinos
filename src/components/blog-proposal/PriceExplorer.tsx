'use client';

import React, { useState } from 'react';

export type PriceRow = {
  brand: string;
  model: string;
  version: string;
  price: string;
  kind: string;
  section: string;
};

function amount(price: string) {
  return Number(price.match(/[\d.]+/)?.[0].replaceAll('.', '') ?? 0);
}

export default function PriceExplorer({ rows }: { rows: PriceRow[] }) {
  const [brand, setBrand] = useState('');
  const [direction, setDirection] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const brands = [...new Set(rows.map((row) => row.brand))];
  const filtered = rows.filter((row) => !brand || row.brand === brand)
    .sort((a, b) => direction * (amount(a.price) - amount(b.price)));
  if (!rows.length) return null;

  return (
    <section className="my-6 rounded-xl border border-gray-200 p-4">
      <h2 className="text-xl font-bold">Precios por marca</h2>
      <div className="grid grid-cols-2 gap-3 my-4">
        <select className="input" aria-label="Marca" value={brand} onChange={(event) => {
          setBrand(event.target.value);
          setExpanded(false);
        }}>
          <option value="">Todas las marcas</option>
          {brands.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select className="input" aria-label="Orden de precios" value={direction}
          onChange={(event) => setDirection(Number(event.target.value))}>
          <option value={1}>Menor precio</option>
          <option value={-1}>Mayor precio</option>
        </select>
      </div>
      <p className="text-sm text-gray-600" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'registro' : 'registros'} en dólares. Sin bonificaciones.
      </p>
      <ul className="divide-y my-3">
        {filtered.slice(0, expanded ? filtered.length : 5).map((row, index) => (
          <li key={index}>
            <a href={'#' + row.section} className="flex gap-3 justify-between py-3 hover:text-primary-700">
              <span className="min-w-0"><strong>{row.model}</strong>
                <span className="block text-sm text-gray-600">{row.brand} · {row.version}</span>
              </span>
              <span className="text-right tabular-nums"><strong>US$ {row.price}</strong>
                <span className="block text-xs text-gray-600">{row.kind}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {filtered.length > 5 && (
        <button type="button" className="text-primary-700 font-semibold min-h-11" aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}>{expanded ? 'Ver menos' : 'Ver todos los precios'}</button>
      )}
    </section>
  );
}

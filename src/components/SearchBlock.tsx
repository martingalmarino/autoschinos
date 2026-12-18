'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { catalogHref } from '@/lib/catalog';
import type { SearchChoice } from '@/lib/listing-card';

type Choice = SearchChoice & { fuel?: string };

export default function SearchBlock({ choices }: { choices: Choice[] }) {
  const router = useRouter();
  const [brand, setBrand] = useState('');
  const [fuel, setFuel] = useState('');
  const [href, setHref] = useState('');
  const brands = [...new Set(choices.map((c) => c.brand))].sort((a, b) => a.localeCompare(b, 'es'));
  const range = choices.filter((c) => !brand || c.brand === brand);
  const fuels = [...new Set(range.flatMap((c) => c.fuel ? [c.fuel] : []))].sort();
  const models = range.filter((c) => !fuel || c.fuel === fuel).sort((a, b) => a.label.localeCompare(b.label, 'es'));

  function submit(event: React.FormEvent) {
    event.preventDefault();
    router.push(href || catalogHref({ marca: brand, combustible: fuel, sort: 'marca-asc', page: 1 }));
  }

  return (
    <section aria-label="Buscá tu próximo auto" className="relative -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <form onSubmit={submit} className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1.2fr_auto] items-end gap-3 p-4 md:p-6 border rounded-xl bg-white shadow-sm text-sm font-semibold">
        <label>Marca
          <select className="input mt-2" value={brand} onChange={(e) => { setBrand(e.target.value); setFuel(''); setHref(''); }}>
            <option value="">Todas</option>
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label>Motorización
          <select className="input mt-2" value={fuel} onChange={(e) => { setFuel(e.target.value); setHref(''); }}>
            <option value="">Todas</option>
            {fuels.map((f) => <option key={f}>{f}</option>)}
          </select>
        </label>
        <label className="col-span-2 md:col-span-1">Modelo
          <select className="input mt-2" value={href} onChange={(e) => setHref(e.target.value)}>
            <option value="">Todos los modelos</option>
            {models.map((m) => <option key={m.href} value={m.href}>{m.label}</option>)}
          </select>
        </label>
        <button type="submit" className="btn-primary col-span-2 md:col-span-1">{href ? 'Ver ficha' : 'Ver resultados'} →</button>
      </form>
    </section>
  );
}

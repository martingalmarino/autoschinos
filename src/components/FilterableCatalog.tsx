'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { ListingCard } from '@/lib/listing-card';
import ModelCard from '@/components/ModelCard';

interface FilterableCatalogProps {
  cards: ListingCard[];
}

export default function FilterableCatalog({ cards }: FilterableCatalogProps) {
  const [activeBrand, setActiveBrand] = useState<string>('Todas');

  const brands = useMemo(
    () => ['Todas', ...[...new Set(cards.map((card) => card.brand))].sort((a, b) => a.localeCompare(b, 'es'))],
    [cards]
  );

  const featured = useMemo(() => {
    const filtered =
      activeBrand === 'Todas'
        ? cards
        : cards.filter((card) => card.brand === activeBrand);
    return filtered.slice(0, 12);
  }, [cards, activeBrand]);

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-3 mb-4">
        {brands.map((brand) => (
          <button
            key={brand}
            type="button"
            aria-pressed={activeBrand === brand}
            onClick={() => setActiveBrand(brand)}
            className={`whitespace-nowrap px-4 min-h-11 rounded-full text-sm font-medium border transition-colors ${
              activeBrand === brand
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-700 border-gray-200 hover:border-primary-300'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((card) => (
          <ModelCard key={card.id} model={card} />
        ))}
      </div>

      <div className="text-center mt-8">
        <Link href="/catalogo" className="text-primary-600 hover:text-primary-700 font-semibold underline">
          Ver catálogo completo
        </Link>
      </div>
    </div>
  );
}

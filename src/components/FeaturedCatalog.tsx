import React from 'react';
import type { CarModel } from '@/lib/catalog';
import FilterableCatalog from '@/components/FilterableCatalog';
import MonthlyPricesLink from '@/components/MonthlyPricesLink';
import { getPosts, latestMonthlyPricesPost } from '@/lib/blog';
import { toListingCards } from '@/lib/listing-card';
import { getTotalBrandCount } from '@/lib/models';

interface FeaturedCatalogProps {
  models: CarModel[];
}

export default function FeaturedCatalog({ models }: FeaturedCatalogProps) {
  if (!models.length) return null;
  const cards = toListingCards(models);
  const prices = latestMonthlyPricesPost(getPosts());

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Autos chinos destacados en Argentina
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explorá modelos de las {getTotalBrandCount()} marcas disponibles en
            nuestro catálogo.
          </p>
        </div>
        {prices ? <MonthlyPricesLink post={prices} /> : null}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <FilterableCatalog cards={cards} />
        </div>
      </div>
    </section>
  );
}

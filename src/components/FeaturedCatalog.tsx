import React from 'react';
import type { CarModel } from '@/lib/catalog';
import FilterableCatalog from '@/components/FilterableCatalog';
import MonthlyPricesLink from '@/components/MonthlyPricesLink';
import { getPosts, latestMonthlyPricesPost } from '@/lib/blog';
import { catalogContentStamp, formatCatalogDate } from '@/lib/content-dates';
import { toListingCards } from '@/lib/listing-card';
import { getTotalBrandCount } from '@/lib/models';

interface FeaturedCatalogProps {
  models: CarModel[];
}

export default function FeaturedCatalog({ models }: FeaturedCatalogProps) {
  const cards = toListingCards(models);
  if (!cards.length) return null;
  const prices = latestMonthlyPricesPost(getPosts());

  return (
    <section className="pt-10 pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <h2 className="ac-title mb-2">
            Autos chinos destacados en Argentina
          </h2>
          <p className="text-gray-600">
            Explorá modelos de las {getTotalBrandCount()} marcas disponibles en
            el catálogo.
          </p>
        </div>
        {prices ? (
          <MonthlyPricesLink
            post={prices}
            updatedLabel={formatCatalogDate(catalogContentStamp().at)}
          />
        ) : null}
        <div className="mt-5">
          <FilterableCatalog cards={cards} />
        </div>
      </div>
    </section>
  );
}

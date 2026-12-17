import React from 'react';
import ModelCard from '@/components/ModelCard';
import type { CarModel } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import { toListingCards } from '@/lib/listing-card';

interface RelatedModelsProps {
  current: CarModel;
  models: CarModel[];
}

export default function RelatedModels({ current, models }: RelatedModelsProps) {
  if (models.length === 0) return null;

  return (
    <section className="py-16 bg-white" aria-labelledby="modelos-parecidos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="modelos-parecidos" className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Modelos parecidos al {displayName(current.brand, current.nombre)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {toListingCards(models).map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      </div>
    </section>
  );
}

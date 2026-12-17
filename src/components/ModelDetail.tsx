import React from 'react';
import Link from 'next/link';
import ContentSections from '@/components/ContentSections';
import ModelNotes from '@/components/ModelNotes';
import RelatedModels from '@/components/RelatedModels';
import TechnicalSheet from '@/components/TechnicalSheet';
import { modelEditorial } from '@/data/editorial/models';
import { getSheet } from '@/data/technical';
import { brandSlug, getAllModels, type CarModel } from '@/lib/models';
import { relatedModels } from '@/lib/related-models';
import { publicProfile } from '@/lib/technical/editorial';

interface ModelDetailProps {
  model: CarModel;
}

export default function ModelDetail({ model }: ModelDetailProps) {
  const brand = brandSlug(model.brand);
  const sheet = getSheet(model.id);
  const profile = publicProfile(model, sheet);
  const related = relatedModels(model, getAllModels());
  const facts = [
    profile.anio ? { label: 'Año', value: profile.anio } : null,
    profile.categoria ? { label: 'Categoría', value: profile.categoria } : null,
    profile.combustible ? { label: 'Combustible', value: profile.combustible } : null,
    profile.transmision ? { label: 'Transmisión', value: profile.transmision } : null,
  ].filter((fact): fact is { label: string; value: string } => fact !== null);

  return (
    <>
      <section className="relative bg-gradient-to-br from-gray-50 to-white pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={model.imagen}
                alt={`${model.brand} ${model.nombre}`}
                className="model-image-detail"
              />
            </div>
            <div>
              <h1 className="mt-2 mb-4">
                <span className="block text-lg font-medium text-primary-500">{model.brand}</span>
                {' '}
                <span className="block text-4xl md:text-5xl font-bold text-gray-900">{model.nombre}</span>
              </h1>
              {profile.descripcion && (
                <p className="text-xl text-gray-600 leading-relaxed mb-6">{profile.descripcion}</p>
              )}

              {facts.length > 0 && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {facts.map((fact) => (
                    <div key={fact.label} className="bg-white p-4 rounded-lg shadow-sm">
                      <span className="text-sm text-gray-500">{fact.label}</span>
                      <p className="font-bold text-gray-900">{fact.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {profile.precios.length > 0 && (
                <div className="bg-primary-50 border border-primary-200 p-6 rounded-xl mb-6 space-y-3">
                  <span className="text-sm text-primary-600 font-medium">Precio</span>
                  {profile.precios.map((price) => (
                    <div key={`${price.version}-${price.amount}`}>
                      <p className="text-lg md:text-xl font-bold text-primary-600 break-words">
                        {price.amount}
                        <span className="block text-sm font-semibold text-gray-800">
                          {price.version}
                        </span>
                      </p>
                      {price.bonificado && (
                        <p className="text-sm text-gray-700">Con bonificación: {price.bonificado}</p>
                      )}
                      <p className="text-sm text-gray-600">{price.note}</p>
                      {price.condiciones && (
                        <p className="text-sm text-gray-600">{price.condiciones}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {sheet ? <TechnicalSheet model={model} sheet={sheet} /> : null}

      <ContentSections sections={modelEditorial[model.id]?.sections ?? []} />
      <ModelNotes model={model} />

      <RelatedModels current={model} models={related} />

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">¿Te interesa este modelo?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Seguí explorando {model.brand} o volvé al catálogo completo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/marcas/${brand}`}
              className="bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-8 rounded-lg"
            >
              Ver más modelos {model.brand}
            </Link>
            <Link
              href="/catalogo"
              className="bg-gray-700 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-lg"
            >
              Ir al catálogo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

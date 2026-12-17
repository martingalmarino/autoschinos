import React from 'react';
import Link from 'next/link';
import { modelImageSize } from '@/data/model-image-sizes';
import { modelPhotoAlt } from '@/data/model-images';
import type { ListingCard } from '@/lib/listing-card';

interface ModelCardProps {
  model: ListingCard;
}

export default function ModelCard({ model }: ModelCardProps) {
  const ficha = model.label;
  const photoSize = modelImageSize(model.imagen);

  return (
    <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-center p-3 bg-gray-50 border-b border-gray-200">
        <span className="text-sm font-bold text-gray-800">{model.brand}</span>
        {model.categoria && (
          <>
            {' '}
            <span className="text-xs font-medium text-gray-500">{model.categoria}</span>
          </>
        )}
      </div>

      <div className="image-container-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={model.imagen}
          alt={modelPhotoAlt(model)}
          width={photoSize?.width}
          height={photoSize?.height}
          className="model-image-card"
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1 uppercase">
          <Link href={model.href} className="hover:text-primary-600">
            {ficha}
          </Link>
        </h3>
        {model.detalle && (
          <p className="text-sm text-gray-600 mb-3">{model.detalle}</p>
        )}
        <Link
          href={model.href}
          aria-label={`Ver ficha del ${ficha}`}
          className="inline-block bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 px-4 rounded text-sm transition-colors"
        >
          Ver ficha
        </Link>
      </div>
    </article>
  );
}

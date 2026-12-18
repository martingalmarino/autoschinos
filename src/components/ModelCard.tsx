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
    <article className="relative group min-w-0">
      <div className="flex justify-between items-center py-2">
        <span className="text-sm font-bold text-gray-800">{model.brand}</span>
        {model.categoria && (
          <>
            {' '}
            <span className="text-xs font-medium text-gray-500">{model.categoria}</span>
          </>
        )}
      </div>

      <div className="image-container-card rounded-lg bg-gray-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={model.imagen}
          alt={modelPhotoAlt(model)}
          width={photoSize?.width}
          height={photoSize?.height}
          loading="lazy" className="model-image-card mix-blend-multiply motion-safe:transition-transform group-hover:scale-[1.04]"
        />
      </div>

      <div className="pt-4">
        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-700">
          <Link href={model.href} aria-label={`Ver ficha del ${ficha}`} className="after:absolute after:inset-0 after:z-10">
            {ficha}
          </Link>
        </h3>
        {model.detalle && (
          <p className="text-sm text-gray-600 mb-3">{model.detalle}</p>
        )}
        <span className="font-semibold text-primary-700 text-sm">Ver ficha →</span>
      </div>
    </article>
  );
}

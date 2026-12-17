import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { BlogBlock, BlogKeyFactsBlock, BlogCalloutBlock, BlogTableBlock } from '@/lib/blog';
import { catalogHref } from '@/lib/blog-proposal';
import { getModelBySlugs } from '@/lib/models';
import { modelPhotoAlt } from '@/data/model-images';
import { displayName } from '@/lib/display-name';
import { publicCategory, publicFuel, publicTransmission } from '@/lib/technical/editorial';
import type { CarModel } from '@/lib/catalog';
import RichText from '@/components/blog-proposal/RichText';

function isPriceColumn(header: string): boolean {
  return /precio/i.test(header);
}

export function KeyFacts({ block }: { block: BlogKeyFactsBlock }) {
  return (
    <aside data-section="keyfacts" className="my-8 rounded-3xl bg-gray-900 px-5 py-5 text-white sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-300">
        <RichText text={block.title || 'Datos clave'} />
      </p>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {block.items.map((item) => (
          <div key={item.label}>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-gray-300">
              <RichText text={item.label} />
            </dt>
            <dd className="mt-1 text-lg font-semibold leading-snug">
              <RichText text={item.value} />
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function Callout({ block }: { block: BlogCalloutBlock }) {
  return (
    <aside data-section="callout" className="my-6 rounded-2xl border border-primary-200 bg-primary-50 px-5 py-4 text-gray-800">
      {block.title ? (
        <p className="font-semibold text-primary-900">
          <RichText text={block.title} />
        </p>
      ) : null}
      <p className={block.title ? 'mt-1' : undefined}>
        <RichText text={block.text} />
      </p>
    </aside>
  );
}

export function DataTable({ block }: { block: BlogTableBlock }) {
  return (
    <figure className="my-6" data-block="table">
      {block.caption ? (
        <figcaption className="mb-2 text-sm font-semibold text-gray-900">
          <RichText text={block.caption} />
        </figcaption>
      ) : null}
      <div className="md:overflow-hidden md:rounded-2xl md:border md:border-gray-200 md:bg-white">
        <table className="proposal-table">
          <thead>
            <tr>
              {block.headers.map((header) => (
                <th key={header} scope="col" className={isPriceColumn(header) ? 'is-price' : undefined}>
                  <RichText text={header} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={`${row[0]}-${rowIndex}`}>
                {row.map((cell, cellIndex) => {
                  const header = block.headers[cellIndex] || '';
                  return (
                    <td
                      key={`${header}-${cellIndex}`}
                      data-label={header}
                      className={isPriceColumn(header) ? 'is-price' : undefined}
                    >
                      <RichText text={cell} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note ? (
        <p className="mt-2 text-sm leading-6 text-gray-600">
          <RichText text={block.note} />
        </p>
      ) : null}
    </figure>
  );
}

export function ModelCards({ models, title = 'Modelos mencionados' }: { models: CarModel[]; title?: string }) {
  if (models.length === 0) return null;
  return (
    <section data-section="models" aria-label={title} className="mt-12">
      <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
      <p className="mt-1 text-sm text-gray-600">Fichas técnicas de los modelos mencionados.</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {models.map((model) => {
          const meta = [publicCategory(model), publicFuel(model), publicTransmission(model)].filter(Boolean);
          return (
            <li key={model.id}>
              <Link
                href={catalogHref(model)}
                className="flex h-full gap-3 rounded-2xl border border-gray-200 bg-white p-3 hover:border-gray-400"
              >
                <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                  <Image
                    src={model.imagen}
                    alt={modelPhotoAlt(model)}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{model.brand}</span>
                  <span className="text-base font-semibold text-gray-900">{model.nombre}</span>
                  {meta.length > 0 ? <span className="mt-1 text-sm text-gray-600">{meta.join(' · ')}</span> : null}
                  <span className="mt-auto pt-2 text-sm font-semibold text-primary-700">
                    Ver ficha del {displayName(model.brand, model.nombre)}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function BlockView({ block }: { block: BlogBlock }) {
  if (block.type === 'paragraph') {
    return (
      <p className="mb-4">
        <RichText text={block.text} />
      </p>
    );
  }
  if (block.type === 'subheading') {
    return (
      <h3 className="mb-3 mt-6 text-xl font-semibold text-gray-900">
        <RichText text={block.text} />
      </h3>
    );
  }
  if (block.type === 'list') {
    return (
      <ul className="mb-4 list-disc space-y-2 pl-5">
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === 'keyfacts') return <KeyFacts block={block} />;
  if (block.type === 'callout') return <Callout block={block} />;
  if (block.type === 'models') {
    const models = block.items.flatMap((item) => {
      const model = getModelBySlugs(item.brand, item.model);
      return model && model.noindex !== true ? [model] : [];
    });
    return <ModelCards models={models} title={block.title || 'Modelos mencionados'} />;
  }
  return <DataTable block={block} />;
}

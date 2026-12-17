import React from 'react';
import type { CatalogQuery } from '@/lib/catalog';
import { catalogHref } from '@/lib/catalog';
import type { ListingCard } from '@/lib/listing-card';
import ModelCard from '@/components/ModelCard';
import CatalogSort from '@/components/CatalogSort';

interface CatalogResultsProps {
  indexModels: ListingCard[];
  pageItems: ListingCard[];
  filteredCount: number;
  page: number;
  totalPages: number;
  query: CatalogQuery;
}

export function CatalogListing({
  indexModels,
  pageItems,
  page,
  totalPages,
  query,
}: Omit<CatalogResultsProps, 'filteredCount'>) {
  return (
    <>
      {pageItems.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            No encontramos modelos con esos filtros
          </h3>
          <p className="text-gray-600 mb-6">
            Probá limpiar los filtros o explorar el catálogo completo.
          </p>
          <a href="/catalogo" className="btn-primary inline-block">
            Ver todo el catálogo
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pageItems.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      )}

      <CatalogPagination page={page} totalPages={totalPages} query={query} />

      <nav aria-label="Todas las fichas del catálogo" className="mt-12">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Todas las fichas</h2>
        <p className="text-sm text-gray-600 mb-4">
          Índice de las {indexModels.length} fichas técnicas, con enlace directo a cada modelo.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {indexModels.map((model) => (
            <li key={model.id}>
              <a
                href={model.href}
                className="text-sm text-primary-700 hover:text-primary-800 underline"
              >
                {model.brand} {model.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default function CatalogResults({
  indexModels,
  pageItems,
  filteredCount,
  page,
  totalPages,
  query,
}: CatalogResultsProps) {
  return (
    <div className="lg:w-3/4">
      <div className="mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            Resultados de búsqueda
          </h2>
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-2 rounded-lg inline-block">
            Página {page} de {totalPages}
            <span className="sr-only">, {filteredCount} modelos</span>
          </span>
          <p className="mt-2 text-sm text-gray-600">
            <span className="font-medium">{filteredCount} modelos</span> encontrados
          </p>
        </div>
        <CatalogSort query={query} />
      </div>
      <CatalogListing
        indexModels={indexModels}
        pageItems={pageItems}
        page={page}
        totalPages={totalPages}
        query={query}
      />
    </div>
  );
}

function CatalogPagination({
  page,
  totalPages,
  query,
}: {
  page: number;
  totalPages: number;
  query: CatalogQuery;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Paginación del catálogo" className="flex flex-wrap justify-center items-center gap-2 mt-8">
      {page > 1 ? (
        <a
          href={catalogHref({ ...query, page: page - 1 })}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
        >
          Anterior
        </a>
      ) : (
        <span className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-400">
          Anterior
        </span>
      )}
      {pages.map((number) =>
        number === page ? (
          <span
            key={number}
            aria-current="page"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-sm font-medium bg-primary-500 text-white shadow-md"
          >
            {number}
          </span>
        ) : (
          <a
            key={number}
            href={catalogHref({ ...query, page: number })}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-sm font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
          >
            {number}
          </a>
        )
      )}
      {page < totalPages ? (
        <a
          href={catalogHref({ ...query, page: page + 1 })}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
        >
          Siguiente
        </a>
      ) : (
        <span className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-400">
          Siguiente
        </span>
      )}
    </nav>
  );
}

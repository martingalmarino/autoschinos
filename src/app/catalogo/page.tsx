import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import CatalogFilters from '@/components/CatalogFilters';
import CatalogResults from '@/components/CatalogResults';
import { catalogPageData } from '@/lib/catalog';
import { catalogMetadata, resolveCatalogRequest, type CatalogSearchParams } from '@/lib/catalog-seo';
import { toListingCards } from '@/lib/listing-card';
import { catalogFilterOptions } from '@/lib/catalog-options';
import { publishedModels } from '@/lib/models';

export const revalidate = 3600;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<CatalogSearchParams>;
}): Promise<Metadata> {
  return catalogMetadata(await searchParams);
}

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<CatalogSearchParams>;
}) {
  const request = resolveCatalogRequest(await searchParams);
  if (request.status === 404) notFound();

  const query = request.query;
  const models = publishedModels();
  const { filtered, totalPages, page, pageItems, indexModels } = catalogPageData(models, query);

  return (
    <SiteShell
      className="min-h-screen bg-white"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Catálogo', href: '/catalogo' },
      ]}
    >
      <section className="bg-gray-50 py-7 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Catálogo de Modelos
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl">
            {models.length} modelos de autos chinos con fichas técnicas, marcas y
            datos relevantes.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CatalogResults
            filters={<CatalogFilters query={{ ...query, page }} options={catalogFilterOptions(models)} />}
            indexModels={toListingCards(indexModels)}
            pageItems={toListingCards(pageItems)}
            filteredCount={filtered.length}
            page={page}
            totalPages={totalPages}
            query={{ ...query, page }}
          />
        </div>
      </section>
    </SiteShell>
  );
}

import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import CatalogFilters from '@/components/CatalogFilters';
import CatalogResults from '@/components/CatalogResults';
import { catalogPageData, parseCatalogQuery } from '@/lib/catalog';
import { toListingCards } from '@/lib/listing-card';
import { catalogFilterOptions } from '@/lib/catalog-options';
import { getAllModels, indexableModels } from '@/lib/models';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Catálogo Autos Chinos Argentina: Precios y Fichas 2026',
  description:
    'Catálogo de autos chinos en Argentina 2026: precios de referencia, fichas técnicas, SUV, sedanes, pick-ups y eléctricos.',
  alternates: { canonical: absoluteUrl('/catalogo') },
  openGraph: {
    title: 'Catálogo Autos Chinos Argentina: Precios y Fichas 2026 | autoschinos.ar',
    url: absoluteUrl('/catalogo'),
  },
};

type SearchParams = Record<string, string | string[] | undefined>;

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = parseCatalogQuery(await searchParams);
  const models = indexableModels(getAllModels());
  const { filtered, totalPages, page, pageItems, indexModels } = catalogPageData(models, query);

  return (
    <SiteShell
      className="min-h-screen bg-gray-50"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Catálogo', href: '/catalogo' },
      ]}
    >
      <section className="relative bg-gradient-to-br from-gray-50 to-white pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Catálogo de Modelos
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {models.length} modelos de autos chinos con fichas técnicas, marcas y
            datos relevantes.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <CatalogFilters query={{ ...query, page }} options={catalogFilterOptions(models)} />
            <CatalogResults
              indexModels={toListingCards(indexModels)}
              pageItems={toListingCards(pageItems)}
              filteredCount={filtered.length}
              page={page}
              totalPages={totalPages}
              query={{ ...query, page }}
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

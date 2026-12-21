import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import CatalogFilters from '@/components/CatalogFilters';
import CatalogResults from '@/components/CatalogResults';
import { catalogPageData, parseCatalogQuery } from '@/lib/catalog';
import { toListingCards } from '@/lib/listing-card';
import { catalogFilterOptions } from '@/lib/catalog-options';
import { publishedModels } from '@/lib/models';
import { absoluteUrl, ogImage } from '@/lib/site';

/** El footer enlaza notas del blog; la ruta ya es dinámica por searchParams. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Catálogo Autos Chinos Argentina: Precios y Fichas 2026',
  description:
    'Catálogo de autos chinos en Argentina: fichas técnicas de SUV, sedanes, pick-ups, eléctricos e híbridos, con filtros por marca y segmento.',
  alternates: { canonical: absoluteUrl('/catalogo') },
  openGraph: {
    title: 'Catálogo Autos Chinos Argentina: Precios y Fichas 2026 | autoschinos.ar',
    url: absoluteUrl('/catalogo'),
    images: ogImage(),
  },
};

type SearchParams = Record<string, string | string[] | undefined>;

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = parseCatalogQuery(await searchParams);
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

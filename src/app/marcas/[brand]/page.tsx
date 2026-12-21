import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import ModelCard from '@/components/ModelCard';
import JsonLd from '@/components/JsonLd';
import {
  brandSlug,
  getBrandBySlug,
  getModelsByBrand,
  getPublishedBrandNames,
  indexableModels,
  modelPath,
} from '@/lib/models';
import ContentSections from '@/components/ContentSections';
import RichText from '@/components/blog-proposal/RichText';
import { brandEditorial } from '@/data/editorial/brands';
import { getBrandDescription } from '@/lib/brand-info';
import { getBrandLogo, getBrandLogoCredit } from '@/lib/logo-utils';
import { displayName } from '@/lib/display-name';
import { brandPageSeo } from '@/lib/page-seo';
import { absoluteUrl, ogImage } from '@/lib/site';
import { breadcrumbJsonLd, itemListJsonLd } from '@/lib/json-ld';
import { toListingCards } from '@/lib/listing-card';

interface PageProps {
  params: Promise<{ brand: string }>;
}

/** El footer y los enlaces editoriales al blog dependen de publishAt. */
export const revalidate = 3600;

export function generateStaticParams() {
  return getPublishedBrandNames().map((name) => ({ brand: brandSlug(name) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand } = await params;
  const brandName = getBrandBySlug(brand);
  if (!brandName) return { title: 'Marca no encontrada' };
  const seo = brandPageSeo(brand, brandName);

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: absoluteUrl(`/marcas/${brand}`) },
    openGraph: {
      title: `${seo.title} | autoschinos.ar`,
      url: absoluteUrl(`/marcas/${brand}`),
      images: ogImage(getBrandLogo(brandName)),
    },
  };
}

export default async function BrandPage({ params }: PageProps) {
  const { brand } = await params;
  const brandName = getBrandBySlug(brand);
  if (!brandName) notFound();

  const allModels = getModelsByBrand(brandName);
  if (allModels.length === 0) notFound();
  const models = indexableModels(allModels);
  const description = getBrandDescription(brand, brandName);
  const logo = getBrandLogo(brandName);
  const logoCredit = getBrandLogoCredit(brandName);
  const seo = brandPageSeo(brand, brandName);

  return (
    <SiteShell
      className="min-h-screen bg-white"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Marcas', href: '/marcas' },
        { name: brandName, href: `/marcas/${brand}` },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Inicio', path: '/' },
          { name: 'Marcas', path: '/marcas' },
          { name: brandName, path: `/marcas/${brand}` },
        ])}
      />
      {models.length > 0 && (
        <JsonLd
          data={itemListJsonLd(
            `Modelos ${brandName}`,
            models.map((model) => ({
              name: displayName(model.brand, model.nombre),
              path: modelPath(model),
            }))
          )}
        />
      )}

      <section className="bg-gray-50 py-7 md:py-10 flow-root">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm:float-right sm:ml-5 mb-4 max-w-48">
            <figure className="text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo}
                alt={`Logo ${brandName}`}
                className="w-20 h-20 md:w-28 md:h-28 object-contain"
              />
              {logoCredit ? (
                <figcaption className="mt-2 text-xs text-gray-500">
                  <RichText text={logoCredit} />
                </figcaption>
              ) : null}
            </figure>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            {seo.h1}
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-4xl">
            {description}
          </p>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Catálogo {brandName}
            </h2>
            <p className="text-gray-600">
              {models.length}{' '}
              {models.length === 1 ? 'modelo disponible' : 'modelos disponibles'}
            </p>
          </div>

          {models.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {toListingCards(models).map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Todavía no hay modelos de {brandName}
              </h3>
              <p className="text-gray-600 mb-6">
                Mientras tanto podés explorar el catálogo completo.
              </p>
              <Link href="/catalogo" className="btn-primary inline-block">
                Ir al catálogo
              </Link>
            </div>
          )}
        </div>
      </section>

      <ContentSections sections={brandEditorial[brand]?.sections ?? []} />
    </SiteShell>
  );
}

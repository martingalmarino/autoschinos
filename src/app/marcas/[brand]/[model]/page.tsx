import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import ModelDetail from '@/components/ModelDetail';
import JsonLd from '@/components/JsonLd';
import {
  brandSlug,
  getAllModels,
  getModelBySlugs,
  modelSlug,
} from '@/lib/models';
import { absoluteUrl } from '@/lib/site';
import { breadcrumbJsonLd, vehicleJsonLd } from '@/lib/json-ld';
import { getSheet } from '@/data/technical';
import { modelCrumbs, modelPageSeo, modelRobots } from '@/lib/page-seo';
import { publicProfile } from '@/lib/technical/editorial';

interface PageProps {
  params: Promise<{ brand: string; model: string }>;
}

/** Notas del modelo, lista de precios vigente y footer: dependen de publishAt. */
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllModels().map((m) => ({
    brand: brandSlug(m.brand),
    model: modelSlug(m.nombre),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand, model: modelParam } = await params;
  const model = getModelBySlugs(brand, modelParam);
  if (!model) return { title: 'Modelo no encontrado' };

  const profile = publicProfile(model, getSheet(model.id));
  const { title, description } = modelPageSeo(model, profile);
  const robots = modelRobots(model);

  return {
    title,
    description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: absoluteUrl(`/marcas/${brand}/${modelParam}`),
    },
    openGraph: {
      title: `${title} | autoschinos.ar`,
      images: [{ url: absoluteUrl(model.imagen) }],
    },
  };
}

export default async function ModelPage({ params }: PageProps) {
  const { brand, model: modelParam } = await params;
  const model = getModelBySlugs(brand, modelParam);
  if (!model) notFound();

  const crumbs = modelCrumbs(model);

  return (
    <SiteShell
      className="min-h-screen bg-gray-50"
      breadcrumbs={crumbs.map((item) => ({ name: item.name, href: item.path }))}
    >
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={vehicleJsonLd(model, crumbs[crumbs.length - 1].path)} />
      <ModelDetail model={model} />
    </SiteShell>
  );
}

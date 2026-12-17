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
import { publicProfile } from '@/lib/technical/editorial';

interface PageProps {
  params: Promise<{ brand: string; model: string }>;
}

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
  const year = profile.anio ? ` ${profile.anio}` : '';
  const subject = profile.precios.length ? 'Precio y ficha técnica' : 'Ficha técnica';
  const title = `${model.brand} ${model.nombre}${year}: ${subject} en Argentina`;
  const description = [
    `${model.brand} ${model.nombre}${year} en Argentina.`,
    profile.descripcion,
  ]
    .filter(Boolean)
    .join(' ');

  return {
    title,
    description,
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

  const path = `/marcas/${brand}/${modelParam}`;

  return (
    <SiteShell
      className="min-h-screen bg-gray-50"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Marcas', href: '/marcas' },
        { name: model.brand, href: `/marcas/${brand}` },
        { name: model.nombre, href: path },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Inicio', path: '/' },
          { name: 'Marcas', path: '/marcas' },
          { name: model.brand, path: `/marcas/${brand}` },
          { name: model.nombre, path },
        ])}
      />
      <JsonLd data={vehicleJsonLd(model, path)} />
      <ModelDetail model={model} />
    </SiteShell>
  );
}

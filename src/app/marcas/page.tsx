import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import BrandGrid from '@/components/BrandGrid';
import BrandDirectory from '@/components/BrandDirectory';
import { LinkedText } from '@/components/ContentSections';
import {
  MARCAS_DESCRIPTION,
  MARCAS_H1,
  MARCAS_TITLE,
  marcasIntroParagraphs,
  brandDirectory,
} from '@/data/editorial/marcas';
import { absoluteUrl, ogImage, pageTitle } from '@/lib/site';

/** El intro enlaza la nota de precios vigente; el footer también depende de publishAt. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: MARCAS_TITLE,
  description: MARCAS_DESCRIPTION,
  alternates: { canonical: absoluteUrl('/marcas') },
  openGraph: {
    title: pageTitle(MARCAS_TITLE),
    description: MARCAS_DESCRIPTION,
    url: absoluteUrl('/marcas'),
    images: ogImage(),
  },
  twitter: {
    title: pageTitle(MARCAS_TITLE),
    description: MARCAS_DESCRIPTION,
  },
};

export default function MarcasPage() {
  return (
    <SiteShell
      className="min-h-screen bg-white"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Marcas', href: '/marcas' },
      ]}
    >
      <section className="bg-gray-50 py-7 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            {MARCAS_H1}
          </h1>
          <div className="max-w-4xl space-y-3 text-left">
            {marcasIntroParagraphs().map((paragraph) => (
              <p key={paragraph} className="text-base md:text-lg leading-relaxed text-gray-600">
                <LinkedText text={paragraph} />
              </p>
            ))}
            <a href="#representantes" className="inline-block font-semibold text-primary-700 hover:underline">
              Ver grupos y representantes ↓
            </a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BrandGrid />
        </div>
      </section>

      <BrandDirectory brands={brandDirectory()} />
    </SiteShell>
  );
}

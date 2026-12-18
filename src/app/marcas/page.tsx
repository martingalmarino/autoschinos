import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import BrandGrid from '@/components/BrandGrid';
import ContentSections, { LinkedText } from '@/components/ContentSections';
import {
  MARCAS_DESCRIPTION,
  MARCAS_H1,
  MARCAS_TITLE,
  marcasIntroParagraphs,
  marcasSections,
} from '@/data/editorial/marcas';
import { absoluteUrl, pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: MARCAS_TITLE,
  description: MARCAS_DESCRIPTION,
  alternates: { canonical: absoluteUrl('/marcas') },
  openGraph: {
    title: pageTitle(MARCAS_TITLE),
    description: MARCAS_DESCRIPTION,
    url: absoluteUrl('/marcas'),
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
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BrandGrid />
        </div>
      </section>

      <ContentSections sections={marcasSections()} />
    </SiteShell>
  );
}

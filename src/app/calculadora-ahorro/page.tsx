import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import SavingsCalculator from '@/components/SavingsCalculator';
import {
  getCombustionModels,
  getElectrifiedModels,
} from '@/lib/efficiency-catalog';
import { absoluteUrl, ogImage } from '@/lib/site';

/** El footer enlaza notas del blog que dependen de publishAt. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Calculadora Ahorro Auto Eléctrico e Híbrido Argentina',
  description:
    'Calculá cuánto podés ahorrar con autos chinos eléctricos e híbridos frente a nafteros o diésel, comparando modelos de distintas marcas.',
  alternates: { canonical: absoluteUrl('/calculadora-ahorro') },
  openGraph: {
    title:
      'Calculadora Ahorro Auto Eléctrico e Híbrido Argentina | autoschinos.ar',
    url: absoluteUrl('/calculadora-ahorro'),
    images: ogImage(),
  },
};

export default function CalculadoraAhorroPage() {
  const electrified = getElectrifiedModels();
  const combustion = getCombustionModels();

  return (
    <SiteShell
      className="min-h-screen bg-white"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Calculadora de ahorro', href: '/calculadora-ahorro' },
      ]}
    >
      <section className="py-7 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Calculá tu ahorro energético
          </h1>
          <p className="text-lg text-gray-600 mb-3 max-w-3xl">
            Compará el costo de uso de un auto chino eléctrico o híbrido frente a uno naftero o diésel.
          </p>
          <p className="text-sm text-gray-500 max-w-3xl">
            Elegí modelos de distintas marcas, ajustá el precio del kWh y mirá el desglose y la proyección a varios años.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <p className="text-center text-gray-600 py-12">
                Cargando calculadora…
              </p>
            }
          >
            <SavingsCalculator
              electrifiedModels={electrified}
              combustionModels={combustion}
            />
          </Suspense>

          <p className="mt-10 text-xs text-gray-500 text-center max-w-3xl leading-relaxed">
            Estimación referencial de costo de energía/combustible. No incluye
            patente, seguro, mantenimiento ni precio de compra. Los consumos
            pueden ser estimados por segmento cuando la ficha no los publica.
            Los resultados varían según tarifas, estilo de manejo y versión del
            vehículo. Ver{' '}
            <Link href="/aviso-legal" className="underline">
              Aviso legal
            </Link>
            .
          </p>
        </div>
      </section>
    </SiteShell>
  );
}

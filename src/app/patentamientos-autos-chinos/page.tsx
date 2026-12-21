import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import ExternalLink from '@/components/ExternalLink';
import SourceList from '@/components/SourceList';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/json-ld';
import {
  DATASET_URL,
  LICENCIA_URL,
  METODOLOGIA_ANTES,
  METODOLOGIA_DESPUES,
  PATENTAMIENTOS_DESCRIPTION,
  PATENTAMIENTOS_H1,
  PATENTAMIENTOS_PATH,
  PATENTAMIENTOS_TITLE,
  faqPatentamientos,
  formatEntero,
  formatFechaCordoba,
  formatPorcentaje,
  loadPatentamientos,
  mesAnterior,
  nombreMes,
  nombreMesCorto,
  respuestaDirecta,
  type ConteoPublico,
} from '@/lib/patentamientos';
import { absoluteUrl, ogImage } from '@/lib/site';

/** Enlace a la nota de precios y footer: dependen de publishAt. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: PATENTAMIENTOS_TITLE },
  description: PATENTAMIENTOS_DESCRIPTION,
  alternates: { canonical: absoluteUrl(PATENTAMIENTOS_PATH) },
  openGraph: {
    title: PATENTAMIENTOS_TITLE,
    description: PATENTAMIENTOS_DESCRIPTION,
    url: absoluteUrl(PATENTAMIENTOS_PATH),
    images: ogImage(),
  },
  twitter: {
    title: PATENTAMIENTOS_TITLE,
    description: PATENTAMIENTOS_DESCRIPTION,
  },
};

export default function PatentamientosAutosChinosPage() {
  const data = loadPatentamientos();
  const faq = faqPatentamientos(data);
  const mes = nombreMes(data.ultimo.mes);
  const anterior = mesAnterior(data.meses, data.ultimo.mes);
  const variacion = anterior ? data.ultimo.chinos - anterior.chinos : 0;
  const variacionPct = anterior && anterior.chinos
    ? Math.round((variacion / anterior.chinos) * 1000) / 10
    : 0;
  const maxMes = Math.max(...data.meses.map((item) => item.chinos), 1);
  const maxProvincia = Math.max(...data.ultimo.provincias.map((item) => item.unidades), 1);

  const datasetLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Patentamientos de autos chinos en Argentina',
    description:
      'Inscripciones iniciales de autos y comerciales livianos de marcas chinas por mes, marca, modelo y provincia, elaboradas a partir de los datos abiertos de la DNRPA.',
    url: absoluteUrl(PATENTAMIENTOS_PATH),
    license: LICENCIA_URL,
    creator: { '@type': 'Organization', name: 'autoschinos.ar' },
    sourceOrganization: {
      '@type': 'GovernmentOrganization',
      name: 'Dirección Nacional de los Registros Nacionales de la Propiedad del Automotor y de Créditos Prendarios (DNRPA)',
    },
    isBasedOn: DATASET_URL,
    spatialCoverage: 'Argentina',
    temporalCoverage: `${data.acumulado.desde}/${data.acumulado.hasta}`,
    dateModified: data.fuente.consulta,
  };

  return (
    <SiteShell
      className="min-h-screen bg-white"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Patentamientos de autos chinos', href: PATENTAMIENTOS_PATH },
      ]}
    >
      <JsonLd data={datasetLd} />
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Inicio', path: '/' },
          { name: 'Patentamientos de autos chinos', path: PATENTAMIENTOS_PATH },
        ])}
      />

      <section className="py-7 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            {PATENTAMIENTOS_H1}
          </h1>
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            Patentamientos de {mes}
          </h2>
          <p className="text-lg text-gray-600 mb-3 max-w-3xl">{respuestaDirecta(data)}</p>
          <p className="text-sm text-gray-500 max-w-3xl">
            Fuente:{' '}
            <ExternalLink href={DATASET_URL} className="underline">
              DNRPA, inscripciones iniciales de autos, datos.jus.gob.ar
            </ExternalLink>{' '}
            (CC BY 4.0). Dataset publicado el {formatFechaCordoba(data.fuente.publicacionDataset)}.
            Consulta del {formatFechaCordoba(data.fuente.consulta)}.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Tarjeta
                titulo="Autos chinos patentados"
                valor={formatEntero(data.ultimo.chinos)}
                detalle={`${nombreMesCorto(data.ultimo.mes)} ${data.ultimo.mes.slice(0, 4)}`}
              />
              <Tarjeta
                titulo="Participación"
                valor={formatPorcentaje(data.ultimo.participacion)}
                detalle={`Sobre ${formatEntero(data.ultimo.denominador)} autos y comerciales livianos`}
              />
              <Tarjeta
                titulo="Acumulado del año"
                valor={formatEntero(data.acumulado.chinos)}
                detalle={`${nombreMesCorto(data.acumulado.desde)} a ${nombreMes(data.acumulado.hasta)}`}
              />
              <Tarjeta
                titulo="Variación mensual"
                valor={`${variacion > 0 ? '+' : ''}${formatEntero(variacion)}`}
                detalle={
                  anterior
                    ? `${formatPorcentaje(variacionPct)} contra ${nombreMes(anterior.mes)}`
                    : 'Sin mes anterior en la serie'
                }
              />
            </div>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Marcas chinas con más patentamientos en {mes}
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Participación dentro de las marcas chinas del mes. El acumulado va de{' '}
                {nombreMes(data.acumulado.desde)} a {nombreMes(data.acumulado.hasta)}.
              </p>
              <TablaRanking
                label={`Marcas chinas con más patentamientos en ${mes}`}
                filas={data.ultimo.marcas}
                columna="Marca"
              />
              <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4">
                Acumulado por marca
              </h3>
              <TablaRanking
                label="Acumulado de patentamientos de marcas chinas"
                filas={data.acumulado.marcas}
                columna="Marca"
              />
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Modelos chinos más patentados en {mes}
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Las versiones de un mismo modelo se suman. Solo se enlazan las fichas publicadas.
              </p>
              <TablaRanking
                label={`Modelos chinos más patentados en ${mes}`}
                filas={data.ultimo.modelos.slice(0, 20)}
                columna="Modelo"
              />
              <h3 className="text-lg font-bold text-gray-900 mt-8 mb-4">
                Acumulado por modelo
              </h3>
              <TablaRanking
                label="Acumulado de modelos chinos más patentados"
                filas={data.acumulado.modelos.slice(0, 20)}
                columna="Modelo"
              />
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Patentamientos de autos chinos por provincia
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Provincia del registro seccional donde se hizo la inscripción inicial, en {mes}.
              </p>
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0">
                <div className="space-y-3">
                  {data.ultimo.provincias.map((provincia) => (
                    <div key={provincia.nombre}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">
                          {provincia.nombre} · {formatPorcentaje(provincia.participacion)}
                        </span>
                        <span className="font-semibold text-gray-900 tabular-nums">
                          {formatEntero(provincia.unidades)}
                        </span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${(provincia.unidades / maxProvincia) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                Evolución mensual de los patentamientos de autos chinos en {data.ultimo.mes.slice(0, 4)}
              </h2>
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0">
                <div className="space-y-3">
                  {data.meses.map((item) => (
                    <div key={item.mes}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">
                          {nombreMesCorto(item.mes)} · {formatPorcentaje(item.participacion)}
                        </span>
                        <span className="font-semibold text-gray-900 tabular-nums">
                          {formatEntero(item.chinos)}
                        </span>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${(item.chinos / maxMes) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <TablaEvolucion meses={data.meses} />
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Metodología</h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                <p>
                  {METODOLOGIA_ANTES}
                  <ExternalLink href={DATASET_URL} className="underline">
                    datos.jus.gob.ar
                  </ExternalLink>
                  {METODOLOGIA_DESPUES}
                </p>
                <p>
                  Se cuentan las inscripciones iniciales registradas por la DNRPA. Para comparar
                  marcas y modelos también están{' '}
                  <Link href="/marcas" className="text-primary-600 font-semibold underline">
                    todas las marcas chinas
                  </Link>
                  , el{' '}
                  <Link href="/catalogo" className="text-primary-600 font-semibold underline">
                    catálogo
                  </Link>{' '}
                  y los{' '}
                  <Link
                    href="/blog/precios-autos-chinos-argentina-diciembre-2026"
                    className="text-primary-600 font-semibold underline"
                  >
                    precios de autos chinos
                  </Link>
                  .
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Fuentes</h2>
              <SourceList count={2}>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>
                    <ExternalLink href={DATASET_URL} className="underline">
                      DNRPA. Inscripciones iniciales de autos
                    </ExternalLink>
                    . Portal datos.jus.gob.ar. Licencia{' '}
                    <ExternalLink href={LICENCIA_URL} className="underline">
                      CC BY 4.0
                    </ExternalLink>
                    . Publicado el {formatFechaCordoba(data.fuente.publicacionDataset)}. Consultado el{' '}
                    {formatFechaCordoba(data.fuente.consulta)}.
                  </li>
                  <li>
                    Elaboración propia de autoschinos.ar a partir de ese dataset, con el recorte de
                    autos y comerciales livianos.
                  </li>
                </ul>
              </SourceList>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Preguntas frecuentes</h2>
              <div className="space-y-6">
                {faq.map((item) => (
                  <div key={item.question}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Tarjeta({ titulo, valor, detalle }: { titulo: string; valor: string; detalle: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0">
      <h3 className="font-bold text-gray-900 mb-2">{titulo}</h3>
      <p className="text-3xl font-bold text-primary-600 mb-1 tabular-nums">{valor}</p>
      <p className="text-sm text-gray-600">{detalle}</p>
    </div>
  );
}

function TablaRanking({
  label,
  filas,
  columna,
}: {
  label: string;
  filas: ConteoPublico[];
  columna: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0">
      <div className="proposal-table-scroll overflow-x-auto overscroll-x-contain">
        <table className="proposal-table" aria-label={label}>
          <thead>
            <tr>
              <th>#</th>
              <th>{columna}</th>
              <th>Unidades</th>
              <th>Sobre chinos</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((fila, index) => (
              <tr key={fila.clave}>
                <td>{index + 1}</td>
                <td>
                  {fila.href ? (
                    <Link href={fila.href} className="text-primary-600 font-semibold underline">
                      {fila.nombre}
                    </Link>
                  ) : (
                    fila.nombre
                  )}
                </td>
                <td>{formatEntero(fila.unidades)}</td>
                <td>{formatPorcentaje(fila.participacion)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TablaEvolucion({
  meses,
}: {
  meses: { mes: string; chinos: number; denominador: number; participacion: number }[];
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0">
      <div className="proposal-table-scroll overflow-x-auto overscroll-x-contain">
        <table className="proposal-table" aria-label="Evolución mensual de patentamientos de autos chinos">
          <thead>
            <tr>
              <th>Mes</th>
              <th>Chinos</th>
              <th>Autos y comerciales livianos</th>
              <th>Participación</th>
            </tr>
          </thead>
          <tbody>
            {meses.map((item) => (
              <tr key={item.mes}>
                <td>{nombreMes(item.mes)}</td>
                <td>{formatEntero(item.chinos)}</td>
                <td>{formatEntero(item.denominador)}</td>
                <td>{formatPorcentaje(item.participacion)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

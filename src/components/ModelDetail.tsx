import React from 'react';
import Link from 'next/link';
import ContentSections from '@/components/ContentSections';
import JsonLd from '@/components/JsonLd';
import MonthlyPricesLink from '@/components/MonthlyPricesLink';
import RelatedModels from '@/components/RelatedModels';
import TechnicalSheet from '@/components/TechnicalSheet';
import { modelEditorial } from '@/data/editorial/models';
import { getSheet } from '@/data/technical';
import { latestMonthlyPricesPost, getPosts } from '@/lib/blog';
import { displayName, startsWithBrand } from '@/lib/display-name';
import { faqJsonLd } from '@/lib/json-ld';
import { modelFaqs } from '@/lib/model-faq';
import { notesForModel } from '@/lib/model-links';
import { brandSlug, getAllModels, modelPath, type CarModel } from '@/lib/models';
import { relatedModels } from '@/lib/related-models';
import { priceIntro, publicProfile } from '@/lib/technical/editorial';
import { versionRows } from '@/lib/version-table';

interface ModelDetailProps {
  model: CarModel;
}

export default function ModelDetail({ model }: ModelDetailProps) {
  const brand = brandSlug(model.brand);
  const sheet = getSheet(model.id);
  const profile = publicProfile(model, sheet);
  const catalog = getAllModels();
  const related = relatedModels(model, catalog);
  const rivals = compareWith(model, related);
  const versions = versionRows(model, sheet);
  const showMotor = versions.some((row) => row.motor);
  const posts = getPosts();
  const notes = notesForModel(model, posts);
  const faqs = modelFaqs(model, sheet);
  const monthly = latestMonthlyPricesPost(posts);
  const intro = priceIntro(profile.precios);
  const facts = [
    profile.anio ? { label: 'Año', value: profile.anio } : null,
    profile.categoria ? { label: 'Categoría', value: profile.categoria } : null,
    profile.combustible ? { label: 'Combustible', value: profile.combustible } : null,
    profile.transmision ? { label: 'Transmisión', value: profile.transmision } : null,
  ].filter((fact): fact is { label: string; value: string } => fact !== null);

  return (
    <>
      <section className="relative bg-gradient-to-br from-gray-50 to-white pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={model.imagen}
                alt={displayName(model.brand, model.nombre)}
                className="model-image-detail"
              />
            </div>
            <div>
              <h1 className="mt-2 mb-4">
                {startsWithBrand(model.brand, model.nombre) ? (
                  <span className="block text-4xl md:text-5xl font-bold text-gray-900">
                    {displayName(model.brand, model.nombre)}
                  </span>
                ) : (
                  <>
                    <span className="block text-lg font-medium text-primary-500">{model.brand}</span>
                    {' '}
                    <span className="block text-4xl md:text-5xl font-bold text-gray-900">{model.nombre}</span>
                  </>
                )}
              </h1>
              {profile.descripcion && (
                <p className="text-xl text-gray-600 leading-relaxed mb-6">{profile.descripcion}</p>
              )}

              {facts.length > 0 && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {facts.map((fact) => (
                    <div key={fact.label} className="bg-white p-4 rounded-lg shadow-sm">
                      <span className="text-sm text-gray-500">{fact.label}</span>
                      <p className="font-bold text-gray-900">{fact.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {profile.precios.length > 0 ? (
                <div className="bg-primary-50 border border-primary-200 p-6 rounded-xl mb-6 space-y-3">
                  {intro && <p className="text-sm text-primary-700 font-medium">{intro}</p>}
                  {profile.precios.map((price) => (
                    <div key={`${price.version}-${price.amount}`}>
                      <p className="text-lg md:text-xl font-bold text-primary-600 break-words">
                        {price.amount}
                        <span className="block text-sm font-semibold text-gray-800">
                          {price.version}
                        </span>
                      </p>
                      {price.bonificado && (
                        <p className="text-sm text-gray-700">Con bonificación: {price.bonificado}</p>
                      )}
                      <p className="text-sm text-gray-600">{price.note}</p>
                      {price.condiciones && (
                        <p className="text-sm text-gray-600">{price.condiciones}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : monthly ? (
                <MonthlyPricesLink post={monthly} />
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {versions.length > 0 && (
        <section className="py-16 bg-white" aria-labelledby="versiones">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="versiones" className="text-3xl font-bold text-gray-900 mb-6">
              Versiones
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Versión</th>
                    {showMotor && (
                      <th scope="col" className="px-4 py-3 font-semibold">Motorización</th>
                    )}
                    <th scope="col" className="px-4 py-3 font-semibold">Precio</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {versions.map((row) => (
                    <tr key={`${row.version}-${row.precio}`} className="border-t border-gray-100">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">{row.version}</th>
                      {showMotor && <td className="px-4 py-3 text-gray-700">{row.motor}</td>}
                      <td className="px-4 py-3 text-gray-900">
                        {row.precio}
                        {row.bonificado && (
                          <span className="block text-gray-600">Con bonificación: {row.bonificado}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.fecha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {sheet ? <TechnicalSheet model={model} sheet={sheet} /> : null}

      {rivals.length >= 2 && (
        <section className="py-16 bg-gray-50" aria-labelledby="comparar-con">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="comparar-con" className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Comparar con
            </h2>
            <p className="text-gray-600 mb-6">Otros modelos del mismo segmento.</p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {rivals.map((item) => (
                <li key={item.id}>
                  <Link
                    href={modelPath(item)}
                    className="block rounded-xl border border-gray-200 bg-white px-5 py-4 font-semibold text-primary-600 hover:border-primary-300"
                  >
                    {displayName(item.brand, item.nombre)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContentSections sections={modelEditorial[model.id]?.sections ?? []} />

      <RelatedModels current={model} models={related} />

      {notes.length > 0 && (
        <section className="py-16 bg-white" aria-labelledby="notas-modelo">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="notas-modelo" className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Notas sobre el {displayName(model.brand, model.nombre)}
            </h2>
            <ul className="space-y-3">
              {notes.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="text-primary-600 underline font-medium">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="py-16 bg-gray-50" aria-labelledby="preguntas-ficha">
          <JsonLd data={faqJsonLd(faqs)} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="preguntas-ficha" className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Preguntas frecuentes
            </h2>
            <div className="space-y-6">
              {faqs.map((item) => (
                <article key={item.question}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">¿Te interesa este modelo?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Seguí explorando {model.brand} o volvé al catálogo completo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/marcas/${brand}`}
              className="bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-8 rounded-lg"
            >
              Ver más modelos {model.brand}
            </Link>
            <Link
              href="/catalogo"
              className="bg-gray-700 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-lg"
            >
              Ir al catálogo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function compareWith(current: CarModel, related: CarModel[]): CarModel[] {
  const others = related.filter((item) => item.brand !== current.brand);
  const pool = others.length >= 2 ? others : related;
  return pool.slice(0, 3);
}

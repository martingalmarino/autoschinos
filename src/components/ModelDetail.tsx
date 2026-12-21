import React from 'react';
import Link from 'next/link';
import ContentSections, { LinkedText } from '@/components/ContentSections';
import RichText from '@/components/blog-proposal/RichText';
import JsonLd from '@/components/JsonLd';
import ModelNotes from '@/components/ModelNotes';
import MonthlyPricesLink from '@/components/MonthlyPricesLink';
import RelatedModels from '@/components/RelatedModels';
import TechnicalSheet from '@/components/TechnicalSheet';
import { modelEditorial } from '@/data/editorial/models';
import { getSheet } from '@/data/technical';
import { latestMonthlyPricesPost, getPosts } from '@/lib/blog';
import { modelPhotoAlt, modelPhotoCredit } from '@/data/model-images';
import { modelImageSize } from '@/data/model-image-sizes';
import { compareWith } from '@/lib/compare-with';
import { displayName } from '@/lib/display-name';
import { faqJsonLd } from '@/lib/json-ld';
import { modelFaqs } from '@/lib/model-faq';
import { brandSlug, getAllModels, modelPath, type CarModel } from '@/lib/models';
import { fichaLandingSentence } from '@/lib/landings';
import { relatedModels } from '@/lib/related-models';
import { priceIntro, publicProfile, publicSections, visibleMoney } from '@/lib/technical/editorial';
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
  const rivals = compareWith(model, catalog, related);
  const photoSize = modelImageSize(model.imagen);
  const hasTechnicalData = sheet && (publicSections(sheet).length || profile.highlights.length || profile.precios.length);
  const versions = versionRows(model, sheet);
  const showMotor = versions.some((row) => row.motor);
  const posts = getPosts();
  const faqs = modelFaqs(model, sheet);
  const monthly = latestMonthlyPricesPost(posts);
  const intro = priceIntro(profile.precios);
  const name = displayName(model.brand, model.nombre);
  const editorialSections = modelEditorial[model.id]?.sections ?? [];
  const leadSections = editorialSections.filter((section) => /^(precio|versiones)\b/i.test(section.heading));
  const restSections = editorialSections.filter((section) => !leadSections.includes(section));
  const editorialVersions = leadSections.some((section) => /^versiones\b/i.test(section.heading));
  const photoCredit = modelPhotoCredit(model.id);
  const landingSentence = fichaLandingSentence(model);
  const facts = [
    profile.anio ? { label: 'Año', value: profile.anio } : null,
    profile.categoria ? { label: 'Categoría', value: profile.categoria } : null,
    profile.combustible ? { label: 'Combustible', value: profile.combustible } : null,
    profile.transmision ? { label: 'Transmisión', value: profile.transmision } : null,
  ].filter((fact): fact is { label: string; value: string } => fact !== null);

  return (
    <>
      <section className="pt-6 pb-4 md:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-10 items-center">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={model.imagen}
                alt={modelPhotoAlt(model)}
                width={photoSize?.width}
                height={photoSize?.height}
                fetchPriority="high"
                className="model-image-detail"
              />
              {photoCredit ? (
                <figcaption className="mt-2 text-xs text-gray-500">
                  <RichText text={photoCredit} />
                </figcaption>
              ) : null}
            </figure>
            <div>
              <h1 className="mt-2 mb-4">
                {name === `${model.brand} ${model.nombre}` ? (
                  <>
                    <span className="block ac-kicker">{model.brand}</span>
                    {' '}
                    <span className="block text-4xl md:text-5xl font-bold text-gray-900">{model.nombre}</span>
                  </>
                ) : (
                  <span className="block text-4xl md:text-5xl font-bold text-gray-900">
                    {name}
                  </span>
                )}
              </h1>
              {profile.descripcion && (
                <p className="text-lg text-gray-600 leading-relaxed mb-4">{profile.descripcion}</p>
              )}

              {profile.precios.length > 0 ? (
                <div className="border-t border-gray-200 pt-4 mb-4 space-y-4">
                  {intro && <p className="text-sm text-primary-700 font-medium">{intro}</p>}
                  {profile.precios.map((price) => (
                    <div key={`${price.version}-${price.amount}`}>
                      <p className="text-2xl md:text-3xl font-extrabold tracking-tight break-words">
                        {visibleMoney(price.amount)}
                        <span className="block text-sm font-semibold text-gray-800">
                          {price.version}
                        </span>
                      </p>
                      {price.bonificado && (
                        <p className="text-sm text-gray-700">Con bonificación: {visibleMoney(price.bonificado)}</p>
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
              {Boolean(hasTechnicalData) && <a className="btn-primary inline-block" href="#datos-tecnicos">Ver ficha técnica ↓</a>}
            </div>
          </div>
          {facts.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 p-5 rounded-xl bg-gray-900 text-white mt-7">
              {facts.map((fact) => (
                <div key={fact.label} className="min-w-0 px-3 border-l-2 border-primary-500 break-words">
                  <span className="text-sm text-gray-300">{fact.label}</span>
                  <p className="font-bold">{fact.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContentSections sections={leadSections} />

      {versions.length > 0 && !editorialVersions && (
        <section className="py-10 bg-white" aria-labelledby="versiones">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="versiones" className="text-3xl font-bold text-gray-900 mb-6">
              {versions.length > 1 ? `Versiones del ${name}` : `Versión del ${name}`}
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
                        {visibleMoney(row.precio)}
                        {row.bonificado && (
                          <span className="block text-gray-600">Con bonificación: {visibleMoney(row.bonificado)}</span>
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

      {sheet ? <div id="datos-tecnicos" className="scroll-mt-20"><TechnicalSheet model={model} sheet={sheet} /></div> : null}

      <ContentSections sections={restSections} />

      {rivals.length >= 2 && (
        <section className="py-10 bg-gray-50" aria-labelledby="comparar-con">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="comparar-con" className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Comparar el {name} con otros modelos
            </h2>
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

      {faqs.length > 0 && (
        <section className="py-10 bg-gray-50" aria-labelledby="preguntas-ficha">
          <JsonLd data={faqJsonLd(faqs)} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="preguntas-ficha" className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Preguntas frecuentes sobre el {name}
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

      <ModelNotes model={model} />

      {landingSentence ? (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gray-700 leading-relaxed">
              <LinkedText text={landingSentence} />
            </p>
          </div>
        </section>
      ) : null}

      <RelatedModels current={model} models={related} />

      <section className="py-10 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">¿Te interesa el {name}?</h2>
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

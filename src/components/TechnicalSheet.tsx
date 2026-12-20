import React from 'react';
import type { CarModel } from '@/lib/catalog';
import { modelEditorial } from '@/data/editorial/models';
import {
  publicHighlights,
  publicPrices,
  publicSections,
  quietEdition,
  sourceLabel,
} from '@/lib/technical/editorial';
import type { ModelSheet, Source, TechSection } from '@/lib/technical/types';
import { displayName } from '@/lib/display-name';
import ExternalLink from '@/components/ExternalLink';
import SourceList from '@/components/SourceList';

interface TechnicalSheetProps {
  model: CarModel;
  sheet: ModelSheet;
}

function sourceLine(source: Source | undefined): string | undefined {
  if (!source) return undefined;
  const edition = quietEdition(source);
  const label = sourceLabel(source);
  return edition ? `${label} · ${edition}` : label;
}

function editorialCovers(modelId: string, pattern: RegExp): boolean {
  return (modelEditorial[modelId]?.sections ?? []).some((section) => pattern.test(section.heading));
}

function isMeasure(section: TechSection): boolean {
  return section.id === 'dimensiones' || /^(dimensiones|medidas|caja)\b/i.test(section.titulo);
}

function isConsumption(section: TechSection): boolean {
  return /consumo/i.test(section.titulo) || section.hechos.some((fact) => /consumo/i.test(fact.etiqueta));
}

function hasCapacity(sections: TechSection[]): boolean {
  return sections.some((section) =>
    section.hechos.some((fact) => /carga|volumen|pbv|capacidad/i.test(fact.etiqueta))
  );
}

function FactList({
  sections,
  sources,
}: {
  sections: TechSection[];
  sources: Map<string, Source>;
}) {
  if (!sections.length) return null;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3 items-start">
      {sections.map((section) => (
        <details key={section.id} open className="min-w-0 border-t border-gray-200 py-3">
          <summary className="cursor-pointer text-lg font-bold py-2"><h3 className="inline">{section.titulo}</h3></summary>
          {section.intro && <p className="text-sm text-gray-600 mb-3">{section.intro}</p>}
          <dl className="divide-y divide-gray-100">
            {section.hechos.map((fact) => {
              const line = sourceLine(sources.get(fact.fuenteId));
              return (
                <div
                  key={`${fact.etiqueta}-${fact.valor}`}
                  className="grid grid-cols-1 sm:grid-cols-[minmax(9rem,34%)_1fr] gap-1 sm:gap-4 py-3"
                >
                  <dt className="text-sm font-medium text-gray-600">{fact.etiqueta}</dt>
                  <dd className="text-sm text-gray-900">
                    <span className="font-semibold">{fact.valor}</span>
                    {line && <span className="block text-xs text-gray-600 mt-1">{line}</span>}
                  </dd>
                </div>
              );
            })}
          </dl>
        </details>
      ))}
    </div>
  );
}

export default function TechnicalSheet({ model, sheet }: TechnicalSheetProps) {
  const sources = new Map(sheet.fuentes.map((source) => [source.id, source]));
  const secciones = publicSections(sheet);
  const highlights = publicHighlights(model);
  const precios = publicPrices(sheet);
  const cited = new Set(secciones.flatMap((section) => section.hechos.map((fact) => fact.fuenteId)));
  for (const price of sheet.precios) {
    if (precios.some((item) => item.version === price.version)) cited.add(price.fuenteId);
  }
  const fuentes = sheet.fuentes.filter((source) => cited.has(source.id));
  const name = displayName(model.brand, model.nombre);
  const liftMeasures = !editorialCovers(model.id, /medidas/i);
  const liftConsumption = !editorialCovers(model.id, /consumo/i);
  const measures = liftMeasures ? secciones.filter(isMeasure) : [];
  const consumption = liftConsumption
    ? secciones.filter((section) => !isMeasure(section) && isConsumption(section))
    : [];
  const main = secciones.filter((section) => !measures.includes(section) && !consumption.includes(section));
  const measureHeading = hasCapacity(measures)
    ? `Medidas y capacidad del ${name}`
    : `Medidas del ${name}`;

  if (!secciones.length && !highlights.length && !precios.length && !fuentes.length) return null;

  return (
    <>
      {(main.length > 0 || highlights.length > 0 || fuentes.length > 0) && (
        <section className="py-9 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="ac-title mb-6">Ficha técnica del {name}</h2>
            {highlights.length > 0 && (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg text-gray-700">
                    <span className="text-primary-700 mt-0.5" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            <FactList sections={main} sources={sources} />
            {fuentes.length > 0 && (
              <SourceList count={fuentes.length} className="mt-10">
                <ul className="space-y-3">
                  {fuentes.map((source) => {
                    const edition = quietEdition(source);
                    return (
                      <li key={source.id} className="text-sm text-gray-700">
                        {source.url ? (
                          <ExternalLink
                            href={source.url}
                            className="font-medium text-primary-600 underline break-all"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {sourceLabel(source)}
                          </ExternalLink>
                        ) : (
                          sourceLabel(source)
                        )}
                        {edition && <span className="block text-gray-500">{edition}</span>}
                      </li>
                    );
                  })}
                </ul>
              </SourceList>
            )}
          </div>
        </section>
      )}

      {consumption.length > 0 && (
        <section className="py-9 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="ac-title mb-6">Motor y consumo del {name}</h2>
            <FactList sections={consumption} sources={sources} />
          </div>
        </section>
      )}

      {measures.length > 0 && (
        <section className="py-9 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="ac-title mb-6">{measureHeading}</h2>
            <FactList sections={measures} sources={sources} />
          </div>
        </section>
      )}
    </>
  );
}

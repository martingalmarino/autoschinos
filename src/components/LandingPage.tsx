import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import ExternalLink from '@/components/ExternalLink';
import SourceList from '@/components/SourceList';
import ModelCard from '@/components/ModelCard';
import RichText from '@/components/blog-proposal/RichText';
import { TableScroll } from '@/components/blog-proposal/TableScroll';
import { tableCellTone } from '@/lib/blog-table';
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  faqJsonLd,
  itemListJsonLd,
} from '@/lib/json-ld';
import {
  landingDateLine,
  landingPriceCell,
  landingView,
  plainFaqAnswer,
  type LandingPath,
  type LandingRow,
} from '@/lib/landings';
import { absoluteUrl, ogImage } from '@/lib/site';

export function landingMetadata(path: LandingPath): Metadata {
  const { copy } = landingView(path);
  return {
    title: { absolute: copy.seo.title },
    description: copy.seo.description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: copy.seo.title,
      description: copy.seo.description,
      url: absoluteUrl(path),
      images: ogImage(),
    },
    twitter: {
      title: copy.seo.title,
      description: copy.seo.description,
    },
  };
}

function titleWithoutSuffix(title: string): string {
  return title.replace(/\s*\|\s*autoschinos\.ar$/, '');
}

function wideCellClass(header: string, value?: string): string {
  const tone = tableCellTone(header, value);
  return [tone === 'nowrap' ? 'is-nowrap' : 'is-text', /^precio$/i.test(header.trim()) ? 'is-price' : '']
    .filter(Boolean)
    .join(' ');
}

function WideCellText({ header, value, children }: { header: string; value: string; children?: React.ReactNode }) {
  if (tableCellTone(header, value) === 'text') {
    return <div className="proposal-table-text">{children ?? value}</div>;
  }
  return children ?? value;
}

function RankingTable({
  label,
  rows,
  kind,
  numbered,
  path,
}: {
  label: string;
  rows: LandingRow[];
  kind: 'baratos' | 'electricos' | 'hibridos' | 'chicos' | 'suv' | 'pickups';
  numbered: boolean;
  path: LandingPath;
}) {
  const priceSecond = kind !== 'chicos';
  const headers = [
    'Modelo',
    priceSecond ? 'Precio' : null,
    kind === 'hibridos' ? 'Tipo de sistema' : null,
    kind === 'suv' ? 'Tipo de SUV' : null,
    kind === 'pickups' ? 'Tipo' : null,
    kind === 'pickups' ? 'Cabina' : null,
    kind === 'chicos' ? 'Largo × ancho × alto' : null,
    kind === 'chicos' ? 'Carrocería' : null,
    kind === 'suv' || kind === 'pickups' ? 'Motorización' : null,
    kind === 'suv' || kind === 'pickups' ? 'Tracción' : null,
    kind === 'pickups' ? 'Carga útil' : null,
    kind !== 'chicos' ? 'Versión de entrada' : null,
    priceSecond ? null : 'Precio',
    kind === 'baratos' ? 'Tipo de precio' : null,
    kind === 'electricos' ? 'Autonomía declarada' : null,
    kind === 'electricos' ? 'Batería' : null,
    kind === 'baratos' || kind === 'chicos' ? 'Motorización' : null,
    kind === 'baratos' ? 'Fuente y vigencia' : null,
  ].filter((header): header is string => header != null);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 min-w-0">
      <div className="lg:hidden">
        <TableScroll label={label}>
          <table className="proposal-table" data-layout="wide" aria-label={label}>
            <thead>
              <tr>
                {headers.map((header) => (
                  <th key={header} scope="col" className={wideCellClass(header)}>
                    <WideCellText header={header} value={header}>{header}</WideCellText>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => {
                const modelLabel = numbered ? `${index + 1}. ${row.name}` : row.name;
                const values = [
                  modelLabel,
                  priceSecond ? landingPriceCell(row, path) : null,
                  kind === 'hibridos' ? row.system : null,
                  kind === 'suv' ? row.body : null,
                  kind === 'pickups' ? row.pickupKind : null,
                  kind === 'pickups' ? row.cabin : null,
                  kind === 'chicos' ? row.measures : null,
                  kind === 'chicos' ? row.body : null,
                  kind === 'suv' || kind === 'pickups' ? row.fuel : null,
                  kind === 'suv' || kind === 'pickups' ? row.traction : null,
                  kind === 'pickups' ? row.payload : null,
                  kind !== 'chicos' ? row.version : null,
                  priceSecond ? null : landingPriceCell(row, path),
                  kind === 'baratos' ? row.priceKind : null,
                  kind === 'electricos' ? row.autonomy : null,
                  kind === 'electricos' ? row.battery : null,
                  kind === 'baratos' || kind === 'chicos' ? row.fuel : null,
                  kind === 'baratos' ? row.priceNote : null,
                ].filter((value): value is string => value != null);
                return (
                  <tr key={row.id}>
                    {values.map((value, cellIndex) => {
                      const header = headers[cellIndex] ?? '';
                      const Cell = cellIndex === 0 ? 'th' : 'td';
                      const content = header === 'Modelo' ? (
                        <Link href={row.href} className="text-primary-600 font-semibold underline">
                          {modelLabel}
                        </Link>
                      ) : value;
                      return (
                        <Cell
                          key={`${header}-${cellIndex}`}
                          scope={cellIndex === 0 ? 'row' : undefined}
                          className={wideCellClass(header, value)}
                        >
                          <WideCellText header={header} value={value}>{content}</WideCellText>
                        </Cell>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableScroll>
      </div>
      <div className="hidden lg:block">
        <div className="proposal-table-scroll overflow-x-auto overscroll-x-contain">
          <table className="proposal-table" aria-label={label}>
            <thead>
              <tr>
                {numbered ? <th>#</th> : null}
                <th>Modelo</th>
                {kind !== 'chicos' ? <th>Precio</th> : null}
                {kind === 'hibridos' ? <th>Tipo de sistema</th> : null}
                {kind === 'suv' ? <th>Tipo de SUV</th> : null}
                {kind === 'pickups' ? <th>Tipo</th> : null}
                {kind === 'pickups' ? <th>Cabina</th> : null}
                {kind === 'chicos' ? <th>Largo × ancho × alto</th> : null}
                {kind === 'chicos' ? <th>Carrocería</th> : null}
                {kind === 'suv' || kind === 'pickups' ? <th>Motorización</th> : null}
                {kind === 'suv' || kind === 'pickups' ? <th>Tracción</th> : null}
                {kind === 'pickups' ? <th>Carga útil</th> : null}
                {kind !== 'chicos' ? <th>Versión de entrada</th> : null}
                {kind === 'chicos' ? <th>Precio</th> : null}
                {kind === 'baratos' ? <th>Tipo de precio</th> : null}
                {kind === 'electricos' ? <th>Autonomía declarada</th> : null}
                {kind === 'electricos' ? <th>Batería</th> : null}
                {kind === 'baratos' || kind === 'chicos' ? <th>Motorización</th> : null}
                {kind === 'baratos' ? <th>Fuente y vigencia</th> : null}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.id}>
                  {numbered ? <td>{index + 1}</td> : null}
                  <td>
                    <Link href={row.href} className="text-primary-600 font-semibold underline">
                      {row.name}
                    </Link>
                  </td>
                  {kind !== 'chicos' ? <td>{landingPriceCell(row, path)}</td> : null}
                  {kind === 'hibridos' ? <td>{row.system}</td> : null}
                  {kind === 'suv' ? <td>{row.body}</td> : null}
                  {kind === 'pickups' ? <td>{row.pickupKind}</td> : null}
                  {kind === 'pickups' ? <td>{row.cabin}</td> : null}
                  {kind === 'chicos' ? <td>{row.measures}</td> : null}
                  {kind === 'chicos' ? <td>{row.body}</td> : null}
                  {kind === 'suv' || kind === 'pickups' ? <td>{row.fuel}</td> : null}
                  {kind === 'suv' || kind === 'pickups' ? <td>{row.traction}</td> : null}
                  {kind === 'pickups' ? <td>{row.payload}</td> : null}
                  {kind !== 'chicos' ? <td>{row.version}</td> : null}
                  {kind === 'chicos' ? <td>{landingPriceCell(row, path)}</td> : null}
                  {kind === 'baratos' ? <td>{row.priceKind}</td> : null}
                  {kind === 'electricos' ? <td>{row.autonomy}</td> : null}
                  {kind === 'electricos' ? <td>{row.battery}</td> : null}
                  {kind === 'baratos' || kind === 'chicos' ? <td>{row.fuel}</td> : null}
                  {kind === 'baratos' ? <td>{row.priceNote}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {kind === 'baratos' ? (
        <p className="mt-2 max-w-[42rem] text-sm leading-6 text-gray-600">
          {rows
            .filter((row) => row.priceDetail)
            .map((row) => `${row.name}: ${row.priceDetail}.`)
            .join(' ')}
        </p>
      ) : null}
    </div>
  );
}

function ModelTexts({ rows, textos }: { rows: LandingRow[]; textos: Record<string, string> }) {
  return (
    <div className="space-y-4">
      {rows.map((row) => {
        const texto = textos[row.id];
        if (!texto) return null;
        return (
          <p key={row.id} className="text-gray-700 leading-relaxed">
            <RichText text={texto} />
          </p>
        );
      })}
    </div>
  );
}

export default function LandingPage({ path }: { path: LandingPath }) {
  const view = landingView(path);
  const { copy, rows, hev, phev, cards, faq, intro } = view;
  const kind =
    path === '/autos-chinos-mas-baratos-argentina'
      ? 'baratos'
      : path === '/autos-chinos-electricos-argentina'
        ? 'electricos'
        : path === '/autos-chinos-hibridos-argentina'
          ? 'hibridos'
          : path === '/autos-chinos-chicos-argentina'
            ? 'chicos'
            : path === '/suv-chinos-argentina'
              ? 'suv'
              : 'pickups';
  const listName = titleWithoutSuffix(copy.seo.title);
  const hevHeading = copy.secciones?.find((section) => section.id === 'hev')?.heading;
  const phevHeading = copy.secciones?.find((section) => section.id === 'phev')?.heading;

  return (
    <SiteShell
      className="min-h-screen bg-white"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: copy.seo.h1, href: path },
      ]}
    >
      <JsonLd
        data={collectionPageJsonLd({
          path,
          name: listName,
          description: copy.seo.description,
          datePublished: copy.actualizado,
          dateModified: copy.actualizado,
        })}
      />
      <JsonLd
        data={itemListJsonLd(
          listName,
          rows.map((row) => ({ name: row.name, path: row.href })),
          {
            id: `${absoluteUrl(path)}#itemlist`,
            itemListOrder: 'https://schema.org/ItemListOrderAscending',
          }
        )}
      />
      <JsonLd
        data={faqJsonLd(
          faq.map((item) => ({
            question: item.pregunta,
            answer: plainFaqAnswer(item.respuesta),
          }))
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { name: 'Inicio', path: '/' },
            { name: copy.seo.h1, path },
          ],
          `${absoluteUrl(path)}#breadcrumb`
        )}
      />

      <section className="py-7 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            {copy.seo.h1}
          </h1>
          <p className="text-sm text-gray-500 max-w-3xl mb-3">
            {landingDateLine(copy)}
          </p>
          <p className="text-lg text-gray-600 mb-3 max-w-3xl">
            <RichText text={intro} />
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {kind === 'hibridos' ? (
              <>
                <section id="hev">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-3">{hevHeading}</h2>
                  <RankingTable
                    label={hevHeading ?? 'Híbridos autorrecargables'}
                    rows={hev}
                    kind="hibridos"
                    numbered={false}
                    path={path}
                  />
                  <div className="mt-6">
                    <ModelTexts rows={hev} textos={copy.textos} />
                  </div>
                </section>
                <section id="phev">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-3">{phevHeading}</h2>
                  <RankingTable
                    label={phevHeading ?? 'Híbridos enchufables'}
                    rows={phev}
                    kind="hibridos"
                    numbered={false}
                    path={path}
                  />
                  <div className="mt-6">
                    <ModelTexts rows={phev} textos={copy.textos} />
                  </div>
                </section>
              </>
            ) : (
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  {kind === 'baratos'
                    ? 'Ranking de los autos chinos más baratos'
                    : kind === 'electricos'
                      ? 'Autos chinos eléctricos: modelos y precios'
                      : kind === 'chicos'
                        ? 'Autos chinos chicos: medidas y precios'
                        : kind === 'suv'
                          ? 'SUV chinos en Argentina: modelos y precios'
                          : 'Pick-ups chinas en Argentina: modelos y precios'}
                </h2>
                <RankingTable
                  label={copy.seo.h1}
                  rows={rows}
                  kind={kind}
                  numbered={kind === 'baratos'}
                  path={path}
                />
              </section>
            )}

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Modelos de la lista</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cards.map((card) => (
                  <ModelCard key={card.id} model={card} />
                ))}
              </div>
            </section>

            {kind !== 'hibridos' ? (
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">
                  {kind === 'baratos'
                    ? 'Los autos chinos baratos, uno por uno'
                    : kind === 'electricos'
                      ? 'Los autos chinos eléctricos, uno por uno'
                      : kind === 'chicos'
                        ? 'Los autos chinos chicos, uno por uno'
                        : kind === 'suv'
                          ? 'Los SUV chinos, uno por uno'
                          : 'Las pick-ups chinas, una por una'}
                </h2>
                <ModelTexts rows={rows} textos={copy.textos} />
              </section>
            ) : null}

            {copy.bloques?.map((bloque) => (
              <section key={bloque.heading}>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">{bloque.heading}</h2>
                <p className="text-gray-700 leading-relaxed">
                  <RichText text={bloque.texto} />
                </p>
              </section>
            ))}

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">{copy.metodologia.heading}</h2>
              <p className="text-gray-700 leading-relaxed">
                <RichText text={copy.metodologia.texto} />
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Preguntas frecuentes</h2>
              <div className="space-y-6">
                {faq.map((item) => (
                  <div key={item.pregunta}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.pregunta}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      <RichText text={item.respuesta} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Otras listas</h2>
              <ul className="space-y-2">
                {copy.otrasLandings.map((item) => (
                  <li key={item.url}>
                    <Link href={item.url} className="text-primary-600 font-semibold underline">
                      {item.texto}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-3">Fuentes</h2>
              <SourceList count={copy.fuentes.length}>
                <ul className="space-y-2 text-sm text-gray-700">
                  {copy.fuentes.map((source) => (
                    <li key={`${source.title}-${source.url ?? ''}`}>
                      {source.url ? (
                        <ExternalLink href={source.url} className="underline">
                          {source.title}
                        </ExternalLink>
                      ) : (
                        source.title
                      )}
                    </li>
                  ))}
                </ul>
              </SourceList>
            </section>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

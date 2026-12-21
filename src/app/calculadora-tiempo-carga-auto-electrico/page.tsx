import type { Metadata } from 'next';
import Link from 'next/link';
import ChargeTimeCalculator from '@/components/ChargeTimeCalculator';
import ExternalLink from '@/components/ExternalLink';
import JsonLd from '@/components/JsonLd';
import SiteShell from '@/components/SiteShell';
import { CHARGE_TIME_PATH, chargeTimeFaqs } from '@/data/charge-time-models';
import { chargeTimeChoices } from '@/lib/charge-time-catalog';
import { chargeTime, formatChargeTime, formatKw, formatKwh } from '@/lib/charge-time';
import { faqJsonLd } from '@/lib/json-ld';
import { absoluteUrl, ogImage } from '@/lib/site';

const TITLE = 'Tiempo de carga de autos eléctricos chinos';
const DESCRIPTION =
  'Calculá el tiempo de carga de un auto chino eléctrico o enchufable según el modelo, el tipo de cargador y el porcentaje de batería.';

/** Enlace a la nota de eléctricos y footer: dependen de publishAt. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(CHARGE_TIME_PATH) },
  openGraph: {
    title: `${TITLE} | autoschinos.ar`,
    description: DESCRIPTION,
    url: absoluteUrl(CHARGE_TIME_PATH),
    images: ogImage(),
  },
};

function scenario(batteryKwh: number, powerKw: number | null): string {
  if (!powerKw) return '—';
  const result = chargeTime({
    batteryKwh,
    carPowerKw: powerKw,
    chargerPowerKw: powerKw,
    startPct: 20,
    endPct: 80,
  });
  return result ? formatChargeTime(result.minutes) : '—';
}

export default function TiempoCargaPage() {
  const models = chargeTimeChoices();
  const sources = [...new Map(models.map((model) => [model.sourceUrl, model])).values()];

  return (
    <SiteShell
      className="min-h-screen bg-white"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Tiempo de carga', href: CHARGE_TIME_PATH },
      ]}
    >
      <JsonLd data={faqJsonLd(chargeTimeFaqs)} />

      <section className="py-7 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Tiempo de carga de un auto eléctrico
          </h1>
          <p className="text-lg text-gray-600 mb-3 max-w-3xl">
            Estimá cuánto tarda en cargar un auto chino eléctrico o enchufable según el modelo, el cargador y el
            porcentaje de batería.
          </p>
          <p className="text-sm text-gray-500 max-w-3xl">
            Esta herramienta calcula por modelo y cargador. La comparación entre modelos está en la nota de{' '}
            <Link href="/blog/autos-chinos-electricos-argentina" className="underline">
              autos chinos eléctricos en Argentina
            </Link>
            . Los datos son de fichas oficiales y la consulta de esta página es del 19/12/2026.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ChargeTimeCalculator models={models} />
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-700 leading-relaxed">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Tiempos estimados por modelo</h2>
          <p className="mb-4">
            La tabla usa el mismo supuesto para todos: del 20 % al 80 %, con un cargador que entrega la potencia máxima
            publicada del auto. El wallbox toma la potencia de corriente alterna. La carga rápida, la de corriente
            continua, cuando la ficha la publica.
          </p>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-900">
                <tr>
                  <th scope="col" className="border-b border-gray-200 px-3 py-2 font-semibold align-bottom">
                    Modelo
                  </th>
                  <th scope="col" className="border-b border-gray-200 px-3 py-2 font-semibold align-bottom">
                    Batería
                  </th>
                  <th scope="col" className="border-b border-gray-200 px-3 py-2 font-semibold align-bottom">
                    Wallbox 20–80 %
                  </th>
                  <th scope="col" className="border-b border-gray-200 px-3 py-2 font-semibold align-bottom">
                    DC 20–80 %
                  </th>
                </tr>
              </thead>
              <tbody>
                {models.map((model) => (
                  <tr key={model.id} className="odd:bg-white even:bg-gray-50">
                    <td className="border-b border-gray-100 px-3 py-2 align-top text-gray-800">
                      <Link href={model.href} className="text-primary-600 underline">
                        {model.brand} {model.name}
                      </Link>
                    </td>
                    <td className="border-b border-gray-100 px-3 py-2 align-top text-gray-800">
                      {formatKwh(model.batteryKwh)}
                    </td>
                    <td className="border-b border-gray-100 px-3 py-2 align-top text-gray-800">
                      {model.acKw ? `${scenario(model.batteryKwh, model.acKw)} a ${formatKw(model.acKw)}` : '—'}
                    </td>
                    <td className="border-b border-gray-100 px-3 py-2 align-top text-gray-800">
                      {model.dcKw ? `${scenario(model.batteryKwh, model.dcKw)} a ${formatKw(model.dcKw)}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Estimación con eficiencia del 90 %. No incluye el tiempo de conexión ni una curva propia de cada marca.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-gray-700 leading-relaxed">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Metodología</h2>
          <p>
            La energía recuperada es la batería multiplicada por el tramo de carga: batería × (porcentaje final −
            porcentaje inicial) / 100. La energía tomada de la red es esa cantidad dividida por 0,9, porque se asume una
            eficiencia de carga del 90 %.
          </p>
          <p>
            La potencia efectiva es la menor entre la potencia del auto, en corriente alterna o continua según el
            cargador, y la potencia del cargador. El tiempo es la energía de la red dividida por esa potencia.
          </p>
          <p>
            El tramo se parte en tres. Por debajo del 20 % se toma el 75 % de la potencia efectiva. Entre el 20 % y el
            80 %, el 100 %. Por encima del 80 %, el 50 %. Esos factores y la eficiencia son supuestos de esta
            calculadora, no una medición de cada modelo.
          </p>
          <p>
            Un ejemplo de control: 60 kWh, 7,4 kW, del 20 % al 80 %, recupera 36 kWh, toma 40 kWh de la red y da 5 h 24
            min. El resultado se muestra en horas y minutos, redondeado al minuto.
          </p>
          <p>
            Para el costo de uso frente a un naftero o un diésel, está la{' '}
            <Link href="/calculadora-ahorro" className="text-primary-600 underline">
              calculadora de ahorro
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-gray-700 leading-relaxed">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Fuentes</h2>
          <p className="mb-4">
            Cada modelo entra solo si la marca o su representante oficial en Argentina publica la batería y al menos una
            potencia de carga. La fecha es la de la consulta de esa fuente.
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-5">
            {sources.map((source) => (
              <li key={source.sourceUrl}>
                <ExternalLink href={source.sourceUrl} className="text-primary-600 underline break-all">
                  {source.sourceTitle}
                </ExternalLink>
                {', consultada el '}
                {source.consulted}.
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-10 bg-gray-50" aria-labelledby="preguntas-carga">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="preguntas-carga" className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Preguntas frecuentes
          </h2>
          <div className="space-y-6">
            {chargeTimeFaqs.map((item) => (
              <article key={item.question}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
                <p className="text-gray-700 leading-relaxed">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

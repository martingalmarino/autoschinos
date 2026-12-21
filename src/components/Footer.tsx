import React from 'react';
import Link from 'next/link';
import ExternalLink from '@/components/ExternalLink';
import { brandDirectory } from '@/data/editorial/marcas';
import { CONTACT_EMAIL } from '@/lib/site';

const LINK_CLASS = 'text-gray-300 hover:text-white transition-colors hover:underline';
const HEADING_CLASS = 'text-sm tracking-wider uppercase font-semibold text-white mb-4';

/** Lifan queda afuera hasta confirmar representación oficial. */
const FOOTER_BRAND_EXCLUSIONS = new Set(['lifan']);

/** Anchors SEO del bloque de marcas. Si entra una marca nueva, usa su nombre. */
const FOOTER_BRAND_ANCHORS: Record<string, string> = {
  baic: 'BAIC',
  byd: 'Autos BYD',
  changan: 'Changan en Argentina',
  chery: 'Modelos Chery',
  dfsk: 'DFSK',
  dongfeng: 'Dongfeng en Argentina',
  faw: 'Modelos FAW',
  foton: 'Foton en Argentina',
  geely: 'Geely en Argentina',
  'great-wall': 'Pick-ups Great Wall',
  haval: 'SUV Haval',
  jac: 'JAC Motors',
  jetour: 'Jetour en Argentina',
  jmev: 'JMEV, eléctricos',
  kaiyi: 'Modelos Kaiyi',
  kyc: 'KYC',
  leapmotor: 'Leapmotor en Argentina',
  'lynk-co': 'Lynk & Co',
  mg: 'Modelos de MG',
  omoda: 'Omoda',
  ora: 'ORA en Argentina',
  soueast: 'Soueast',
  tank: 'Tank',
};

const landingLinks = [
  { name: 'Autos chinos más baratos', href: '/autos-chinos-mas-baratos-argentina' },
  { name: 'Autos chinos chicos', href: '/autos-chinos-chicos-argentina' },
  { name: 'Autos chinos eléctricos', href: '/autos-chinos-electricos-argentina' },
  { name: 'Autos chinos híbridos', href: '/autos-chinos-hibridos-argentina' },
  { name: 'SUV chinos en Argentina', href: '/suv-chinos-argentina' },
  { name: 'Pick-ups chinas en Argentina', href: '/pick-ups-chinas-argentina' },
];

const toolLinks = [
  { name: 'Calculadora de ahorro con eléctricos e híbridos', href: '/calculadora-ahorro' },
  { name: 'Patentamientos de autos chinos por marca', href: '/patentamientos-autos-chinos' },
  { name: 'Tiempo de carga de un auto eléctrico', href: '/calculadora-tiempo-carga-auto-electrico' },
];

const guideLinks = [
  { name: 'Lista mensual de autos chinos: diciembre 2026', href: '/blog/precios-autos-chinos-argentina-diciembre-2026' },
  { name: 'Sedanes chinos en Argentina', href: '/blog/sedanes-chinos-argentina' },
  { name: 'Furgones y utilitarios chinos', href: '/blog/furgones-utilitarios-chinos-argentina' },
  { name: 'Autonomía y carga de los eléctricos chinos', href: '/blog/autos-chinos-electricos-argentina' },
  { name: 'Consumo de híbridos frente a nafteros', href: '/blog/consumo-autos-chinos-hibridos-argentina' },
  { name: 'Garantía de los autos chinos por marca', href: '/blog/garantia-autos-chinos-argentina-por-marca' },
  { name: 'Cuánto cuesta el service de un auto chino', href: '/blog/cuanto-cuesta-service-auto-chino' },
  { name: 'Comparativas entre modelos chinos', href: '/blog/categoria/comparativas' },
  { name: 'Guías de compra del blog', href: '/blog/categoria/guias-de-compra' },
  { name: 'Novedades y lanzamientos', href: '/blog/categoria/novedades' },
];

const exploreLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Catálogo completo de modelos chinos', href: '/catalogo' },
  { name: 'Blog de autos chinos', href: '/blog' },
  { name: 'Preguntas frecuentes', href: '/#faq' },
];

const institutionalLinks = [
  { name: 'Acerca de autoschinos.ar', href: '/acerca-de' },
  { name: 'Contactanos', href: '/contacto' },
];

const legalLinks = [
  { name: 'Términos y Condiciones', href: '/terminos-condiciones' },
  { name: 'Política de Privacidad', href: '/politica-privacidad' },
  { name: 'Cookies', href: '/politica-cookies' },
  { name: 'Aviso Legal', href: '/aviso-legal' },
];

function footerBrandLinks() {
  const brands = brandDirectory()
    .filter((brand) => brand.models.length > 0 && !FOOTER_BRAND_EXCLUSIONS.has(brand.slug))
    .sort((a, b) => a.name.localeCompare(b.name, 'es'))
    .map((brand) => ({
      name: FOOTER_BRAND_ANCHORS[brand.slug] ?? brand.name,
      href: brand.href,
    }));

  return [
    ...brands,
    { name: 'Todas las marcas chinas y sus representantes', href: '/marcas' },
  ];
}

function FooterNav({
  label,
  links,
  listClassName = 'space-y-2',
}: {
  label: string;
  links: { name: string; href: string }[];
  listClassName?: string;
}) {
  return (
    <nav aria-label={label}>
      <h4 className={HEADING_CLASS}>{label}</h4>
      <ul className={listClassName}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={LINK_CLASS}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const brandLinks = footerBrandLinks();
  const brandSplit = Math.ceil(brandLinks.length / 2);
  const brandColumns = [brandLinks.slice(0, brandSplit), brandLinks.slice(brandSplit)];

  return (
    <footer className="text-white bg-[#171a20] border-t-4 border-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <nav aria-label="Marcas de autos chinos">
              <h4 className={HEADING_CLASS}>Marcas de autos chinos</h4>
              <div className="grid grid-cols-2 gap-8">
                {brandColumns.map((column) => (
                  <ul key={column[0]?.href ?? 'marcas'} className="space-y-2">
                    {column.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className={LINK_CLASS}>
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </nav>
          </div>

          <div className="space-y-4">
            <FooterNav label="Guías de autos chinos" links={landingLinks} />
            <FooterNav label="Herramientas" links={toolLinks} />
          </div>

          <div className="space-y-4">
            <FooterNav label="Guías y comparativas" links={guideLinks} />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-red-400 via-primary-400 to-red-500 bg-clip-text text-transparent mb-4">
              autoschinos.ar
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm mb-6">
              Tu portal de información sobre autos chinos en Argentina. Explorá
              fichas técnicas y especificaciones de las principales marcas.
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-gray-300 font-medium text-sm">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-gray-400 text-sm hover:text-white underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div>
                <p className="text-gray-300 font-medium text-sm">Ubicación</p>
                <p className="text-gray-400 text-sm">Argentina</p>
              </div>
            </div>
          </div>

          <FooterNav label="Explorar" links={exploreLinks} />
          <FooterNav label="Institucional" links={institutionalLinks} />

          <nav aria-label="Sitios relacionados">
            <h4 className={HEADING_CLASS}>Sitios relacionados</h4>
            <ul className="space-y-2">
              <li>
                <ExternalLink
                  href="https://www.motoguia.com.ar/motos-chinas/"
                  target="_blank"
                  rel="noopener"
                  follow
                  className={LINK_CLASS}
                >
                  Motos Chinas en Argentina
                </ExternalLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {year} autoschinos.ar. Todos los derechos reservados.
            </p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={LINK_CLASS}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="text-gray-400 text-sm">
              Desarrollado por{' '}
              <a
                href="mailto:m.galmarino@gmail.com"
                className="text-white hover:text-gray-300 font-medium underline"
              >
                Martín Galmarino
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

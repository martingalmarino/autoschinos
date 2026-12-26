import type { ContentSection } from '@/lib/content-blocks';
import { getBrands, publishedModels } from '@/lib/models';
import { brandPath, modelPath } from '@/lib/catalog';
import { getBrandLogo } from '@/lib/logo-utils';
import { displayName } from '@/lib/display-name';

export const MARCAS_TITLE = 'Marcas de autos chinos en Argentina: modelos y representantes';

export const MARCAS_DESCRIPTION =
  'Qué modelos vende cada marca china en Argentina, quién la representa y a qué grupo pertenece. SUV, pick-ups, utilitarios, híbridos y eléctricos.';

export const MARCAS_H1 = MARCAS_TITLE;

const GRUPOS: { brand: string; grupo: string }[] = [
  { brand: 'BAIC', grupo: 'Adachi Motors S.A. (BAIC Argentina)' },
  { brand: 'BYD', grupo: 'BYD' },
  { brand: 'Changan', grupo: 'Changan' },
  { brand: 'Chery', grupo: 'Chery' },
  { brand: 'DFSK', grupo: 'DFSK' },
  { brand: 'Dongfeng', grupo: 'Dongfeng' },
  { brand: 'FAW', grupo: 'FAW' },
  { brand: 'Foton', grupo: 'Corven Motors Argentina S.A. (Foton)' },
  { brand: 'Geely', grupo: 'Geely' },
  { brand: 'Great Wall', grupo: 'Great Wall Motors (GWM)' },
  { brand: 'Haval', grupo: 'Great Wall Motors (GWM)' },
  { brand: 'JAC', grupo: 'JAC' },
  { brand: 'JMEV', grupo: 'Chan-One S.A. (JMEV Argentina)' },
  { brand: 'KYC', grupo: 'KYC' },
  { brand: 'Leapmotor', grupo: 'Stellantis' },
  { brand: 'Lifan', grupo: 'Lifan' },
  { brand: 'Lynk & Co', grupo: 'Lynk & Co' },
  { brand: 'MG', grupo: 'MG Motor Argentina' },
  { brand: 'ORA', grupo: 'Great Wall Motors (GWM)' },
  { brand: 'Jetour', grupo: 'Lifcar S.A.' },
  { brand: 'Omoda', grupo: 'Chery Omoda&Jaecoo Argentina S.A.U.' },
  { brand: 'Soueast', grupo: 'Grupo Antelo' },
  { brand: 'Kaiyi', grupo: 'Grupo Empresario Prieto' },
  { brand: 'Tank', grupo: 'Great Wall Motors (GWM)' },
  { brand: 'Forthing', grupo: 'Oriente Motors SRL' },
  { brand: 'GAC', grupo: 'AVANTEK S.A.' },
  { brand: 'Arcfox', grupo: 'Adachi Motors S.A.' },
  { brand: 'Maxus', grupo: 'Grupo Empresario Prieto' },
  { brand: 'JMC', grupo: 'Ralitor S.A.' },
  { brand: 'Shineray', grupo: 'Ralitor S.A.' },
  { brand: 'Rely', grupo: 'Grupo La Emilia' },
  { brand: 'Skywell', grupo: 'Sin datos' },
];

export function marcasIntroParagraphs(): string[] {
  return [
    'Las marcas chinas representan uno de cada diez 0 km que se patentan en Argentina: entre enero y octubre de 2026 fueron el 10,1 % del mercado de autos y utilitarios livianos, según datos de ACARA recogidos por [AutodataAR](https://www.autodataar.com/nota/autos-chinos-en-argentina). La oferta incluye SUV, sedanes, pick-ups, utilitarios y camiones, con versiones nafteras, diésel, híbridas y 100 % eléctricas de marcas como [BYD](/marcas/byd), [BAIC](/marcas/baic), [Geely](/marcas/geely) y [ORA](/marcas/ora). Los [precios de autos chinos de diciembre de 2026](/blog/precios-autos-chinos-argentina-diciembre-2026) permiten comparar versiones antes de comprar.',
  ];
}

export function brandDirectory() {
  const published = publishedModels();
  return getBrands().filter(({ modelCount }) => modelCount > 0).map(({ name, slug }) => ({
    name,
    slug,
    href: brandPath(name),
    logo: getBrandLogo(name),
    group: GRUPOS.find(({ brand }) => brand === name)?.grupo ?? 'Sin datos',
    models: published.filter((model) => model.brand === name).map((model) => ({
      name: model.nombre,
      label: displayName(name, model.nombre),
      href: modelPath(model),
    })),
  }));
}

export function marcasSections(): ContentSection[] {
  const rows = brandDirectory().map(({ name, href, models, group }) => [
    `[${name}](${href})`,
    models.map((model) => model.name).join(', '),
    group,
  ]);

  return [
    {
      heading: 'Marcas de autos chinos en Argentina',
      blocks: [
        {
          type: 'table',
          headers: ['Marca', 'Modelos en el catálogo', 'Grupo o representación en Argentina'],
          rows,
        },
      ],
    },
  ];
}

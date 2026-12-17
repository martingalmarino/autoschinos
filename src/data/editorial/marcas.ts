import type { ContentSection } from '@/lib/content-blocks';
import { brandSlug, getModelsByBrand } from '@/lib/models';

export const MARCAS_TITLE = 'Marcas de autos chinos en Argentina: lista y logos';

export const MARCAS_DESCRIPTION =
  'Marcas de autos chinos en Argentina: qué modelos vende cada una, a qué grupo pertenece y quién la representa. SUV, pick-ups, eléctricos e híbridos.';

export const MARCAS_H1 = 'Marcas de autos chinos en Argentina: lista, logos y modelos';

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
  { brand: 'KYC', grupo: 'KYC' },
  { brand: 'Lifan', grupo: 'Lifan' },
  { brand: 'MG', grupo: 'MG Motor Argentina' },
  { brand: 'ORA', grupo: 'Great Wall Motors (GWM)' },
  { brand: 'Jetour', grupo: 'Lifcar S.A.' },
  { brand: 'Omoda', grupo: 'Chery Omoda&Jaecoo Argentina S.A.U.' },
  { brand: 'Soueast', grupo: 'Grupo Antelo' },
];

export function marcasIntroParagraphs(): string[] {
  return [
    'Las marcas chinas ya representan uno de cada diez 0 km que se patentan en Argentina: entre enero y octubre de 2026 sumaron 45.360 autos y utilitarios livianos, el 10,1 % del mercado, según datos de ACARA recogidos por [AutodataAR](https://www.autodataar.com/nota/autos-chinos-en-argentina). En noviembre de 2026, BYD fue la marca china con más patentamientos (1.245 unidades), seguida por Chery (615) y BAIC (449).',
    'Varios grupos reúnen más de una marca. [GWM (Great Wall Motors)](https://gwm.com.ar/modelos) comercializa los SUV de [Haval](/marcas/haval), los eléctricos de [ORA](/marcas/ora), las pick-ups Poer de [Great Wall](/marcas/great-wall) y el Tank 300. Omoda y Jaecoo dependen de una misma empresa, Chery Omoda&Jaecoo Argentina S.A.U., según los [legales de OMODA & JAECOO Argentina](https://www.omodajaecoo.com.ar/legal/legales); la gama de [Omoda](/marcas/omoda) incluye el O5, el E5 y el O7.',
    'El Grupo Antelo representa a [Changan](https://changan.com.ar/acerca-de) en Argentina y es importador y distribuidor exclusivo de [Soueast](https://autoblog.com.ar/lanzamiento-soueast-s06-2026/), que volvió al país con el S06. [Deepal, la marca de nuevas energías de Changan](https://deepal.com.ar/acerca-de), vende el SUV S05. En noviembre de 2026, Renault Group y Geely anunciaron que Renault Argentina será el distribuidor oficial de los vehículos de nuevas energías de [Geely](/blog/renault-geely-distribuidor-oficial-argentina).',
    'Otras marcas llegan de la mano de importadores locales: [BAIC, a través de Adachi Motors S.A.](https://baic.com.ar/); [Foton, representada por Grupo Corven](https://foton.com.ar/); [Jetour, importada por Lifcar S.A.](https://jetour.com.ar/legales-modelos/), y [Kaiyi, que se expande a través del Grupo Empresario Prieto](https://www.kaiyiauto.com.ar/).',
    'La oferta va de los SUV compactos y medianos a los sedanes, las pick-ups, los utilitarios y los camiones livianos, con versiones nafteras, diésel, híbridas, híbridas enchufables y 100 % eléctricas.',
  ];
}

export function marcasSections(): ContentSection[] {
  const rows = GRUPOS.map(({ brand, grupo }) => [
    `[${brand}](/marcas/${brandSlug(brand)})`,
    getModelsByBrand(brand)
      .map((model) => model.nombre)
      .join(', '),
    grupo,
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
    {
      heading: 'Otras marcas chinas con representación oficial',
      blocks: [
        {
          type: 'paragraph',
          text: 'Además de las marcas del catálogo, en Argentina se venden:',
        },
        {
          type: 'list',
          items: [
            '**Kaiyi**, de la mano del Grupo Empresario Prieto, con los SUV X3, X3 Pro, X7 Pro y X7 Hybrid.',
            '**Jaecoo** comparte empresa y red con [Omoda](/marcas/omoda).',
          ],
        },
        {
          type: 'paragraph',
          text: 'Los precios publicados por estas marcas están en [los precios de autos chinos de noviembre de 2026](/blog/precios-autos-chinos-argentina-noviembre-2026). Para comparar todos los modelos, entrá al [catálogo de autos chinos](/catalogo).',
        },
      ],
    },
  ];
}

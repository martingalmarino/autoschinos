import type { ContentSection } from '@/lib/content-blocks';
import { brandSlug, getModelsByBrand } from '@/lib/models';

export const MARCAS_TITLE = 'Marcas de autos chinos en Argentina: lista y logos';

export const MARCAS_DESCRIPTION =
  'Lista de marcas de autos chinos en Argentina: qué modelos tiene cada una, su logo y a qué grupo pertenece. SUV, pick-ups, eléctricos e híbridos.';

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
  { brand: 'Kaiyi', grupo: 'Grupo Empresario Prieto' },
];

export function marcasIntro(brandCount: number, modelCount: number): string {
  return `En Argentina hay ${brandCount} marcas de autos chinos con ficha en Autoschinos, que suman ${modelCount} modelos entre SUV, sedanes, pick-ups, utilitarios, camiones, eléctricos e híbridos. Entre esas fichas están Jetour, Omoda, Soueast y Kaiyi. Jaecoo tiene representación oficial y no tiene página propia en este sitio. Acá vas a encontrar la lista completa, con el logo de cada marca, sus modelos y el grupo al que pertenece.`;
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
      heading: 'Marcas con ficha en Autoschinos',
      blocks: [
        {
          type: 'table',
          headers: ['Marca', 'Modelos en el catálogo', 'Grupo o representación en Argentina'],
          rows,
        },
      ],
    },
    {
      heading: 'Logos de marcas de autos chinos',
      blocks: [
        {
          type: 'paragraph',
          text: 'Cada marca tiene su propio logo, que aparece junto a su nombre en la grilla de arriba y en su página. Desde cada logo se llega a los modelos de esa marca. KYC y ORA se identifican con la inicial de la marca.',
        },
      ],
    },
    {
      heading: 'Otras marcas chinas con representación oficial',
      blocks: [
        {
          type: 'paragraph',
          text: 'Jaecoo comparte empresa y red con [Omoda](/marcas/omoda). El sitio de la filial no lista un modelo Jaecoo, así que este catálogo no le abre una página. Para comparar los modelos con ficha, entrá al [catálogo de autos chinos](/catalogo).',
        },
      ],
    },
  ];
}

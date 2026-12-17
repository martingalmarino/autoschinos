import type { EditorialEntry } from '@/lib/content-blocks';

export const brandEditorial: Record<string, EditorialEntry> = {
  haval: {
    title: 'Haval en Argentina: modelos, precios y fichas',
    description:
      'Haval en Argentina: modelos H6, H6 GT, H6 PRO HEV, H7 y Jolion, precios oficiales en dólares, versiones híbridas y fichas técnicas.',
    h1: 'Haval en Argentina: modelos, precios y fichas técnicas',
    sections: [
      {
        heading: 'Modelos Haval en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [
              ['[Haval Jolion](/marcas/haval/jolion)', 'SUV compacto', 'Nafta 1.5 turbo'],
              ['Jolion HEV', 'SUV compacto híbrido', 'Híbrido'],
              ['[Haval Jolion PRO HEV](/marcas/haval/jolion-pro-hev)', 'SUV compacto híbrido', 'Híbrido'],
              ['[Haval H6](/marcas/haval/h6)', 'SUV mediano', 'Nafta 2.0 turbo, 4WD'],
              ['[Haval H6 HEV](/marcas/haval/h6-hev)', 'SUV mediano híbrido', 'Híbrido'],
              ['Haval H6 PRO HEV', 'SUV mediano híbrido', 'Híbrido'],
              ['[Haval H6GT](/marcas/haval/h6gt)', 'SUV coupé', 'Nafta 2.0 turbo, 4WD'],
              ['Haval H7', 'SUV grande', 'Nafta'],
              ['Haval H7 HEV', 'SUV grande híbrido', 'Híbrido'],
            ],
            note: 'Fuentes: [modelos de GWM Argentina](https://gwm.com.ar/modelos), [GWM Argentina](https://gwm.com.ar/) y las páginas de cada modelo, consultadas el 16/12/2026. Jolion HEV, H6 PRO HEV, H7 y H7 HEV no tienen ficha propia en Autoschinos.',
          },
        ],
      },
      {
        heading: 'Precios de Haval',
        blocks: [
          {
            type: 'paragraph',
            text: 'Los importes de los modelos con ficha están en cada página: [Haval Jolion](/marcas/haval/jolion), [Haval Jolion PRO HEV](/marcas/haval/jolion-pro-hev), [Haval H6](/marcas/haval/h6) y [Haval H6GT](/marcas/haval/h6gt).',
          },
          {
            type: 'paragraph',
            text: 'Para comparar con otras marcas, mirá [los precios de autos chinos de noviembre de 2026](/blog/precios-autos-chinos-argentina-noviembre-2026).',
          },
        ],
      },
      {
        heading: 'Haval, Great Wall y GWM',
        blocks: [
          {
            type: 'paragraph',
            text: 'GWM es la sigla de Great Wall Motors, el grupo que comercializa en Argentina varias marcas:',
          },
          {
            type: 'list',
            items: [
              '**Haval**, con SUV nafteros e híbridos.',
              '**ORA**, con el eléctrico [ORA 3 (Good Cat)](/marcas/ora/ora-3-good-cat). Mirá la página de [ORA](/marcas/ora).',
              '**Poer**, las pick-ups que figuran como [Great Wall](/marcas/great-wall), entre ellas la [Great Wall Poer Elite](/marcas/great-wall/poer-elite).',
              '**Tank**, con el Tank 300.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Fuente: [modelos de GWM Argentina](https://gwm.com.ar/modelos), consultado el 16/12/2026.',
          },
        ],
      },
    ],
  },
};

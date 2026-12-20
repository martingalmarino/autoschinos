import type { EditorialEntry } from '@/lib/content-blocks';

export const brandEditorial: Record<string, EditorialEntry> = {
  baic: {
    description:
      'BAIC en Argentina: SUV X55 II, X55 Plus, X35 y BJ30, todoterreno BJ40 y BJ60, y sedanes U5 Plus y EU5, con fichas técnicas.',
  },
  byd: {
    description:
      'BYD en Argentina: Dolphin Mini, Yuan Pro, Ti7, Song Pro DM-i, Shark, Atto 2 DM-i, Seal 5 DM-i y Seal U DM-i, con fichas técnicas.',
  },
  changan: {
    description:
      'Changan en Argentina: CS55 Plus, EADO Plus y Deepal S05, más los utilitarios MD201 Cargo Box, M201 Cargo Van y MD201 Pickup, con fichas técnicas.',
  },
  chery: {
    description:
      'Chery en Argentina: SUV Tiggo 2 Pro, Tiggo 4 Pro, Tiggo 4 Hybrid, Tiggo 7 Pro y Tiggo 8 Pro, y la pick-up Himla, con fichas técnicas.',
  },
  dfsk: {
    description:
      'DFSK en Argentina: pick-ups C31 de cabina simple y C32 Doble Cabina, la van C35 Cargo Van y el SUV Glory 500, con fichas técnicas.',
  },
  dongfeng: {
    description:
      'Dongfeng en Argentina: el hatchback eléctrico BOX 430, camiones Captain y vans 312, 312L y U-Van 414, de carga y minibús, con fichas técnicas.',
  },
  faw: {
    description:
      'FAW en Argentina: el furgón Actis Box, el mini truck Actis Truck y el SUV T33, con fichas técnicas de motor, versiones y medidas.',
  },
  foton: {
    description:
      'Foton en Argentina: camiones Aumark, utilitarios Gratour y Wonder, la pick-up Tunland G7 y la van View CS2, con fichas técnicas.',
  },
  geely: {
    description:
      'Geely en Argentina: el SUV ICON, el EX5 eléctrico y los Emgrand GS y Emgrand X7 Sport, con fichas técnicas de versiones y medidas.',
  },
  'great-wall': {
    description:
      'Great Wall en Argentina: pick-ups medianas Poer Elite y Poer Luxury, diésel, con fichas técnicas de tracción simple y 4x4.',
  },
  jac: {
    description:
      'JAC en Argentina: SUV S2 y JS6 PHEV, el hatchback eléctrico E30X, pick-ups T8 y T9, y el utilitario X200, con fichas técnicas.',
  },
  jetour: {
    description:
      'Jetour en Argentina, de Lifcar: modelos SUV X50, Dashing, X70, X70 Plus, T1 y T2, nafteros e híbridos, con fichas técnicas.',
  },
  kaiyi: {
    description:
      'Kaiyi en Argentina, del Grupo Empresario Prieto: SUV X3, X3 Pro, X7 Pro y X7 Hybrid, con fichas técnicas de cada modelo.',
  },
  leapmotor: {
    description:
      'Leapmotor en Argentina: los SUV B10 y C10, ultra híbridos con generador 1.5 y tracción trasera, con fichas técnicas de cada modelo.',
  },
  'lynk-co': {
    description:
      'Lynk & Co en Argentina: el SUV 06, híbrido enchufable de 299 CV y 445 Nm, con batería de 19,09 kWh y ficha técnica de medidas.',
  },
  kyc: {
    description:
      'KYC en Argentina: el utilitario Mamut, naftero de tracción trasera, con caja manual y ficha técnica de cabina simple, doble y box.',
  },
  lifan: {
    description:
      'Lifan en Argentina: el SUV mediano X70 y el familiar MyWay de siete plazas, con fichas técnicas de motor, versiones y medidas.',
  },
  mg: {
    description:
      'MG en Argentina: el hatchback New MG 3, el MG 3 Hybrid, el SUV New MG ZS, el MG ZS Hybrid+, el MG HS Hybrid y el roadster MG Cyberster, con fichas técnicas.',
  },
  jmev: {
    title: 'JMEV Argentina: Modelos y Ficha Técnica',
    description:
      'JMEV en Argentina: el Easy 3, city car 100 % eléctrico de 68 CV con hasta 330 km CLTC, con precio sugerido y ficha técnica.',
    h1: 'Modelos JMEV',
    sections: [
      {
        heading: 'JMEV en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'JMEV es una marca dedicada exclusivamente a la movilidad eléctrica. En Argentina tiene un [sitio oficial](https://jmevargentina.com.ar/) y una red de concesionarios oficiales en Buenos Aires, Córdoba, Santa Fe, Mendoza y otras provincias. El sitio es operado por Chan-One S.A.',
          },
        ],
      },
      {
        heading: 'Modelos JMEV en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [['[JMEV Easy 3](/marcas/jmev/easy-3)', 'City car', '100 % eléctrico']],
            note: 'Fuente: [JMEV Argentina](https://jmevargentina.com.ar/modelos/easy-3), consultado el 20/12/2026.',
          },
        ],
      },
      {
        heading: 'Precio del JMEV Easy 3',
        blocks: [
          {
            type: 'table',
            headers: ['Versión', 'Precio', 'Tipo de precio', 'Fuente y fecha'],
            rows: [['Easy 3', 'US$ 17.900', 'Precio sugerido', 'JMEV Argentina, consultado el 20/12/2026']],
            note: 'Precio sugerido de venta al público, en dólares según la cotización oficial del BNA.',
          },
        ],
      },
      {
        heading: 'Otros autos eléctricos',
        blocks: [
          {
            type: 'paragraph',
            text: 'Para comparar autonomías y tiempos de carga, mirá la nota sobre [autos chinos eléctricos en Argentina](/blog/autos-chinos-electricos-argentina).',
          },
        ],
      },
    ],
  },
  omoda: {
    description:
      'Omoda en Argentina: los SUV O5, E5 y O7 de Chery Omoda&Jaecoo Argentina S.A.U., con fichas técnicas de cada modelo de la línea.',
  },
  ora: {
    description:
      'ORA en Argentina, la marca de GWM: el hatchback eléctrico ORA 3 (Good Cat) y el SUV híbrido ORA 5 HEV, con fichas técnicas.',
  },
  soueast: {
    description:
      'Soueast volvió a la Argentina con el SUV híbrido enchufable S06, importado por el Grupo Antelo, y publica su ficha técnica.',
  },
  tank: {
    description:
      'Tank en Argentina: el Tank 300, SUV 4x4 con motor 2.0 turbo y caja automática de 8 marchas, con ficha técnica de versiones y medidas.',
  },
  haval: {
    title: 'Haval en Argentina: modelos y fichas técnicas',
    description:
      'Haval en Argentina: SUV Jolion, Jolion HEV, Jolion PRO HEV, H6, H6 HEV, H6GT, H7 y H7 HEV, con fichas técnicas de cada modelo.',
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
              ['[Haval Jolion HEV](/marcas/haval/jolion-hev)', 'SUV compacto híbrido', 'Híbrido'],
              ['[Haval Jolion PRO HEV](/marcas/haval/jolion-pro-hev)', 'SUV compacto híbrido', 'Híbrido'],
              ['[Haval H6](/marcas/haval/h6)', 'SUV mediano', 'Nafta 2.0 turbo, 4WD'],
              ['[Haval H6 HEV](/marcas/haval/h6-hev)', 'SUV mediano híbrido', 'Híbrido'],
              ['Haval H6 PRO HEV', 'SUV mediano híbrido', 'Híbrido'],
              ['[Haval H6GT](/marcas/haval/h6gt)', 'SUV coupé', 'Nafta 2.0 turbo, 4WD'],
              ['[Haval H7](/marcas/haval/h7)', 'SUV grande', 'Nafta 2.0 turbo, 4WD'],
              ['[Haval H7 HEV](/marcas/haval/h7-hev)', 'SUV grande híbrido', 'Híbrido'],
            ],
            note: 'Fuentes: [modelos de GWM Argentina](https://gwm.com.ar/modelos), [GWM Argentina](https://gwm.com.ar/) y las páginas de cada modelo, consultadas el 16/12/2026.',
          },
        ],
      },
      {
        heading: 'Precios de Haval',
        blocks: [
          {
            type: 'paragraph',
            text: 'Los importes de los modelos con ficha están en cada página: [Haval Jolion](/marcas/haval/jolion), [Haval Jolion HEV](/marcas/haval/jolion-hev), [Haval Jolion PRO HEV](/marcas/haval/jolion-pro-hev), [Haval H6](/marcas/haval/h6), [Haval H7](/marcas/haval/h7) y [Haval H7 HEV](/marcas/haval/h7-hev).',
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

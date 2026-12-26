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
      'Chery en Argentina: SUV Tiggo 2 Pro, Tiggo 4 Pro, Tiggo 4 Hybrid, Tiggo 7 Pro y Tiggo 8 Pro, el sedán Arrizo 8 Hybrid y la pick-up Himla, con fichas técnicas.',
  },
  dfsk: {
    description:
      'DFSK en Argentina: Glory 500, Glory 580, Glory 600 y E5 Plus, más C31, C32, C35, K01H, eC31 y eC35, con fichas técnicas.',
  },
  dongfeng: {
    description:
      'Dongfeng en Argentina: el hatchback eléctrico BOX 430, los SUV híbridos MAGE HEV y HUGE HEV, camiones Captain y vans 312, 312L y U-Van 414, con fichas técnicas.',
  },
  faw: {
    description:
      'FAW en Argentina: el furgón Actis Box, el mini truck Actis Truck y el SUV T33, con fichas técnicas de motor, versiones y medidas.',
  },
  foton: {
    description:
      'Foton en Argentina: Aumark, Gratour, Wonder, Tunland G7 y V7, View CS2, Toano, eView Connect y Ztruck, con fichas técnicas.',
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
      'JAC en Argentina: SUV S2, JS4, JS8 Pro y JS6 PHEV, el hatchback eléctrico E30X, pick-ups T8 y T9, y el utilitario X200, con fichas técnicas.',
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
      'KYC en Argentina: el utilitario Mamut y el Furgón V7, con fichas técnicas de motor, carga, plazas y medidas de cada modelo.',
  },
  lifan: {
    description:
      'Lifan en Argentina: el SUV mediano X70 y el familiar MyWay de siete plazas, con fichas técnicas de motor, versiones y medidas.',
  },
  mg: {
    description:
      'MG en Argentina: el hatchback New MG 3, el MG 3 Hybrid, el SUV New MG ZS, el MG ZS Hybrid+, el MG HS Hybrid y el roadster MG Cyberster, con fichas técnicas.',
  },
  forthing: {
    title: 'Forthing Argentina: Modelos y Ficha Técnica',
    description:
      'Forthing en Argentina: los SUV T5, el Friday y el S7 REEV, más U-Tour, U-Tour HEV, V9 HEV y V9 PHEV, con fichas técnicas.',
    h1: 'Modelos Forthing',
    sections: [
      {
        heading: 'Forthing en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'Forthing se vende en Argentina a través de [Forthing Argentina](https://forthing.com.ar/). El sitio presenta a la marca como representada localmente por Oriente Motors SRL, con una red de concesionarios en varias provincias.',
          },
        ],
      },
      {
        heading: 'Modelos Forthing en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [
              ['[Forthing T5 EVO](/marcas/forthing/t5-evo)', 'SUV', 'Nafta 1.5 turbo'],
              ['[Forthing T5 HEV](/marcas/forthing/t5-hev)', 'SUV', 'Híbrido'],
              ['[Forthing T5 MT](/marcas/forthing/t5-mt)', 'SUV', 'Nafta 1.6'],
              ['[Forthing Friday](/marcas/forthing/friday)', 'SUV', 'Autonomía extendida'],
              ['[Forthing S7 REEV](/marcas/forthing/s7-reev)', 'Sedán', 'Autonomía extendida'],
              ['[Forthing U-Tour](/marcas/forthing/u-tour)', 'Monovolumen', 'Nafta 1.5 turbo'],
              ['[Forthing U-Tour HEV](/marcas/forthing/u-tour-hev)', 'Monovolumen', 'Híbrido'],
              ['[Forthing V9 HEV](/marcas/forthing/v9-hev)', 'Monovolumen', 'Híbrido'],
              ['[Forthing V9 PHEV](/marcas/forthing/v9-phev)', 'Monovolumen', 'Híbrido enchufable'],
            ],
            note: 'Fuente: [Forthing Argentina](https://forthing.com.ar/), consultado el 21/12/2026.',
          },
        ],
      },
    ],
  },
  gac: {
    title: 'GAC Argentina: Modelos y Ficha Técnica',
    description:
      'GAC en Argentina: AION UT, AION V y AION ES eléctricos, los híbridos EMKOO, GS4 y S7, y los nafteros GS8, EMPOW y GS3 EMZOOM.',
    h1: 'Modelos GAC',
    sections: [
      {
        heading: 'GAC en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'GAC Motor se importa en Argentina por AVANTEK S.A. La gama AION y los modelos nafteros e híbridos se publican en [GAC Motor Argentina](https://gacmotorargentina.com/).',
          },
        ],
      },
      {
        heading: 'Modelos GAC en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [
              ['[GAC AION UT](/marcas/gac/aion-ut)', 'Hatchback', '100 % eléctrico'],
              ['[GAC AION V](/marcas/gac/aion-v)', 'SUV', '100 % eléctrico'],
              ['[GAC AION ES](/marcas/gac/aion-es)', 'Sedán', '100 % eléctrico'],
              ['[GAC S7](/marcas/gac/s7)', 'SUV', 'Híbrido enchufable'],
              ['[GAC EMKOO](/marcas/gac/emkoo)', 'SUV', 'Híbrido'],
              ['[GAC GS4](/marcas/gac/gs4)', 'SUV', 'Híbrido'],
              ['[GAC GS8](/marcas/gac/gs8)', 'SUV', 'Nafta'],
              ['[GAC EMPOW](/marcas/gac/empow)', 'Sedán', 'Nafta'],
              ['[GAC GS3 EMZOOM](/marcas/gac/gs3-emzoom)', 'SUV', 'Nafta'],
            ],
            note: 'Fuente: [GAC Motor Argentina](https://gacmotorargentina.com/), consultado el 21/12/2026.',
          },
        ],
      },
    ],
  },
  arcfox: {
    title: 'Arcfox Argentina: Modelos y Ficha Técnica',
    description:
      'Arcfox en Argentina: el hatchback T1, el sedán S5, el SUV T5 y el monovolumen Kaola S, todos 100 % eléctricos, con fichas técnicas.',
    h1: 'Modelos Arcfox',
    sections: [
      {
        heading: 'Arcfox en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'Arcfox se comercializa en Argentina con Adachi Motors S.A., la misma empresa de la red BAIC y Arcfox. Los modelos se publican en [Arcfox Argentina](https://arcfox.com.ar/).',
          },
        ],
      },
      {
        heading: 'Modelos Arcfox en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [
              ['[Arcfox T1](/marcas/arcfox/t1)', 'Hatchback', '100 % eléctrico'],
              ['[Arcfox S5](/marcas/arcfox/s5)', 'Sedán', '100 % eléctrico'],
              ['[Arcfox T5](/marcas/arcfox/t5)', 'SUV', '100 % eléctrico'],
              ['[Arcfox Kaola S](/marcas/arcfox/kaola-s)', 'Monovolumen', '100 % eléctrico'],
            ],
            note: 'Fuente: [Arcfox Argentina](https://arcfox.com.ar/), consultado el 21/12/2026.',
          },
        ],
      },
    ],
  },
  maxus: {
    title: 'Maxus Argentina: Modelos y Ficha Técnica',
    description:
      'Maxus en Argentina: pick-ups T60, T60 CS y T60 MAX, la eTerron 9 eléctrica, los furgones eDeliver 5 y eDeliver 9, y el SUV D90.',
    h1: 'Modelos Maxus',
    sections: [
      {
        heading: 'Maxus en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'Maxus llega a Argentina a través del Grupo Empresario Prieto, que distribuye la marca SAIC Maxus. La gama se publica en [Maxus Argentina](https://maxus.com.ar/).',
          },
        ],
      },
      {
        heading: 'Modelos Maxus en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [
              ['[Maxus T60 MAX](/marcas/maxus/t60-max)', 'Pick-up', 'Diésel'],
              ['[Maxus T60 CS](/marcas/maxus/t60-cs)', 'Pick-up', 'Diésel'],
              ['[Maxus T60](/marcas/maxus/t60)', 'Pick-up', 'Diésel'],
              ['[Maxus eTerron 9](/marcas/maxus/eterron-9)', 'Pick-up', '100 % eléctrico'],
              ['[Maxus eDeliver 5](/marcas/maxus/edeliver-5)', 'Furgón', '100 % eléctrico'],
              ['[Maxus eDeliver 9](/marcas/maxus/edeliver-9)', 'Furgón', '100 % eléctrico'],
              ['[Maxus D90](/marcas/maxus/d90)', 'SUV', 'Diésel mild hybrid'],
            ],
            note: 'Fuente: [Maxus Argentina](https://maxus.com.ar/), consultado el 21/12/2026.',
          },
        ],
      },
    ],
  },
  jmc: {
    title: 'JMC Argentina: Modelos y Ficha Técnica',
    description:
      'JMC en Argentina: las pick-ups Grand Avenue GL/SLX y Grand Avenue Pro, y el camión liviano N900, con fichas técnicas de cada modelo.',
    h1: 'Modelos JMC',
    sections: [
      {
        heading: 'JMC en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'JMC tiene como representante oficial en Argentina a Ralitor S.A., con sede en Gonnet, provincia de Buenos Aires. Los modelos se publican en [JMC Argentina](https://jmcargentina.com.ar/).',
          },
        ],
      },
      {
        heading: 'Modelos JMC en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [
              ['[JMC Grand Avenue GL/SLX](/marcas/jmc/grand-avenue-gl-slx)', 'Pick-up', 'Nafta o diésel'],
              ['[JMC Grand Avenue Pro](/marcas/jmc/grand-avenue-pro)', 'Pick-up', 'Nafta'],
              ['[JMC N900](/marcas/jmc/n900)', 'Camión liviano', 'Diésel'],
            ],
            note: 'Fuente: [JMC Argentina](https://jmcargentina.com.ar/), consultado el 21/12/2026.',
          },
        ],
      },
    ],
  },
  shineray: {
    title: 'Shineray Argentina: Modelos y Ficha Técnica',
    description:
      'Shineray en Argentina: minitrucks T30, T32, T50 y T52, el T50 Box, los furgones X30 y X30L, y la línea M7, con fichas técnicas.',
    h1: 'Modelos Shineray',
    sections: [
      {
        heading: 'Shineray en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'Shineray se representa en Argentina por Ralitor S.A. La gama se publica en [Shineray Argentina](https://shineray.com.ar/), con una garantía de 3 años o 60.000 km.',
          },
        ],
      },
      {
        heading: 'Modelos Shineray en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [
              ['[Shineray T30](/marcas/shineray/t30)', 'Minitruck', 'Nafta 1.6'],
              ['[Shineray T50](/marcas/shineray/t50)', 'Minitruck', 'Nafta 1.6'],
              ['[Shineray T52](/marcas/shineray/t52)', 'Minitruck', 'Nafta 1.6'],
              ['[Shineray T50 Box](/marcas/shineray/t50-box)', 'Utilitario', 'Nafta 1.6'],
              ['[Shineray M7 Furgón](/marcas/shineray/m7-furgon)', 'Furgón', 'Nafta 2.0'],
              ['[Shineray M7 Van](/marcas/shineray/m7-van)', 'Van', 'Nafta 2.0'],
            ],
            note: 'Fuente: [Shineray Argentina](https://shineray.com.ar/), consultado el 21/12/2026.',
          },
        ],
      },
    ],
  },
  jmev: {
    title: 'JMEV Argentina: Modelos y Ficha Técnica',
    description:
      'JMEV en Argentina: el Easy 3, city car 100 % eléctrico de 68 CV con hasta 330 km CLTC, versiones y ficha técnica del modelo.',
    h1: 'Modelos JMEV',
    sections: [
      {
        heading: 'JMEV en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'JMEV es una marca dedicada exclusivamente a la movilidad eléctrica. En Argentina tiene [JMEV Argentina](https://jmevargentina.com.ar/) y una red de concesionarios oficiales en Buenos Aires, Córdoba, Santa Fe, Mendoza y otras provincias. El sitio es operado por Chan-One S.A.',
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
  rely: {
    title: 'Rely Argentina: Modelos y Ficha Técnica',
    description:
      'Rely en Argentina, de Grupo La Emilia: la pick-up R8 diésel 4WD, en versiones Comfort, Luxury y Limited, con ficha técnica.',
    h1: 'Modelos Rely',
    sections: [
      {
        heading: 'Rely en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'Rely ofrece en Argentina la pick-up R8. El sitio [Rely Argentina](https://relyargentina.com.ar/) publica la ficha técnica y nombra a Grupo La Emilia, con sede en la Ciudad Autónoma de Buenos Aires.',
          },
        ],
      },
      {
        heading: 'Modelos Rely en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [['[Rely R8](/marcas/rely/r8)', 'Pick-up', 'Diésel 4WD']],
            note: 'Fuente: [Rely Argentina](https://relyargentina.com.ar/), consultado el 26/12/2026.',
          },
        ],
      },
    ],
  },
  skywell: {
    title: 'Skywell Argentina: Modelos y Ficha Técnica',
    description:
      'Skywell en Argentina: el SUV eléctrico ET5, con 411 km de autonomía, batería ternaria y ficha técnica de potencia y torque.',
    h1: 'Modelos Skywell',
    sections: [
      {
        heading: 'Skywell en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'Skywell presenta en Argentina el SUV eléctrico ET5. La autonomía, la potencia y la batería se publican en [Skywell Argentina](https://skywell.com.ar/) y en la ficha técnica del modelo.',
          },
        ],
      },
      {
        heading: 'Modelos Skywell en Argentina',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Tipo', 'Motorización'],
            rows: [['[Skywell ET5](/marcas/skywell/et5)', 'SUV', '100 % eléctrico']],
            note: 'Fuente: [Skywell Argentina](https://skywell.com.ar/), consultado el 26/12/2026.',
          },
        ],
      },
    ],
  },
  haval: {
    title: 'Haval en Argentina: modelos y fichas técnicas',
    description:
      'Haval en Argentina: SUV Jolion, Jolion HEV, Jolion PRO HEV, H6, H6 HEV, H6 PRO HEV, H6GT, H7 y H7 HEV, con fichas técnicas de cada modelo.',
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
              ['[Haval H6 PRO HEV](/marcas/haval/h6-pro-hev)', 'SUV mediano híbrido', 'Híbrido'],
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

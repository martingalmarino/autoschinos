import type { EditorialEntry } from '@/lib/content-blocks';

export const fichasDiciembreEditorial: Record<string, EditorialEntry> = {
  'mg-3-hybrid-2026': {
    description:
      'Precio del MG 3 Hybrid en Argentina: desde US$ 23.500 (Comfort), precio oficial. Hatchback híbrido de 191 HP combinados, caja AT3 y consumo de 4,4 L/100 km.',
    sections: [
      {
        heading: 'Precio del MG 3 Hybrid en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'El MG 3 Hybrid es el hatchback híbrido autorrecargable que MG Motor Argentina vende en versiones 1.5L HEV Comfort y 1.5L HEV Luxury, desde US$ 23.500, según el precio publicado por la marca y consultado el 20/12/2026.',
          },
          {
            type: 'table',
            headers: ['Versión', 'Precio (US$)', 'Tipo de precio', 'Fuente y fecha'],
            rows: [
              ['1.5L HEV Comfort', '23.500', 'Precio oficial', 'MG Motor Argentina, consultado el 20/12/2026'],
              ['1.5L HEV Luxury', '25.900', 'Precio oficial', 'MG Motor Argentina, consultado el 20/12/2026'],
            ],
            note: 'Precios publicados por [MG Motor Argentina](https://www.mgargentina.ar/model/MG-3-HEV), consultados el 20/12/2026.',
          },
        ],
      },
      {
        heading: 'Motor híbrido y prestaciones',
        blocks: [
          {
            type: 'paragraph',
            text: 'El sistema combina un motor naftero de 1.495 cm³ y 100 HP / 75 kW con uno eléctrico de 134 kW y 250 Nm, para una potencia combinada de 191 HP y 425 Nm. Usa caja automática AT3 y tracción delantera, y recarga su batería de 1,83 kWh durante la marcha, sin enchufe.',
          },
          {
            type: 'paragraph',
            text: 'MG declara 8 segundos de 0 a 100 km/h, 170 km/h de velocidad máxima y un consumo combinado de 4,4 L/100 km. El folleto oficial publica las potencias en HP y kW.',
          },
          {
            type: 'table',
            caption: 'Medidas del MG 3 Hybrid',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.113 × 1.797 × 1.502 mm'],
              ['Distancia entre ejes', '2.570 mm'],
              ['Baúl', '293 L'],
              ['Tanque', '36 L'],
              ['Peso', '1.298 kg (Comfort) y 1.308 kg (Luxury)'],
              ['Neumáticos', '195/55 R16'],
            ],
            note: 'Fuente: [folleto oficial del MG 3 Hybrid](https://d32t3vbefah0xk.cloudfront.net/AR/brochure/mg-3-hev.pdf).',
          },
        ],
      },
      {
        heading: 'Versiones y equipamiento',
        blocks: [
          {
            type: 'paragraph',
            text: 'Las dos versiones comparten esta base:',
          },
          {
            type: 'list',
            items: [
              'ESP, frenado autónomo de emergencia, control crucero adaptativo y asistente de mantenimiento de carril. El folleto publica 6 airbags; la página del modelo publica 7.',
              'Pantalla multimedia de 10,25 pulgadas con Android Auto y Apple CarPlay, e instrumental digital de 7 pulgadas.',
              'Climatizador, encendido por botón y sensores de estacionamiento traseros.',
            ],
          },
          {
            type: 'paragraph',
            text: 'La Luxury suma entrada sin llave, asientos delanteros calefaccionados, tapizado de cuero ecológico, faros LED, cámara 360°, alerta de punto ciego y alerta de tráfico cruzado trasero.',
          },
          {
            type: 'paragraph',
            text: 'MG garantiza el vehículo por 6 años o 120.000 km y la batería por 7 años o 150.000 km.',
          },
        ],
      },
      {
        heading: 'Preguntas frecuentes sobre el MG 3 Hybrid',
        blocks: [
          {
            type: 'list',
            items: [
              '¿Cuánto sale el MG 3 Hybrid en Argentina? US$ 23.500 la versión 1.5L HEV Comfort y US$ 25.900 la 1.5L HEV Luxury, según MG Motor Argentina, consultado el 20/12/2026.',
              '¿Hay que enchufar el MG 3 Hybrid? No. Es un híbrido autorrecargable (HEV): la batería se recarga con el funcionamiento del auto.',
              '¿Qué potencia tiene? 191 HP combinados, con un motor naftero de 100 HP / 75 kW y uno eléctrico de 134 kW.',
              '¿En qué se diferencia del New MG 3? El [New MG 3](/marcas/mg/new-mg-3) es la versión naftera, con caja CVT. El MG 3 Hybrid suma el motor eléctrico y usa caja AT3.',
            ],
          },
        ],
      },
      {
        heading: 'Otros modelos MG',
        blocks: [
          {
            type: 'list',
            items: [
              'La gama completa, en la página de [MG](/marcas/mg).',
              'El [MG ZS Hybrid+](/marcas/mg/mg-zs-hybrid), el SUV híbrido de la marca.',
              'El consumo de los híbridos, en la nota sobre [consumo de autos chinos híbridos](/blog/consumo-autos-chinos-hibridos-argentina).',
              'Para comparar precios con otras marcas, mirá los [precios de autos chinos de diciembre de 2026](/blog/precios-autos-chinos-argentina-diciembre-2026).',
            ],
          },
        ],
      },
    ],
  },
  'mg-hs-hybrid-2026': {
    description:
      'Precio del MG HS Hybrid en Argentina: US$ 33.900, precio oficial. SUV híbrido de 221 HP combinados, con motor 1.5 turbo, batería de 1,8 kWh y 5,5 L/100 km.',
    sections: [
      {
        heading: 'Precio del MG HS Hybrid en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'El MG HS Hybrid es el SUV mediano híbrido autorrecargable de MG Motor Argentina, con un precio de US$ 33.900 publicado por la marca y consultado el 20/12/2026. Se ofrece en versión Luxury.',
          },
          {
            type: 'table',
            headers: ['Versión', 'Precio (US$)', 'Tipo de precio', 'Fuente y fecha'],
            rows: [['Luxury', '33.900', 'Precio oficial', 'MG Motor Argentina, consultado el 20/12/2026']],
            note: 'Precio publicado por [MG Motor Argentina](https://www.mgargentina.ar/model/MG-HS-HEV), consultado el 20/12/2026.',
          },
        ],
      },
      {
        heading: 'Motor híbrido y prestaciones',
        blocks: [
          {
            type: 'paragraph',
            text: 'Combina un motor naftero 1.5 turbo de 1.496 cm³ y 140 HP con uno eléctrico de 135 kW, para 221 HP y 340 Nm combinados. Tiene caja automática, tracción delantera y una batería de 1,8 kWh que se recarga durante la marcha.',
          },
          {
            type: 'paragraph',
            text: 'MG declara 7,9 segundos de 0 a 100 km/h, 190 km/h de velocidad máxima y un consumo combinado de 5,5 L/100 km. El folleto oficial publica las potencias en HP y kW.',
          },
          {
            type: 'table',
            caption: 'Medidas del MG HS Hybrid',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.670 × 1.890 × 1.663 mm'],
              ['Distancia entre ejes', '2.765 mm'],
              ['Baúl', '441 L'],
              ['Tanque', '55 L'],
              ['Peso', '1.690 kg'],
              ['Llantas', '19 pulgadas'],
            ],
            note: 'Fuente: [folleto oficial del MG HS Hybrid](https://d32t3vbefah0xk.cloudfront.net/AR/brochure/mg-hs-hev.pdf).',
          },
        ],
      },
      {
        heading: 'Equipamiento',
        blocks: [
          {
            type: 'list',
            items: [
              '6 airbags, control de estabilidad y monitoreo de presión de neumáticos.',
              'Asistencias MG Pilot: frenado autónomo de emergencia, control crucero adaptativo con Stop & Go, mantenimiento de carril y alerta de punto ciego.',
              'Cámara 360° y sensores de estacionamiento delanteros y traseros.',
              'Instrumental digital y pantalla multimedia de 12,3 pulgadas, con Android Auto y Apple CarPlay inalámbricos.',
              'Climatizador automático bizona, techo panorámico, portón trasero eléctrico y asientos delanteros calefaccionados y ventilados.',
            ],
          },
          {
            type: 'paragraph',
            text: 'El folleto oficial publica una garantía de 6 años o 120.000 km para el vehículo y de 7 años o 140.000 km para la batería HEV.',
          },
        ],
      },
      {
        heading: 'Preguntas frecuentes sobre el MG HS Hybrid',
        blocks: [
          {
            type: 'list',
            items: [
              '¿Cuánto sale el MG HS Hybrid en Argentina? US$ 33.900, según MG Motor Argentina, consultado el 20/12/2026.',
              '¿Hay que enchufarlo? No. Es un híbrido autorrecargable (HEV), que recarga su batería con el funcionamiento del auto.',
              '¿Qué potencia tiene? 221 HP y 340 Nm combinados, con un 1.5 turbo de 140 HP y un motor eléctrico de 135 kW.',
              '¿Cuánto consume? 5,5 L/100 km en ciclo combinado, según el folleto oficial de MG.',
            ],
          },
        ],
      },
      {
        heading: 'Otros modelos MG',
        blocks: [
          {
            type: 'list',
            items: [
              'La gama completa, en la página de [MG](/marcas/mg).',
              'El [MG ZS Hybrid+](/marcas/mg/mg-zs-hybrid), el SUV híbrido compacto de la marca.',
              'Los consumos declarados, en la nota sobre [consumo de autos chinos híbridos](/blog/consumo-autos-chinos-hibridos-argentina).',
              'Para estimar el ahorro frente a un naftero, usá la [calculadora de ahorro](/calculadora-ahorro).',
            ],
          },
        ],
      },
    ],
  },
  'dongfeng-box-430-2026': {
    description:
      'Precio del Dongfeng BOX 430 en Argentina: US$ 24.990 sugerido, vigente hasta el 31/12/2026. Hatchback eléctrico de 95 CV, batería de 43,9 kWh y 310 km WLTC.',
    sections: [
      {
        heading: 'Precio del Dongfeng BOX 430 en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'El Dongfeng BOX 430 es el hatchback 100 % eléctrico que Dongfeng vende en Argentina a través de Logimport S.A., con un precio sugerido de US$ 24.990 según la lista oficial vigente hasta el 31/12/2026 inclusive.',
          },
          {
            type: 'table',
            headers: ['Versión', 'Precio (US$)', 'Tipo de precio', 'Vigencia'],
            rows: [['430', '24.990', 'Precio sugerido', 'Hasta el 31/12/2026 inclusive']],
            note: 'Lista de precios sugerida de [Dongfeng Motors Argentina](https://www.dongfengmotors.com.ar/legales-modelos/), válida para compras en concesionarios oficiales de Logimport S.A. hasta el 31/12/2026 inclusive. Incluye IVA, pero no flete, formularios ni patentamiento. Dongfeng aclara que el precio final lo fija el concesionario.',
          },
        ],
      },
      {
        heading: 'Motor, batería y carga',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tiene un motor eléctrico sincrónico de imanes permanentes de 95 CV (70 kW) y tracción delantera, con modos de conducción Sport, Economy y Comfort. La batería es LFP de 43,9 kWh y la autonomía declarada es de 310 km según el ciclo WLTC.',
          },
          {
            type: 'paragraph',
            text: 'La toma de carga es Type 2 para corriente alterna y CCS2 para continua, con cargador de a bordo de 6,6 kW. Según Dongfeng, la carga del 30 % al 80 % lleva 30 minutos.',
          },
          {
            type: 'table',
            caption: 'Medidas del Dongfeng BOX 430',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.020 × 1.810 × 1.570 mm'],
              ['Distancia entre ejes', '2.663 mm'],
              ['Peso en orden de marcha', '1.582 kg'],
              ['Neumáticos', '215/55 R17'],
            ],
            note: 'Fuente: [ficha técnica oficial del Dongfeng BOX](https://www.dongfengmotors.com.ar/wp-content/uploads/2026/04/Ficha-te%CC%81cnica-Dongfeng-BOX.pdf).',
          },
        ],
      },
      {
        heading: 'Equipamiento',
        blocks: [
          {
            type: 'list',
            items: [
              'Airbags frontales, laterales delanteros y de cortina, control de estabilidad y monitoreo de presión de neumáticos.',
              'Frenado automático de urgencia, alerta de colisión frontal, control de crucero adaptativo y asistente de mantenimiento de carril.',
              'Cámaras con vista panorámica de 360° y radar de estacionamiento trasero.',
              'Pantalla multimedia de 12 pulgadas, cuadro digital de 5 pulgadas y cargador inalámbrico.',
              'Climatizador automático, asiento del conductor con ajuste eléctrico, calefacción y ventilación.',
            ],
          },
          {
            type: 'paragraph',
            text: 'La garantía es de 8 años o 200.000 km, lo que ocurra primero, para el tren de potencia, y de 5 años o 150.000 km para el resto del vehículo durante ese primer período.',
          },
        ],
      },
      {
        heading: 'Preguntas frecuentes sobre el Dongfeng BOX 430',
        blocks: [
          {
            type: 'list',
            items: [
              '¿Cuánto sale el Dongfeng BOX 430? US$ 24.990 sugerido, según la lista oficial de Dongfeng vigente hasta el 31/12/2026 inclusive.',
              '¿Qué autonomía tiene? 310 km según el ciclo WLTC, con una batería LFP de 43,9 kWh.',
              '¿Cuánto tarda en cargar? Del 30 % al 80 % en 30 minutos en carga rápida, según Dongfeng.',
              '¿Qué potencia tiene? 95 CV (70 kW), con tracción delantera.',
            ],
          },
        ],
      },
      {
        heading: 'Otros eléctricos y modelos Dongfeng',
        blocks: [
          {
            type: 'list',
            items: [
              'La gama de la marca, en la página de [Dongfeng](/marcas/dongfeng).',
              'Los modelos, autonomías y tiempos de carga, en la nota sobre [autos chinos eléctricos en Argentina](/blog/autos-chinos-electricos-argentina).',
              'Otro eléctrico compacto: el [BYD Dolphin Mini](/marcas/byd/dolphin-mini).',
              'Para estimar el tiempo de carga según el cargador, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
            ],
          },
        ],
      },
    ],
  },
  'ora-5-hev-2026': {
    description:
      'Precio del ORA 5 HEV en Argentina: US$ 30.990, precio oficial. SUV híbrido de GWM con 223 CV combinados, motor 1.5 turbo, 7 airbags y garantía de 8 años.',
    sections: [
      {
        heading: 'Precio del ORA 5 HEV en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'El ORA 5 HEV es el SUV híbrido autorrecargable de ORA, la marca de GWM, que se vende en Argentina a US$ 30.990 según el precio publicado por GWM Argentina y consultado el 20/12/2026.',
          },
          {
            type: 'table',
            headers: ['Versión', 'Precio (US$)', 'Tipo de precio', 'Fuente y fecha'],
            rows: [['ORA 5 HEV', '30.990', 'Precio oficial', 'GWM Argentina, consultado el 20/12/2026']],
            note: 'Precio publicado por [GWM Argentina](https://gwm.com.ar/modelos/ora-5), consultado el 20/12/2026. GWM aclara que el importe está expresado en dólares según la cotización oficial del BNA.',
          },
        ],
      },
      {
        heading: 'Motorización híbrida',
        blocks: [
          {
            type: 'paragraph',
            text: 'El sistema combina un motor naftero 1.5 turbo de 150 CV y 240 Nm con uno eléctrico de 190 CV y 236 Nm, para 223 CV y 476 Nm combinados. Usa transmisión automática híbrida y tracción delantera, con modos de conducción Eco, City, Standard y Sport. Como es autorrecargable, no se enchufa.',
          },
          {
            type: 'table',
            caption: 'Medidas del ORA 5 HEV',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.471 × 1.833 × 1.641 mm'],
              ['Distancia entre ejes', '2.720 mm'],
              ['Plazas', '5'],
              ['Baúl', '272 L'],
              ['Neumáticos', '225/60 R18'],
            ],
            note: 'Fuente: [ficha técnica oficial del ORA 5 HEV](https://gwm.com.ar/FT-ORA-05.pdf).',
          },
        ],
      },
      {
        heading: 'Equipamiento',
        blocks: [
          {
            type: 'list',
            items: [
              '7 airbags de serie, ISOFIX y control de estabilidad.',
              'Control crucero adaptativo, frenado autónomo de emergencia, mantenimiento y centrado de carril, alerta de punto ciego y de tráfico cruzado trasero.',
              'Cámara de visión periférica 360° y sensores de estacionamiento traseros.',
              'Cuadro digital de 10,25 pulgadas y pantalla multimedia de 14,6 pulgadas, con Apple CarPlay y Android Auto inalámbricos.',
              'Techo panorámico fijo, portón trasero eléctrico, asientos delanteros eléctricos, calefaccionados y ventilados.',
            ],
          },
          {
            type: 'paragraph',
            text: 'GWM publica para el ORA 5 HEV una garantía oficial de 8 años o 150.000 km.',
          },
        ],
      },
      {
        heading: 'Preguntas frecuentes sobre el ORA 5 HEV',
        blocks: [
          {
            type: 'list',
            items: [
              '¿Cuánto sale el ORA 5 HEV en Argentina? US$ 30.990, según GWM Argentina, consultado el 20/12/2026.',
              '¿El ORA 5 HEV es eléctrico? No. Es un SUV híbrido autorrecargable (HEV), a diferencia del ORA 3, que es 100 % eléctrico.',
              '¿Qué potencia tiene? 223 CV y 476 Nm combinados, con un 1.5 turbo de 150 CV y un motor eléctrico de 190 CV.',
              '¿Qué garantía tiene? 8 años o 150.000 km, según GWM Argentina.',
            ],
          },
        ],
      },
      {
        heading: 'Otros modelos ORA y GWM',
        blocks: [
          {
            type: 'list',
            items: [
              'La gama de la marca, en la página de [ORA](/marcas/ora).',
              'El [ORA 3 (Good Cat)](/marcas/ora/ora-3-good-cat), el hatchback eléctrico de ORA.',
              'El [Haval Jolion HEV](/marcas/haval/jolion-hev), otro SUV híbrido del grupo GWM.',
              'Los consumos declarados, en la nota sobre [consumo de autos chinos híbridos](/blog/consumo-autos-chinos-hibridos-argentina).',
            ],
          },
        ],
      },
    ],
  },
  'jac-e30x-2026': {
    description:
      'JAC E30X en Argentina: hatchback 100 % eléctrico de 135 CV, con batería LFP de 41 kWh y hasta 356 km NEDC. Carga, medidas, equipamiento y garantía de JAC.',
    sections: [
      {
        heading: 'JAC E30X en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'El JAC E30X, que JAC Argentina presenta como EV 30X, es el hatchback 100 % eléctrico de la marca en el país, con un motor de 135 CV (100 kW), batería LFP de 41 kWh y una autonomía de hasta 356 km según el ciclo NEDC.',
          },
        ],
      },
      {
        heading: 'Motor, batería y carga',
        blocks: [
          {
            type: 'paragraph',
            text: 'El motor es sincrónico de imanes permanentes y entrega 135 CV y 175 Nm. JAC declara hasta 405 km en ciclo CLTC, 356 km en NEDC y 293 km en WLTP.',
          },
          {
            type: 'paragraph',
            text: 'En corriente alterna de 6,6 kW, la carga del 0 % al 100 % lleva 7,5 horas, y en continua de 41 kW pasa del 30 % al 80 % en 30 minutos. El conector es CCS Combo 2.',
          },
          {
            type: 'table',
            caption: 'Medidas del JAC E30X',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.025 × 1.770 × 1.560 mm'],
              ['Distancia entre ejes', '2.620 mm'],
              ['Peso en vacío', '1.365 kg'],
              ['Peso bruto', '1.740 kg'],
              ['Neumáticos', '205/50 R17'],
            ],
            note: 'Fuente: [ficha técnica oficial del JAC EV 30X](https://jacargentina.com.ar/wp-content/uploads/2025/11/20250922_jac_ev30x_fichatecnica.pdf).',
          },
        ],
      },
      {
        heading: 'Equipamiento',
        blocks: [
          {
            type: 'list',
            items: [
              'Airbags de conductor, acompañante, laterales delanteros y de cortina, y control de estabilidad.',
              'Control de velocidad crucero adaptativo, frenado automático de emergencia, detección de punto ciego y alerta de tráfico cruzado.',
              'Cámaras con imágenes panorámicas de 360° y 540°, y sensores de estacionamiento traseros.',
              'Pantalla multimedia de 15,6 pulgadas con Apple CarPlay y Android Auto inalámbricos, y tablero digital de 6,2 pulgadas.',
              'Techo panorámico, asiento del conductor eléctrico con memoria, calefaccionado y ventilado.',
            ],
          },
          {
            type: 'paragraph',
            text: 'JAC garantiza el vehículo por 6 años o 150.000 km y la batería por 8 años o 150.000 km, según la [página oficial del EV 30X](https://jacargentina.com.ar/modelos/jacev-30x/).',
          },
        ],
      },
      {
        heading: 'Preguntas frecuentes sobre el JAC E30X',
        blocks: [
          {
            type: 'list',
            items: [
              '¿Qué autonomía tiene el JAC E30X? Hasta 405 km en ciclo CLTC, 356 km en NEDC y 293 km en WLTP, según JAC Argentina.',
              '¿Cuánto tarda en cargar? 7,5 horas del 0 % al 100 % en corriente alterna de 6,6 kW, y 30 minutos del 30 % al 80 % en carga rápida de 41 kW.',
              '¿Qué potencia tiene? 135 CV (100 kW) y 175 Nm.',
              '¿Qué garantía tiene? 6 años o 150.000 km para el vehículo y 8 años o 150.000 km para la batería.',
            ],
          },
        ],
      },
      {
        heading: 'Otros modelos JAC y eléctricos',
        blocks: [
          {
            type: 'list',
            items: [
              'La gama de la marca, en la página de [JAC](/marcas/jac).',
              'El [JAC S2](/marcas/jac/s2), el SUV compacto naftero de JAC.',
              'Las autonomías de otros modelos, en la nota sobre [autos chinos eléctricos en Argentina](/blog/autos-chinos-electricos-argentina).',
              'Para estimar el tiempo de carga según el cargador, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
            ],
          },
        ],
      },
    ],
  },
  'jmev-easy-3-2026': {
    description:
      'Precio del JMEV Easy 3 en Argentina: US$ 17.900, precio sugerido oficial. City car 100 % eléctrico de 68 CV, con batería de 30,24 kWh y hasta 330 km CLTC.',
    sections: [
      {
        heading: 'Precio del JMEV Easy 3 en Argentina',
        blocks: [
          {
            type: 'paragraph',
            text: 'El JMEV Easy 3 es el city car 100 % eléctrico que JMEV vende en Argentina a un precio sugerido de US$ 17.900, según el sitio oficial de JMEV Argentina consultado el 20/12/2026.',
          },
          {
            type: 'table',
            headers: ['Versión', 'Precio (US$)', 'Tipo de precio', 'Fuente y fecha'],
            rows: [['Easy 3', '17.900', 'Precio sugerido', 'JMEV Argentina, consultado el 20/12/2026']],
            note: 'Precio sugerido de venta al público publicado por [JMEV Argentina](https://jmevargentina.com.ar/modelos/easy-3), en dólares según la cotización oficial del BNA, consultado el 20/12/2026. Según JMEV, la compra incluye un cargador Wallbox; la instalación corre por cuenta del comprador.',
          },
        ],
      },
      {
        heading: 'Motor, batería y carga',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tiene un motor eléctrico refrigerado por líquido de 68 CV (50 kW) y 125 Nm, y acelera de 0 a 50 km/h en 4,5 segundos. La batería es de litio, de 30,24 kWh, con optimización de temperatura.',
          },
          {
            type: 'paragraph',
            text: 'La autonomía declarada es de hasta 330 km según el ciclo CLTC. Admite carga de corriente alterna y carga rápida de corriente continua con conector CCS2.',
          },
          {
            type: 'table',
            caption: 'Medidas del JMEV Easy 3',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '3.720 × 1.640 × 1.535 mm'],
              ['Distancia entre ejes', '2.390 mm'],
              ['Peso en vacío', '1.060 kg'],
              ['Neumáticos', '165/65 R15'],
            ],
            note: 'Fuente: [ficha técnica oficial del JMEV Easy 3](https://jmevargentina.com.ar/FT-Easy-3.pdf).',
          },
        ],
      },
      {
        heading: 'Equipamiento',
        blocks: [
          {
            type: 'list',
            items: [
              'Doble airbag frontal, frenos a disco en las cuatro ruedas con ABS+EBD y control electrónico de estabilidad.',
              'Asistencia de arranque en pendientes, monitoreo de presión de neumáticos, ISOFIX y alerta acústica para peatones.',
              'Cámara panorámica de 360° y radar de estacionamiento trasero.',
              'Pantalla táctil de 10,1 pulgadas con Mirror Link inalámbrico, climatizador automático y volante multifunción.',
              'Freno de estacionamiento electrónico con Autohold y levantavidrios eléctricos en las cuatro puertas.',
            ],
          },
          {
            type: 'paragraph',
            text: 'JMEV ofrece una garantía de 3 años o 100.000 km, lo que ocurra primero, para el vehículo, y de 8 años o 120.000 km para la batería.',
          },
        ],
      },
      {
        heading: 'Preguntas frecuentes sobre el JMEV Easy 3',
        blocks: [
          {
            type: 'list',
            items: [
              '¿Cuánto sale el JMEV Easy 3 en Argentina? US$ 17.900 sugerido, según JMEV Argentina, consultado el 20/12/2026.',
              '¿Qué autonomía tiene? Hasta 330 km según el ciclo CLTC, con una batería de 30,24 kWh.',
              '¿Qué potencia tiene? 68 CV (50 kW) y 125 Nm.',
              '¿Qué garantía tiene? 3 años o 100.000 km para el vehículo y 8 años o 120.000 km para la batería.',
            ],
          },
        ],
      },
      {
        heading: 'Otros autos eléctricos',
        blocks: [
          {
            type: 'list',
            items: [
              'Los modelos, autonomías y tiempos de carga, en la nota sobre [autos chinos eléctricos en Argentina](/blog/autos-chinos-electricos-argentina).',
              'Otro eléctrico compacto: el [BYD Dolphin Mini](/marcas/byd/dolphin-mini).',
              'Para estimar el tiempo de carga según el cargador, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
              'Para comparar precios, mirá los [precios de autos chinos de diciembre de 2026](/blog/precios-autos-chinos-argentina-diciembre-2026).',
            ],
          },
        ],
      },
    ],
  },
};

import { CONSULTA_FECHA_DIC } from '@/lib/technical/types';
import { anioDe, basePublic, ficha, fuente, hecho, PEND, seccion } from './helpers';

const dic = CONSULTA_FECHA_DIC;

const sitio = fuente(
  'omoda-sitio',
  'OMODA & JAECOO Argentina',
  'https://www.omodajaecoo.com.ar/',
  'primaria',
  '16/12/2026',
  'El HTML nombra O5, E5 y O7. La imagen principal asocia el O5 al Super Hybrid System. No hay precios ni una ficha por modelo.',
  dic
);
const legales = fuente(
  'omoda-legales',
  'Legales OMODA & JAECOO',
  'https://www.omodajaecoo.com.ar/legal/legales',
  'primaria',
  '30/9/2026',
  'La filial es Chery Omoda&Jaecoo Argentina S.A.U. Menciona ensayos del Omoda 5 y del Omoda 7, sin cifras en ese texto.',
  dic
);

const linea = 'O5, E5 y O7';

function omoda(id: string, nombre: string, descripcion: string, hechoValor: string) {
  return ficha({
    id,
    cobertura: 'integrada',
    correspondencia:
      'Chery Omoda&Jaecoo Argentina S.A.U. opera dos marcas, Omoda y Jaecoo, con una sola filial y una sola red. El 16/12/2026 el sitio nombra solo Omoda O5, E5 y O7. Jaecoo no tiene modelo en ese listado. Los cuadros de potencia de la home no traen el nombre del modelo al lado del número, y no se asignan. No hay precio de lista.',
    fuentes: [sitio, legales],
    secciones: [
      seccion('linea', 'Línea en Argentina', [
        hecho('Modelos nombrados', linea, 'omoda-sitio'),
        hecho(nombre, hechoValor, 'omoda-sitio'),
        hecho('Empresa', 'Chery Omoda&Jaecoo Argentina S.A.U.', 'omoda-legales'),
      ]),
    ],
    conflictos: [],
    pendientes: [
      'Potencia, batería, medidas y precio de este modelo: la home no los rotula y no se publican.',
      'Jaecoo queda como marca aparte, sin ficha argentina en el sitio.',
    ],
    precios: [],
    public: basePublic({
      descripcion,
      combustible: 'Sin confirmar',
      transmision: 'Sin confirmar',
      categoria: 'SUV',
      precio: 'Sin precio de lista publicado.',
      especificaciones: {
        motor: PEND,
        potencia: PEND,
        traccion: PEND,
        capacidad_tanque: PEND,
        peso: PEND,
      },
      caracteristicas: [hechoValor],
      anioNota: anioDe('sitio oficial del 16/12/2026'),
    }),
  });
}

export const omodaSheets = [
  omoda(
    'omoda-o5-2026',
    'O5',
    'SUV de la línea Omoda. El sitio oficial argentino lo presenta con Super Hybrid System, junto con el E5 y el O7.',
    'El sitio lo presenta con Super Hybrid System.'
  ),
  omoda(
    'omoda-e5-2026',
    'E5',
    'SUV de la línea Omoda. El sitio oficial argentino lo nombra junto con el O5 y el O7.',
    'El sitio lo nombra en la línea local, junto con el O5 y el O7.'
  ),
  omoda(
    'omoda-o7-2026',
    'O7',
    'SUV de la línea Omoda. El sitio oficial argentino lo nombra junto con el O5 y el E5.',
    'El sitio lo nombra en la línea local, junto con el O5 y el E5.'
  ),
];

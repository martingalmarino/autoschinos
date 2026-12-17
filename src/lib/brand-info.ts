export const brandDescriptions: Record<string, string> = {
  jac: 'JAC Motors es una de las marcas chinas más importantes en Argentina, ofreciendo vehículos de alta calidad con tecnología moderna y precios competitivos. Desde SUV familiares hasta pick-ups robustas, JAC combina diseño, confort y eficiencia.',
  chery:
    'Chery es una de las marcas chinas más reconocidas en Argentina, destacándose por su innovación tecnológica y diseño moderno. Ofrece SUV compactos y familiares que combinan elegancia, confort y tecnología a precios accesibles.',
  geely:
    'Geely es una de las marcas chinas más innovadoras en Argentina, reconocida por su compromiso con la tecnología y el diseño moderno. Ofrece SUV que combinan elegancia, confort y tecnología de vanguardia.',
  haval:
    'Haval es la marca de SUV de Great Wall Motors (GWM) en Argentina. Su gama incluye el H6, el H6 GT, el H6 PRO HEV, el H7 y el H7 HEV, además de los híbridos Jolion HEV y Jolion PRO HEV.',
  dfsk: 'DFSK es una marca china especializada en vehículos comerciales y SUV en Argentina, ofreciendo soluciones versátiles para el trabajo y la familia a precios accesibles.',
  baic: 'BAIC es una de las marcas chinas más prestigiosas en Argentina, reconocida por su innovación tecnológica y diseño. Ofrece SUV familiares y sedanes a precios competitivos.',
  foton:
    'Foton es una marca china especializada en vehículos comerciales y pick-ups en Argentina, ofreciendo soluciones robustas y confiables para el trabajo.',
  mg: 'MG es una marca con herencia británica y tecnología china establecida en Argentina. Ofrece SUV y sedanes modernos con buena relación calidad-precio.',
  lifan:
    'Lifan es una marca china consolidada en Argentina con vehículos accesibles y confiables, enfocada en movilidad práctica con buena relación calidad-precio.',
  dongfeng:
    'Dongfeng es una de las marcas chinas más grandes del mundo, presente en Argentina con una variada gama de vehículos familiares y comerciales.',
  'great-wall':
    'Great Wall es una marca china de prestigio en Argentina, reconocida por calidad e innovación. Ofrece pick-ups y vehículos robustos y confiables.',
  changan:
    'Changan es una de las marcas chinas más antiguas y respetadas, presente en Argentina con SUV modernos y tecnología avanzada.',
  byd: 'BYD es líder mundial en vehículos eléctricos e híbridos, llegando a Argentina con tecnología de vanguardia en movilidad sustentable.',
  faw: 'FAW (First Automotive Works) es una de las marcas automotrices más grandes de China, con décadas de experiencia en manufactura y una amplia gama de vehículos.',
  ora: 'ORA es la marca eléctrica de GWM. En Argentina el ORA 03 no forma parte de la gama Haval.',
  kyc: 'KYC es la marca del utilitario Mamut documentado por el importador en Argentina. No es la pickup diésel que alguna vez figuró bajo Lifan.',
  soueast:
    'Soueast volvió a la Argentina con el Grupo Antelo como importador y distribuidor exclusivo. La gama publicada arranca con el S06, un SUV híbrido enchufable.',
  omoda:
    'Omoda es una de las dos marcas de Chery Omoda&Jaecoo Argentina S.A.U., filial directa del Grupo Chery. Comparte empresa y red con Jaecoo. En el sitio oficial, la línea con modelos es la de Omoda: el O5, el E5 y el O7.',
  jetour:
    'Jetour se comercializa en Argentina por Lifcar S.A. La gama incluye SUV nafteros e híbridos enchufables, con precios sugeridos publicados por la marca.',
  kaiyi:
    'Kaiyi se comercializa en Argentina con el Grupo Empresario Prieto. La gama oficial son los SUV X3, X3 Pro, X7 Pro y X7 Hybrid.',
};

export function getBrandDescription(brandSlug: string, displayName: string): string {
  return (
    brandDescriptions[brandSlug] ||
    `${displayName} es una marca china reconocida en Argentina por su calidad, innovación y precios competitivos.`
  );
}

export const SPEC_LABELS: Record<string, string> = {
  motor: 'Motor',
  potencia: 'Potencia',
  traccion: 'Tracción',
  capacidad_tanque: 'Capacidad del tanque',
  peso: 'Peso',
};

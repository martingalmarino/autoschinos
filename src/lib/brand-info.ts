export const brandDescriptions: Record<string, string> = {
  jac: 'JAC Motors vende en Argentina el SUV S2, la pick-up T8 y el utilitario X200, que tiene versiones diésel y naftera.',
  chery:
    'Chery ofrece en Argentina SUV, sedanes y pick-ups. Entre sus SUV están el Tiggo 2 Pro, el Tiggo 4 Pro, el Tiggo 4 Hybrid, el Tiggo 7 Pro y el Tiggo 8 Pro, de tres filas.',
  geely:
    'Geely vende en Argentina el ICON, un SUV naftero con caja 7-DCT, y el EX5, un SUV eléctrico. También figuran el Emgrand GS y el Emgrand X7 Sport.',
  haval:
    'Haval es la marca de SUV de Great Wall Motors (GWM) en Argentina. Su gama incluye el H6, el H6 GT, el H6 PRO HEV, el H7 y el H7 HEV, además de los híbridos Jolion HEV y Jolion PRO HEV.',
  dfsk: 'DFSK vende en Argentina las pick-ups C31 (cabina simple) y C32 (doble cabina), la C35 Cargo Van y el SUV compacto Glory 500.',
  baic: 'BAIC vende en Argentina SUV como la X55 II, la X55 Plus, la BJ30 híbrida y los todoterreno BJ40 y BJ60, además de los sedanes U5 Plus y EU5, este último eléctrico.',
  foton:
    'Foton es representada en Argentina por Grupo Corven. Su gama incluye camiones livianos Aumark TM1, utilitarios Gratour T3 y Wonder, vans View y la pick-up diésel Tunland G7.',
  mg: 'MG Motor Argentina vende el hatchback New MG 3, el SUV New MG ZS y el roadster eléctrico MG Cyberster, además de versiones híbridas del MG 3, el ZS y el HS.',
  lifan:
    'Lifan tiene en Argentina el SUV X70, con motor 2.0 de 140 CV, y el MyWay, un SUV de siete plazas con motor de 1.794 cm³ y 132 CV.',
  dongfeng:
    'Dongfeng ofrece en Argentina camiones livianos, medianos y pesados de la línea Captain, además de vans y minibuses como la Van 312 y la U-Van 414.',
  'great-wall':
    'Great Wall, de GWM (Great Wall Motors), vende en Argentina las pick-ups medianas Poer Elite y Poer Luxury, diésel, en versiones de tracción simple y 4x4.',
  changan:
    'Changan es representada en Argentina por el Grupo Antelo y ofrece los híbridos enchufables CS55 Plus (SUV) y EADO Plus (sedán). Su línea de utilitarios incluye el MD201 Cargo Box, la M201 Cargo Van y la MD201 Pickup.',
  byd: 'BYD vende en Argentina el Ti7, un SUV híbrido enchufable DM-p, además de eléctricos como el Dolphin Mini y el Yuan Pro, y los híbridos Song Pro DM-i, Shark, Atto 2 DM-i, Seal 5 DM-i y Seal U DM-i.',
  deepal: 'Deepal vende en Argentina el S05, un SUV híbrido enchufable con batería LFP de 18,4 kWh y pantalla de 15,4 pulgadas.',
  leapmotor:
    'Leapmotor vende en Argentina los SUV ultra híbridos B10 y C10, con generador 1.5 y tracción trasera.',
  tank: 'Tank vende en Argentina el Tank 300, un SUV 4x4 con motor 2.0 turbo y caja automática de 8 marchas.',
  'lynk-co':
    'Lynk & Co vende en Argentina el 06, un SUV híbrido enchufable de 299 CV y 445 Nm, con batería de 19,09 kWh.',
  faw: 'FAW (First Automotive Works) vende en Argentina el furgón Actis Box, el mini truck Actis Truck y el SUV T33, con motor 1.2 turbo y caja DCT de 7 marchas.',
  ora: 'ORA es la marca eléctrica de GWM (Great Wall Motors). En Argentina ofrece el ORA 3 (Good Cat), con 126 kW, batería LFP de 48 kWh y 370 km de autonomía NEDC, y el Ora 5 HEV, un SUV híbrido.',
  kyc: 'KYC vende en Argentina el utilitario Mamut, con motor 1.5 nafta de 108 CV, caja manual de 5 marchas y tracción trasera, en versiones de cabina simple, doble cabina y box.',
  soueast:
    'Soueast volvió a la Argentina con el Grupo Antelo como importador y distribuidor exclusivo. La gama publicada arranca con el S06, un SUV híbrido enchufable.',
  omoda:
    'Omoda es una de las dos marcas de Chery Omoda&Jaecoo Argentina S.A.U., filial directa del Grupo Chery. Comparte empresa y red con Jaecoo. La línea Omoda en Argentina reúne el O5, el E5 y el O7.',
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

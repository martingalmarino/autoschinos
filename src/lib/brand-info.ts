export const brandDescriptions: Record<string, string> = {
  jac: 'JAC Motors vende en Argentina el SUV S2, el hatchback eléctrico E30X, las pick-ups T8 y T9, el JS6 PHEV y el utilitario X200.',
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
  mg: 'MG Motor Argentina vende el hatchback New MG 3, el MG 3 Hybrid, el SUV New MG ZS, el MG ZS Hybrid+, el MG HS Hybrid y el roadster eléctrico MG Cyberster.',
  lifan:
    'Lifan tiene en Argentina el SUV X70, con motor 2.0 de 140 CV, y el MyWay, un SUV de siete plazas con motor de 1.794 cm³ y 132 CV.',
  dongfeng:
    'Dongfeng ofrece en Argentina el hatchback eléctrico BOX 430, camiones de la línea Captain y vans y minibuses como la Van 312 y la U-Van 414.',
  'great-wall':
    'Great Wall, de GWM (Great Wall Motors), vende en Argentina las pick-ups medianas Poer Elite y Poer Luxury, diésel, en versiones de tracción simple y 4x4.',
  changan:
    'Changan es representada en Argentina por el Grupo Antelo y ofrece los híbridos enchufables CS55 Plus, EADO Plus y Deepal S05. Su línea de utilitarios incluye el MD201 Cargo Box, la M201 Cargo Van y la MD201 Pickup.',
  byd: 'BYD vende en Argentina el Ti7, un SUV híbrido enchufable DM-p, además de eléctricos como el Dolphin Mini y el Yuan Pro, y los híbridos Song Pro DM-i, Shark, Atto 2 DM-i, Seal 5 DM-i y Seal U DM-i.',
  leapmotor:
    'Leapmotor vende en Argentina los SUV ultra híbridos B10 y C10, con generador 1.5 y tracción trasera.',
  tank: 'Tank vende en Argentina el Tank 300, un SUV 4x4 con motor 2.0 turbo y caja automática de 8 marchas.',
  'lynk-co':
    'Lynk & Co vende en Argentina el 06, un SUV híbrido enchufable de 299 CV y 445 Nm, con batería de 19,09 kWh.',
  faw: 'FAW (First Automotive Works) vende en Argentina el furgón Actis Box, el mini truck Actis Truck y el SUV T33, con motor 1.2 turbo y caja DCT de 7 marchas.',
  ora: 'ORA es una marca de GWM (Great Wall Motors). En Argentina ofrece el ORA 3 (Good Cat), eléctrico, y el ORA 5 HEV, un SUV híbrido autorrecargable.',
  jmev: 'JMEV es una marca dedicada a la movilidad eléctrica y tiene representación en Argentina, con concesionarios oficiales en varias provincias. En el país ofrece el Easy 3, un city car 100 % eléctrico.',
  kyc: 'KYC vende en Argentina el utilitario Mamut, con motor 1.5 nafta de 108 CV, caja manual de 5 marchas y tracción trasera, en versiones de cabina simple, doble cabina y box.',
  soueast:
    'Soueast volvió a la Argentina con el Grupo Antelo como importador y distribuidor exclusivo. La gama publicada arranca con el S06, un SUV híbrido enchufable.',
  omoda:
    'Omoda es una de las dos marcas de Chery Omoda&Jaecoo Argentina S.A.U., filial directa del Grupo Chery. Comparte empresa y red con Jaecoo. La línea Omoda en Argentina reúne el O5, el E5 y el O7.',
  jetour:
    'Jetour se comercializa en Argentina por Lifcar S.A. La gama incluye SUV nafteros e híbridos enchufables, con precios sugeridos publicados por la marca.',
  kaiyi:
    'Kaiyi se comercializa en Argentina con el Grupo Empresario Prieto. La gama oficial son los SUV X3, X3 Pro, X7 Pro y X7 Hybrid.',
  forthing:
    'Forthing se vende en Argentina con Oriente Motors SRL. La gama incluye los SUV T5 EVO, T5 HEV y T5 MT, el Friday de autonomía extendida y el sedán S7 REEV.',
  gac: 'GAC Motor se importa en Argentina por AVANTEK S.A. La gama incluye los eléctricos AION, los híbridos EMKOO, GS4 y S7, y los nafteros GS8, EMPOW y GS3 EMZOOM.',
  arcfox:
    'Arcfox se comercializa en Argentina con Adachi Motors S.A. La gama es 100 % eléctrica: el T1, el S5, el T5 y el Kaola S.',
  maxus:
    'Maxus se distribuye en Argentina por el Grupo Empresario Prieto. La gama incluye pick-ups T60, la eTerron 9, los furgones eDeliver y el SUV D90.',
  jmc: 'JMC tiene como representante oficial en Argentina a Ralitor S.A. La gama publicada son las pick-ups Grand Avenue y el camión liviano N900.',
  shineray:
    'Shineray se representa en Argentina por Ralitor S.A. La gama son utilitarios: minitrucks T30, T50 y T52, el T50 Box, el M7 Furgón y la M7 Van.',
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

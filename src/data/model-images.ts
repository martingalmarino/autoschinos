import { displayName } from '@/lib/display-name';

export interface ModelPhotoMeta {
  alt: string;
  credit: string;
}

/** Alt y crédito de las fotos que no usan el nombre de la ficha como único texto. */
export const modelPhotoMeta: Record<string, ModelPhotoMeta> = {
  'jetour-x50-2025': {
    alt: 'Jetour X50 gris, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-x70-fl-2026': {
    alt: 'Jetour X70 FL gris oscuro, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-x70-plus-2025': {
    alt: 'Jetour X70 Plus azul, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-dashing-2026': {
    alt: 'Jetour Dashing gris oscuro, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t1-2025': {
    alt: 'Jetour T1 verde, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t1-hibrido-2026': {
    alt: 'Jetour T1 Híbrido blanco, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t2-2025': {
    alt: 'Jetour T2 gris, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'jetour-t2-hibrido-2026': {
    alt: 'Jetour T2 Híbrido gris claro, vista tres cuartos delantera sobre fondo blanco',
    credit: 'Imagen: Jetour Argentina',
  },
  'soueast-s06-2026': {
    alt: 'Soueast S06 gris, vista tres cuartos delantera',
    credit: 'Imagen: SOUEAST Argentina',
  },
  'omoda-o5-2026': {
    alt: 'Omoda O5 claro, vista tres cuartos delantera',
    credit: 'Imagen: OMODA & JAECOO Argentina',
  },
  'omoda-e5-2026': {
    alt: 'Omoda E5 celeste, vista tres cuartos delantera',
    credit: 'Imagen: OMODA & JAECOO Argentina',
  },
  'omoda-o7-2026': {
    alt: 'Omoda O7 dorado, vista tres cuartos delantera',
    credit: 'Imagen: OMODA & JAECOO Argentina',
  },
  'kaiyi-x3-2026': {
    alt: 'Kaiyi X3 blanco, vista tres cuartos delantera frente a un portón',
    credit: 'Imagen: Kaiyi Argentina',
  },
  'kaiyi-x3-pro-2026': {
    alt: 'Kaiyi X3 Pro plateado, vista tres cuartos delantera en una calle urbana',
    credit: 'Imagen: Kaiyi Argentina',
  },
  'kaiyi-x7-pro-2026': {
    alt: 'Kaiyi X7 Pro negro, vista tres cuartos delantera en un camino arbolado',
    credit: 'Imagen: Kaiyi Argentina',
  },
  'kaiyi-x7-hybrid-2026': {
    alt: 'Kaiyi X7 Hybrid gris, vista tres cuartos delantera frente a un portón',
    credit: 'Imagen: Kaiyi Argentina',
  },
  'chery-himla-2026': {
    alt: 'Chery Himla gris, de tres cuartos traseros, en un campo con montañas',
    credit: 'Imagen: Chery Argentina',
  },
  'chery-tiggo-7-pro-2026': {
    alt: 'Chery Tiggo 7 Pro plateado, de tres cuartos delanteros, en una costanera',
    credit: 'Imagen: Chery Argentina',
  },
  'jac-t9-2026': {
    alt: 'JAC T9 blanca, de tres cuartos delanteros, sobre fondo gris',
    credit: 'Imagen: JAC Argentina',
  },
  'jac-js6-phev-2026': {
    alt: 'JAC JS6 PHEV celeste, de tres cuartos delanteros, sobre fondo blanco',
    credit: 'Imagen: JAC Argentina',
  },
  'byd-shark-2026': {
    alt: 'BYD Shark azul, de tres cuartos delanteros, sobre una plataforma',
    credit: 'Imagen: BYD Argentina',
  },
  'byd-atto-2-dm-i-2026': {
    alt: 'BYD Atto 2 DM-i turquesa, de tres cuartos delanteros, en un camino de montaña',
    credit: 'Imagen: BYD Argentina',
  },
  'byd-seal-5-dm-i-2026': {
    alt: 'BYD Seal 5 DM-i gris, de tres cuartos delanteros, junto a un puente sobre el mar',
    credit: 'Imagen: BYD Argentina',
  },
  'byd-seal-u-dm-i-2026': {
    alt: 'BYD Seal U DM-i gris, de frente en tres cuartos, sobre un piso claro',
    credit: 'Imagen: BYD Argentina',
  },
  'changan-cs55-plus-2026': {
    alt: 'Changan CS55 Plus blanco, de perfil, sobre fondo blanco',
    credit: 'Imagen: Changan Argentina',
  },
  'changan-eado-plus-2026': {
    alt: 'Changan EADO Plus gris oscuro, de tres cuartos delanteros, en un estudio',
    credit: 'Imagen: Changan Argentina',
  },
  'chery-tiggo-4-hybrid-2026': {
    alt: 'Chery Tiggo 4 Hybrid blanco, visto desde arriba, con techo panorámico y tapizado oscuro',
    credit: 'Imagen: Chery Argentina',
  },
  'haval-h7-2026': {
    alt: 'Haval H7 gris oscuro, de perfil, en un estudio negro',
    credit: 'Imagen: GWM Argentina',
  },
  'haval-h7-hev-2026': {
    alt: 'Haval H7 HEV, interior con pantalla central y tablero digital',
    credit: 'Imagen: GWM Argentina',
  },
  'haval-jolion-hev-2026': {
    alt: 'Haval Jolion HEV celeste, de tres cuartos delanteros, sobre fondo negro',
    credit: 'Imagen: GWM Argentina',
  },
  'deepal-s05-2026': {
    alt: 'Deepal S05 gris, de frente, junto a una pileta y el mar',
    credit: 'Imagen: Deepal Argentina',
  },
  'leapmotor-b10-2026': {
    alt: 'Leapmotor B10 celeste, detalle del frente y la parrilla',
    credit: 'Imagen: Leapmotor Argentina',
  },
  'leapmotor-c10-2026': {
    alt: 'Leapmotor C10 verde oscuro, de tres cuartos delanteros, en un camino de montaña',
    credit: 'Imagen: Leapmotor Argentina',
  },
  'tank-300-2026': {
    alt: 'Tank 300 naranja, de perfil, con auxilio atrás y fondo blanco',
    credit: 'Imagen: GWM Argentina',
  },
  'geely-icon-2026': {
    alt: 'Geely ICON plateado, de tres cuartos delanteros, en un estudio claro',
    credit: 'Imagen: Geely Argentina',
  },
  'geely-ex5-2026': {
    alt: 'Geely EX5 gris claro, de tres cuartos traseros, entre pinos',
    credit: 'Imagen: Geely Argentina',
  },
  'lynk-co-06-2026': {
    alt: 'Lynk Co 06 gris, de perfil, cruzando un puente al atardecer',
    credit: 'Imagen: Lynk & Co Argentina',
  },
  'byd-ti7-2026': {
    alt: 'BYD Ti7 verde, de tres cuartos delanteros, en una calle de ciudad',
    credit: 'Imagen: BYD Argentina',
  },
  'mg-zs-hybrid-2026': {
    alt: 'MG ZS Hybrid+ rojo, de tres cuartos delanteros, en un estudio',
    credit: 'Imagen: MG Motor Argentina',
  },
  'mg-3-hybrid-2026': {
    alt: 'MG 3 Hybrid azul, visto de frente en tres cuartos, en un espacio moderno con paredes curvas terracota y celestes',
    credit: 'Imagen: MG Motor Argentina',
  },
  'mg-hs-hybrid-2026': {
    alt: 'MG HS Hybrid gris, visto de frente en tres cuartos, en una explanada frente a un edificio con fachada de vidrio',
    credit: 'Imagen: MG Motor Argentina',
  },
  'dongfeng-box-430-2026': {
    alt: 'Dongfeng BOX 430 celeste, visto de frente en tres cuartos, circulando por una avenida entre edificios antiguos',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'ora-5-hev-2026': {
    alt: 'ORA 5 HEV gris, visto desde arriba en tres cuartos, sobre una terraza frente al mar',
    credit: 'Imagen: GWM Argentina',
  },
  'jac-e30x-2026': {
    alt: 'JAC E30X blanco con techo negro, visto de frente, sobre un escenario con luces circulares de colores',
    credit: 'Imagen: JAC Argentina',
  },
  'jmev-easy-3-2026': {
    alt: 'JMEV Easy 3 celeste, visto de frente en tres cuartos, circulando por una calle urbana junto a un edificio',
    credit: 'Imagen: JMEV Argentina',
  },
  'forthing-t5-evo-2026': {
    alt: 'Forthing T5 EVO gris, visto de frente en tres cuartos, circulando por un puente',
    credit: 'Imagen: Forthing Argentina',
  },
  'forthing-t5-hev-2026': {
    alt: 'Forthing T5 HEV plateado, visto de frente en tres cuartos, de noche frente a edificios iluminados',
    credit: 'Imagen: Forthing Argentina',
  },
  'forthing-t5-mt-2026': {
    alt: 'Forthing T5 MT blanco, visto de frente en tres cuartos, en un camino al atardecer',
    credit: 'Imagen: Forthing Argentina',
  },
  'forthing-friday-2026': {
    alt: 'Forthing Friday blanco, visto desde atrás, con la insignia Friday REEV en el portón',
    credit: 'Imagen: Forthing Argentina',
  },
  'forthing-s7-reev-2026': {
    alt: 'Forthing S7 REEV blanco, visto de perfil, en un túnel de viento con líneas de flujo',
    credit: 'Imagen: Forthing Argentina',
  },
  'gac-aion-ut-2026': {
    alt: 'GAC AION UT beige, visto de frente en tres cuartos, frente a un edificio de vidrio',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-aion-v-2026': {
    alt: 'GAC AION V beige, visto de frente en tres cuartos, en un estudio',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-aion-es-2026': {
    alt: 'GAC AION ES plateado, visto de frente desde arriba, sobre una superficie clara',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-s7-2026': {
    alt: 'GAC S7 verde, visto de perfil, junto a un espejo de agua con niebla y árboles',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-emkoo-2026': {
    alt: 'GAC EMKOO celeste, visto de frente en tres cuartos, bajo una estructura de hormigón',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-gs4-2026': {
    alt: 'GAC GS4 plateado, visto de frente en tres cuartos, sobre un piso de ladrillos',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-gs8-2026': {
    alt: 'GAC GS8 azul, visto de frente, sobre un terreno de tierra con cielo dorado',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-empow-2026': {
    alt: 'GAC EMPOW verde, visto de frente, circulando al atardecer',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'gac-gs3-emzoom-2026': {
    alt: 'GAC GS3 EMZOOM blanco, visto de frente en tres cuartos, frente a un edificio de ladrillo',
    credit: 'Imagen: GAC Motor Argentina',
  },
  'arcfox-t1-2026': {
    alt: 'Arcfox T1 lila, visto de frente, estacionado frente a una casa moderna',
    credit: 'Imagen: Arcfox Argentina',
  },
  'arcfox-s5-2026': {
    alt: 'Arcfox S5 plateado, visto de frente en tres cuartos, circulando junto a un guardarraíl',
    credit: 'Imagen: Arcfox Argentina',
  },
  'arcfox-t5-2026': {
    alt: 'Arcfox T5 gris, visto de perfil, circulando por una calle urbana',
    credit: 'Imagen: Arcfox Argentina',
  },
  'arcfox-kaola-s-2026': {
    alt: 'Arcfox Kaola S celeste, visto de perfil, en un estudio',
    credit: 'Imagen: Arcfox Argentina',
  },
  'maxus-t60-max-2026': {
    alt: 'Maxus T60 MAX blanca, vista de frente en tres cuartos, en un campo bajo un cielo de tormenta',
    credit: 'Imagen: Maxus Argentina',
  },
  'maxus-t60-cs-2026': {
    alt: 'Maxus T60 CS blanca, de cabina simple, vista de frente en tres cuartos, en un campo cosechado',
    credit: 'Imagen: Maxus Argentina',
  },
  'maxus-t60-ma-2026': {
    alt: 'Maxus T60 blanca, vista de frente en tres cuartos, levantando polvo en un camino de tierra',
    credit: 'Imagen: Maxus Argentina',
  },
  'maxus-eterron-9-2026': {
    alt: 'Maxus eTerron 9 gris, vista de frente en tres cuartos, estacionada junto a árboles',
    credit: 'Imagen: Maxus Argentina',
  },
  'maxus-edeliver-5-2026': {
    alt: 'Maxus eDeliver 5 plateado, visto de frente en tres cuartos, circulando por una avenida',
    credit: 'Imagen: Maxus Argentina',
  },
  'maxus-edeliver-9-2026': {
    alt: 'Maxus eDeliver 9 blanco, con la puerta lateral abierta, mientras cargan cajas',
    credit: 'Imagen: Maxus Argentina',
  },
  'maxus-d90-2026': {
    alt: 'Maxus D90 negro, visto de frente en tres cuartos, circulando por una avenida arbolada',
    credit: 'Imagen: Maxus Argentina',
  },
  'jmc-grand-avenue-gl-slx-2026': {
    alt: 'JMC Grand Avenue GL/SLX blanca, vista de frente en tres cuartos, en un playón',
    credit: 'Imagen: JMC Argentina',
  },
  'jmc-grand-avenue-pro-2026': {
    alt: 'JMC Grand Avenue Pro roja, vista de frente en tres cuartos, frente a un edificio',
    credit: 'Imagen: JMC Argentina',
  },
  'jmc-n900-2026': {
    alt: 'JMC N900 blanco, visto de atrás en tres cuartos, con la caja de carga abierta',
    credit: 'Imagen: JMC Argentina',
  },
  'shineray-t30-2026': {
    alt: 'Shineray T30 blanco, visto de frente en tres cuartos, frente a un edificio',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-t50-2026': {
    alt: 'Shineray T50 blanco, visto de frente en tres cuartos, en un playón con otros utilitarios',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-t52-2026': {
    alt: 'Shineray T52 blanco, de doble cabina, visto de frente en tres cuartos, sobre piso mojado',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-t50-box-2026': {
    alt: 'Shineray T50 Box blanco, con caja refrigerada, visto de frente en tres cuartos',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-m7-furgon-2026': {
    alt: 'Shineray M7 Furgón blanco, visto de frente en tres cuartos, sobre piso mojado',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-m7-van-2026': {
    alt: 'Shineray M7 Van blanca, vista de frente en tres cuartos, sobre piso mojado',
    credit: 'Imagen: Shineray Argentina',
  },
  'chery-arrizo-8-hybrid-2026': {
    alt: 'Chery Arrizo 8 Hybrid plateado, de tres cuartos delanteros, sobre un puente rojo',
    credit: 'Imagen: Chery Argentina',
  },
  'jac-js4-2026': {
    alt: 'JAC JS4 celeste, de frente y de perfil, sobre una terraza con la ciudad de fondo',
    credit: 'Imagen: JAC Argentina',
  },
  'jac-js8-pro-2026': {
    alt: 'JAC JS8 Pro rojo, de frente y de tres cuartos, sobre una terraza con la ciudad de fondo',
    credit: 'Imagen: JAC Argentina',
  },
  'dongfeng-mage-hev-2026': {
    alt: 'Dongfeng MAGE HEV negro, de tres cuartos delanteros, en un estudio',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'dongfeng-huge-hev-2026': {
    alt: 'Dongfeng HUGE HEV blanco, de tres cuartos delanteros, junto al mar',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'haval-h6-pro-hev-2026': {
    alt: 'Haval H6 PRO HEV blanco, de tres cuartos delanteros, sobre fondo blanco',
    credit: 'Imagen: GWM Argentina',
  },
  'foton-aumark-tm1-cs-2025': {
    alt: 'Foton Aumark TM1 Cabina Simple blanco, de tres cuartos delanteros, sobre fondo blanco',
    credit: 'Imagen: Foton Argentina',
  },
  'foton-gratour-t3-cs-2025': {
    alt: 'Foton Gratour T3 Cabina Simple plateado, de tres cuartos delanteros, sobre fondo blanco',
    credit: 'Imagen: Foton Argentina',
  },
  'dongfeng-van-312-2025': {
    alt: 'Dongfeng Van 312 blanca, de perfil, con la puerta lateral abierta',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'dongfeng-van-312l-cargo-2025': {
    alt: 'Dongfeng Van 312L Cargo plateada, de tres cuartos delanteros, en un campo',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'dfsk-glory-580-2026': {
    alt: 'DFSK Glory 580 azul, vista de frente en tres cuartos, sobre fondo negro',
    credit: 'Imagen: DFSK Argentina',
  },
  'dfsk-glory-600-2026': {
    alt: 'DFSK Glory 600 blanco, vista de frente en tres cuartos, sobre fondo verde',
    credit: 'Imagen: DFSK Argentina',
  },
  'dfsk-e5-plus-2026': {
    alt: 'DFSK E5 Plus azul, vista de frente en tres cuartos, sobre fondo verde',
    credit: 'Imagen: DFSK Argentina',
  },
  'dfsk-k01h-2026': {
    alt: 'DFSK K01H blanco, vista de frente en tres cuartos, dentro de un depósito',
    credit: 'Imagen: DFSK Argentina',
  },
  'dfsk-ec31-2026': {
    alt: 'DFSK eC31 blanco, vista trasera, con la caja de carga abierta',
    credit: 'Imagen: DFSK Argentina',
  },
  'dfsk-ec35-2026': {
    alt: 'DFSK eC35 blanco, vista trasera en tres cuartos, con las puertas abiertas',
    credit: 'Imagen: DFSK Argentina',
  },
  'forthing-u-tour-2026': {
    alt: 'Forthing U-Tour blanco, vista de frente en tres cuartos, sobre fondo blanco',
    credit: 'Imagen: Forthing Argentina',
  },
  'forthing-u-tour-hev-2026': {
    alt: 'Forthing U-Tour HEV gris, vista de frente en tres cuartos, sobre fondo oscuro',
    credit: 'Imagen: Forthing Argentina',
  },
  'forthing-v9-hev-2026': {
    alt: 'Forthing V9 HEV azul, vista de frente en tres cuartos, sobre el asfalto',
    credit: 'Imagen: Forthing Argentina',
  },
  'forthing-v9-phev-2026': {
    alt: 'Forthing V9 PHEV blanco, vista de frente en tres cuartos, sobre fondo claro',
    credit: 'Imagen: Forthing Argentina',
  },
  'shineray-t32-2026': {
    alt: 'Shineray T32 blanco, vista de frente en tres cuartos, frente a un muro de ladrillo',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-x30-furgon-2026': {
    alt: 'Shineray X30 Furgón, vista exterior publicada por la marca',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-x30l-furgon-2026': {
    alt: 'Shineray X30L Furgón, vista exterior publicada por la marca',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-x30l-familiar-2026': {
    alt: 'Shineray X30L Familiar, vista exterior publicada por la marca',
    credit: 'Imagen: Shineray Argentina',
  },
  'shineray-x30l-ev-2026': {
    alt: 'Shineray X30L EV, vista exterior publicada por la marca',
    credit: 'Imagen: Shineray Argentina',
  },
  'kyc-furgon-v7-2026': {
    alt: 'KYC Furgón V7 plateado, vista de frente en tres cuartos, sobre fondo claro',
    credit: 'Imagen: KYC',
  },
  'foton-tunland-v7-2026': {
    alt: 'Foton Tunland V7 gris, vista de frente en tres cuartos, sobre fondo negro',
    credit: 'Imagen: Foton Argentina',
  },
  'foton-toano-2026': {
    alt: 'Foton Toano blanco, vista trasera en tres cuartos, sobre una calle',
    credit: 'Imagen: Foton Argentina',
  },
  'foton-eview-connect-2026': {
    alt: 'Foton eView Connect blanco, vista de frente en tres cuartos, de noche',
    credit: 'Imagen: Foton Argentina',
  },
  'foton-ztruck-2026': {
    alt: 'Foton Ztruck plateado de cabina doble, vista de frente en tres cuartos',
    credit: 'Imagen: Foton Argentina',
  },
  'dongfeng-captain-t-515-2026': {
    alt: 'Dongfeng Captain T 515 blanco, vista de frente en tres cuartos, sobre fondo blanco',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'dongfeng-captain-w-412-cs-caja-2026': {
    alt: 'Dongfeng Captain W 412 CS Caja blanco, vista de frente en tres cuartos, sobre fondo negro',
    credit: 'Imagen: Dongfeng Argentina',
  },
  'rely-r8-2026': {
    alt: 'Rely R8 negra, vista de frente en tres cuartos, sobre fondo negro',
    credit: 'Imagen: Rely Argentina',
  },
  'skywell-et5-2026': {
    alt: 'Skywell ET5 gris, vista de frente, sobre fondo negro',
    credit: 'Imagen: Skywell Argentina',
  },
};

export function modelPhotoAlt(model: { id: string; brand: string; nombre: string }): string {
  return modelPhotoMeta[model.id]?.alt ?? displayName(model.brand, model.nombre);
}

export function modelPhotoCredit(id: string): string | undefined {
  return modelPhotoMeta[id]?.credit;
}

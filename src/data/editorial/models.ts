import type { EditorialEntry } from '@/lib/content-blocks';
import { fichasDiciembreEditorial } from './fichas-diciembre';

const JOLION_FACELIFT = 'https://gwm.com.ar/FT-Jolion-FACELIFT.pdf';
const JOLION_HEV = 'https://gwm.com.ar/modelos/jolion-hev';
const JOLION_PRO = 'https://gwm.com.ar/modelos/jolion-pro-hev';
const JOLION_PRO_PDF = 'https://gwm.com.ar/FT-Jolion-Pro-HEV-2.pdf';

/** Descriptions escritas a mano. La plantilla automática cortaba la frase o se hablaba a sí misma. */
const handwrittenDescriptions: Record<string, string> = {
  'chery-himla-2026':
    'Precio del Chery Himla en Argentina: desde US$ 32.500 (Comfort 4x2), precio de lista. Pick-up diésel 2.3 de 161 CV y 420 Nm, con caja manual o automática.',
  'chery-tiggo-7-pro-2026':
    'Precio del Chery Tiggo 7 Pro en Argentina: desde US$ 30.500 (MHEV), precio de lista. El MHEV rinde 147 CV y el PHEV combina 278 CV.',
  'jac-t9-2026':
    'JAC T9 en Argentina: pick-up doble cabina con diésel 2.0 de 170 CV, caja automática de 8 marchas y tracción 4x2 o 4x4. Versiones, medidas y ficha técnica.',
  'jac-js6-phev-2026':
    'El JAC JS6 PHEV es un SUV híbrido enchufable en Argentina, con batería de 21,62 kWh y hasta 120 km eléctricos (NEDC). Versiones y ficha técnica.',
  'byd-shark-2026':
    'Precio del BYD Shark en Argentina: US$ 59.990 (Shark 6), precio de lista. Pick-up híbrida enchufable, con 100 km eléctricos (NEDC) y 840 km combinados.',
  'byd-atto-2-dm-i-2026':
    'Precio del BYD Atto 2 DM-i en Argentina: US$ 33.990, configurador oficial. SUV híbrido enchufable, con 110 km eléctricos (NEDC) y 1.100 km combinados.',
  'chery-arrizo-8-hybrid-2026':
    'Precio del Chery Arrizo 8 Hybrid en Argentina: desde US$ 34.600 (Comfort), lista Chery. Sedán PHEV 1.5T de 278 CV combinados, con DHT y 8 airbags.',
  'jac-js4-2026':
    'Precio del JAC JS4 en Argentina: US$ 27.900, precio sugerido. SUV 1.5 turbo de 147 CV, caja CVT, 6 airbags y baúl de 520 a 1.050 litros.',
  'jac-js8-pro-2026':
    'JAC JS8 Pro en Argentina: SUV de 7 plazas con motor 1.5 turbo de 182 CV y 300 Nm, caja 7DCT y 6 airbags. Versiones, medidas y ficha técnica.',
  'dongfeng-mage-hev-2026':
    'Precio del Dongfeng MAGE HEV en Argentina: US$ 30.990, precio sugerido. SUV híbrido 1.5T de 292 CV y 565 Nm combinados, con consumo WLTC de 4,97 L/100 km.',
  'dongfeng-huge-hev-2026':
    'Precio del Dongfeng HUGE HEV en Argentina: US$ 33.990, precio sugerido. SUV híbrido 1.5T de 245 CV y 540 Nm combinados, con 6 airbags y tanque de 52 litros.',
  'haval-h6-pro-hev-2026':
    'Precio del Haval H6 PRO HEV en Argentina: US$ 35.500, precio sugerido. SUV híbrido con 243 CV y 530 Nm combinados, caja DHT y tanque de 61 litros.',
  'byd-seal-5-dm-i-2026':
    'Precio del BYD Seal 5 DM-i en Argentina: US$ 31.990, precio de lista. Sedán híbrido enchufable, con hasta 1.600 km (NEDC) y consumo de 3,7 L/100 km.',
  'byd-seal-u-dm-i-2026':
    'Precio del BYD Seal U DM-i en Argentina: US$ 47.990, precio de lista. SUV híbrido enchufable, con batería Blade de 18,3 kWh y hasta 1.105 km (NEDC).',
  'changan-cs55-plus-2026':
    'Precio del Changan CS55 Plus en Argentina: US$ 31.990, precio oficial. SUV híbrido enchufable, con hasta 1.215 km combinados (CLTC) y motor eléctrico de 212 HP.',
  'changan-eado-plus-2026':
    'Precio del Changan EADO Plus en Argentina: US$ 29.990, precio oficial. Sedán híbrido enchufable, con batería de 18,4 kWh y 132 km eléctricos (NEDC).',
  'chery-tiggo-2-pro-2025':
    'Precio del Chery Tiggo 2 Pro en Argentina: desde US$ 23.000 (Comfort MT), precio de lista. Tiene 1.499 cm³ y 116 CV, con caja manual o CVT.',
  'geely-emgrand-gs-2025':
    'Geely Emgrand GS en Argentina: crossover 1.8 de 140 HP en versiones GS, GL y GSP. La GSP tiene ESP; las GS y GL no. Versiones, medidas y ficha técnica.',
  'dfsk-c35-2025':
    'DFSK C35 Cargo Van en Argentina: furgón 1.5 de 101 CV, con 5,1 m³, 1.000 kg de carga y caja manual de 5 marchas. Medidas y ficha técnica.',
  'jac-s2-2025':
    'Precio del JAC S2 en Argentina: US$ 23.900, precio oficial. SUV 1.5 con versiones Intelligent manual y Luxury CVT. Versiones y ficha técnica.',
  'jac-t8-2024':
    'Precio del JAC T8 en Argentina: US$ 37.900, precio oficial. Pick-up 4x4 con motor 2.0 diésel de 136 CV y caja manual de 6 marchas. Versiones y ficha técnica.',
  'jac-x200-2025':
    'Precio del JAC X200 en Argentina: US$ 31.900, precio oficial. Utilitario con diésel 2.0 de 136 CV o nafta 2.0 de 150 CV, y 1.500 kg de carga.',
  'haval-h6-2025':
    'Precio del Haval H6 en Argentina: US$ 39.900 (4WD), precio oficial. SUV mediano con motor 2.0 turbo de 235 CV y caja 9DCT. Versiones y ficha técnica.',
  'haval-h6-hev-2025':
    'Haval H6 HEV en Argentina: SUV híbrido, distinto del H6 PRO HEV, con térmico 1.5 turbo de 147 HP y eléctrico de 174 HP. Versiones, medidas y ficha técnica.',
  'haval-h6gt-2025':
    'Precio del Haval H6GT en Argentina: US$ 44.400, precio oficial. SUV coupé con motor 2.0 turbo de 201 HP, DCT de 7 marchas y tracción 4WD.',
  'haval-jolion-pro-hev-2025':
    'Precio del Haval Jolion PRO HEV en Argentina: US$ 32.990 (Supreme), precio oficial. Es 1.5 atmosférico: 94 HP térmicos, 154 HP eléctricos y 188 HP combinados.',
  'baic-x55-ii-2025':
    'Precio del BAIC X55 II en Argentina: US$ 36.900 para Luxury y HEV, precio de lista. La Luxury es 1.5 turbo con DCT de 7 marchas.',
  'baic-bj30-2025':
    'Precio del BAIC BJ30 en Argentina: desde US$ 35.800 (4x2) y US$ 42.499 (4x4), precio de lista. El 4x4 es híbrido, con caja DHT y tracción integral.',
  'baic-bj40-2025':
    'Precio del BAIC BJ40 en Argentina: desde US$ 54.500 (Pro) y US$ 63.900 (2.0T Plus), precio de lista. El PLUS tiene un 2.0 turbo de 221 HP.',
  'baic-eu5-2025':
    'Precio del BAIC EU5 en Argentina: US$ 28.900, precio de lista. Sedán eléctrico de 163 HP, con batería de 49,6 kWh y 416 km NEDC. Versiones y ficha técnica.',
  'foton-gratour-t3-cd-2025':
    'Foton Gratour T3 Cabina Doble en Argentina: mini truck de 86 CV, con cinco plazas, caja de 2,10 m y 1.320 kg de carga. Medidas y ficha técnica.',
  'foton-wonder-cd-2025':
    'Foton Wonder Cabina Doble en Argentina: mini truck con motor de 1.597 cm³ y 120 HP, caja de 2,14 m y tara de 1.335 kg. Medidas y ficha técnica.',
  'changan-md201-cargo-box-2025':
    'Changan MD201 Cargo Box en Argentina: furgón de caja cerrada, con motor de 1.243 cm³ y 92 HP y 855 kg de carga. Medidas y ficha técnica.',
  'changan-md201-cargo-van-2025':
    'Changan M201 Cargo Van en Argentina: furgón con motor de 1.243 cm³ y 92 HP, caja manual de 5 marchas y 650 kg de carga. Medidas y ficha técnica.',
  'changan-md201-pickup-2025':
    'Changan MD201 Pickup en Argentina: mini truck de 92 HP y manual de 5 marchas, con caja de carga de 2,75 m y 950 kg. Medidas y ficha técnica.',
  'mg-3-2025':
    'Precio del MG 3 (New MG 3) en Argentina: US$ 21.900, precio oficial. Hatchback naftero Luxury de 1.498 cm³, 114 HP y caja CVT. Versiones y ficha técnica.',
  'mg-zs-2025':
    'Precio del MG ZS (New MG ZS) en Argentina: US$ 24.900, precio oficial. SUV naftero Comfort de 114 HP y Luxury turbo de 168 HP, con caja CVT.',
  'mg-cyberster-2025':
    'Precio del MG Cyberster en Argentina: US$ 130.000, precio oficial. Roadster eléctrico de tracción integral, con 375 kW, 77 kWh y 446 km WLTP.',
  'faw-actis-box-2025':
    'FAW Actis Box en Argentina: furgón con motor 1.5 de 102 CV, volumen de 6,44 m³ y 650 kg de carga. Medidas y ficha técnica.',
  'faw-t33-2025':
    'FAW T33 en Argentina: SUV con motor 1.2 turbo de 143 CV, de 4 cilindros y caja DCT de 7 marchas. Versiones, medidas y ficha técnica.',
  'dongfeng-captain-w310-2025':
    'Dongfeng Captain W 310 en Argentina: camión liviano con motor Wuling 1.3 nafta de 90 HP y carga de 1.180 kg. Medidas y ficha técnica.',
  'dongfeng-captain-c1016-2025':
    'Dongfeng Captain C 1016 en Argentina: camión con motor Cummins 3.8 de 154 HP y 500 Nm, y carga de 6.005 kg. Medidas y ficha técnica.',
  'dongfeng-van-312l-cargo-2025':
    'Dongfeng Van 312L Cargo en Argentina: furgón con motor 1.6 de 120 HP, volumen de 6,5 m³ y 1.190 kg de carga. Medidas y ficha técnica.',
  'dongfeng-van-312l-bus-2025':
    'Dongfeng Van 312L Bus en Argentina: minibús con motor 1.6 de 120 HP, 10+1 plazas y frenos ABS, EBD y ESC. Medidas y ficha técnica.',
  'dongfeng-uvan-414-bus-2025':
    'Dongfeng U-Van 414 Bus en Argentina: minibús con motor Renault 2.3 diésel de 136 HP y 14+1 plazas. Medidas y ficha técnica.',
  'lifan-mamut-2025':
    'Precio del KYC Mamut en Argentina: desde ARS 36.600.000 (cabina simple dual), precio sugerido. Utilitario naftero 1.6 de 122 CV y caja manual de 5 marchas.',
  'byd-dolphin-mini-2025':
    'Precio del BYD Dolphin Mini en Argentina: desde US$ 23.990 (GL), precio de concesionaria (ArgenDreams, 19/12/2026). Hatchback eléctrico de 65 kW.',
  'byd-yuan-pro-2025':
    'Precio del BYD Yuan Pro en Argentina: desde US$ 30.990 (GL), precio oficial. SUV eléctrico; la GS tiene 130 kW, batería de 45,12 kWh y 380 km de autonomía.',
  'dongfeng-captain-c815-2025':
    'Dongfeng Captain C 815 en Argentina: camión mediano con motor Nissan 3.0 diésel de 148 HP, carga de 4.550 kg y peso bruto de 8.000 kg.',
  'greatwall-poer-luxury-2025':
    'Precio del Great Wall Poer Luxury en Argentina: US$ 41.990 (Super Luxury 8AT), precio oficial. Pick-up diésel 4WD con motor 2.0 de 163 CV y 400 Nm.',
  'jetour-x50-2025':
    'Precio del Jetour X50 en Argentina: US$ 26.900, precio oficial. SUV con motor 1.5 turbo de 156 CV, doble embrague de 6 marchas y tracción delantera.',
  'jetour-x70-fl-2026':
    'Precio del Jetour X70 FL en Argentina: US$ 31.900, precio oficial. SUV de siete plazas con motor 1.5 turbo de 156 CV y doble embrague de 6 marchas.',
  'jetour-x70-plus-2025':
    'Precio del Jetour X70 Plus en Argentina: US$ 37.900, precio oficial. SUV de siete plazas con motor 1.6 turbo de 197 CV y doble embrague de 7 marchas.',
  'jetour-dashing-2026':
    'Precio del Jetour Dashing en Argentina: desde US$ 29.900 (1.5T), precio oficial. Las versiones 1.5 turbo rinden 147 CV y la 1.6 turbo, 197 CV.',
  'jetour-t1-2025':
    'Precio del Jetour T1 en Argentina: US$ 47.900, precio oficial. SUV con motor 2.0 turbo de 254 CV, caja automática de 8 marchas y tracción integral.',
  'jetour-t1-hibrido-2026':
    'Precio del Jetour T1 Híbrido en Argentina: US$ 35.800, precio oficial. SUV híbrido enchufable, con naftero 1.5 turbo de 140 CV y eléctrico de 150 kW.',
  'jetour-t2-2025':
    'Precio del Jetour T2 en Argentina: US$ 56.500, precio oficial. SUV con motor 2.0 turbo de 254 CV, doble embrague de 7 marchas y tracción integral.',
  'jetour-t2-hibrido-2026':
    'Precio del Jetour T2 Híbrido en Argentina: US$ 66.500, precio oficial. SUV híbrido enchufable, con versión delantera de 156 CV y 4WD de 600 CV combinados.',
  'chery-tiggo-4-hybrid-2026':
    'Precio del Chery Tiggo 4 Hybrid en Argentina: US$ 32.500, precio oficial. Híbrido 1.5 DHT de 160 CV combinados, con batería de 5,2 Ah y 7 airbags.',
  'haval-h7-2026':
    'Precio del Haval H7 en Argentina: US$ 37.900, precio oficial. SUV 4WD con motor 2.0 turbo de 231 CV y 380 Nm, caja 9DCT y pantalla de 15,6 pulgadas.',
  'haval-h7-hev-2026':
    'Precio del Haval H7 HEV en Argentina: US$ 37.900, precio oficial. Híbrido 1.5 turbo con 247 CV y 540 Nm combinados, caja DHT y consumo mixto de 5,3 L/100 km.',
  'haval-jolion-hev-2026':
    'Precio del Haval Jolion HEV en Argentina: US$ 28.990 (Supreme), precio oficial. Híbrido 1.5 de 94 HP y 154 HP eléctricos, caja DHT y tanque de 55 L.',
  'deepal-s05-2026':
    'Precio del Deepal S05 en Argentina: US$ 33.990, precio oficial. SUV híbrido enchufable, eléctrico de 218 CV y batería LFP de 18,4 kWh.',
  'leapmotor-b10-2026':
    'Leapmotor B10 en Argentina: SUV ultra híbrido con motor eléctrico de 215 CV y 240 Nm, batería LFP de 18,8 kWh y autonomía combinada de 900 km.',
  'leapmotor-c10-2026':
    'Leapmotor C10 en Argentina: SUV ultra híbrido de 215 CV y 320 Nm, con pantalla de 14,6 pulgadas, 7 airbags y autonomía combinada de 1.150 km.',
  'tank-300-2026':
    'Precio del Tank 300 en Argentina: US$ 51.900, precio oficial. SUV 4x4 con motor 2.0 turbo de 217 HP y 380 Nm, caja automática de 8 marchas y tanque de 70 L.',
  'geely-icon-2026':
    'Precio del Geely ICON en Argentina: US$ 30.800, precio oficial. SUV con motor turbo 1.5 de 181 CV y 290 Nm, caja 7-DCT y consumo de 6,3 L/100 km WLTC.',
  'geely-ex5-2026':
    'Geely EX5 en Argentina: SUV eléctrico de 214 HP, con batería de 60,2 kWh, 430 km de autonomía combinada WLTP y 6 airbags.',
  'lynk-co-06-2026':
    'Lynk & Co 06 en Argentina: SUV híbrido enchufable de 299 CV y 445 Nm, con batería de 19,09 kWh, 105 km eléctricos NEDC y pantalla de 14,6 pulgadas.',
  'byd-ti7-2026':
    'Precio del BYD Ti7 en Argentina: desde US$ 59.990, precio oficial. SUV híbrido enchufable DM-p, con 354 CV, tracción integral y batería de 26,6 kWh.',
  'soueast-s06-2026':
    'Precio del Soueast S06 en Argentina: US$ 30.900 (Comfort), precio oficial. SUV híbrido enchufable de 265 CV combinados y batería LFP de 19,5 kWh.',
  'mg-3-hybrid-2026':
    'Precio del MG 3 Hybrid en Argentina: desde US$ 23.500 (Comfort), precio oficial. Hatchback híbrido de 191 HP combinados, caja AT3 y consumo de 4,4 L/100 km.',
  'mg-hs-hybrid-2026':
    'Precio del MG HS Hybrid en Argentina: US$ 33.900, precio oficial. SUV híbrido de 221 HP combinados, con motor 1.5 turbo, batería de 1,8 kWh y 5,5 L/100 km.',
  'dongfeng-box-430-2026':
    'Precio del Dongfeng BOX 430 en Argentina: US$ 24.990 sugerido, vigente hasta el 31/12/2026. Hatchback eléctrico de 95 CV, batería de 43,9 kWh y 310 km WLTC.',
  'ora-5-hev-2026':
    'Precio del ORA 5 HEV en Argentina: US$ 30.990, precio oficial. SUV híbrido de GWM con 223 CV combinados, motor 1.5 turbo, 7 airbags y garantía de 8 años.',
  'jac-e30x-2026':
    'JAC E30X en Argentina: hatchback 100 % eléctrico de 135 CV, con batería LFP de 41 kWh y hasta 356 km NEDC. Carga, medidas, equipamiento y garantía de JAC.',
  'jmev-easy-3-2026':
    'Precio del JMEV Easy 3 en Argentina: US$ 17.900, precio sugerido oficial. City car 100 % eléctrico de 68 CV, con batería de 30,24 kWh y hasta 330 km CLTC.',
  'forthing-t5-evo-2026':
    'Forthing T5 EVO en Argentina: SUV naftero 1.5 turbo de 197 HP y 285 Nm, caja DCT de 7 marchas y medidas de 4.565 × 1.860 × 1.690 mm.',
  'forthing-t5-hev-2026':
    'Forthing T5 HEV en Argentina: SUV híbrido de 255 CV combinados, batería ternaria de 2,0 kWh y hasta 850 km WLTP. Medidas y ficha técnica.',
  'forthing-t5-mt-2026':
    'Forthing T5 MT en Argentina: SUV naftero 1.6 de 120 CV y 155 Nm, caja manual de 5 marchas y medidas de 4.460 × 1.812 × 1.750 mm.',
  'forthing-friday-2026':
    'Forthing Friday en Argentina: SUV de autonomía extendida, 163 CV eléctricos, batería LFP de 31,94 kWh y al menos 200 km NEDC eléctricos.',
  'forthing-s7-reev-2026':
    'Forthing S7 REEV en Argentina: sedán de autonomía extendida, 209 CV, batería LFP de 28,4 kWh y hasta 1.250 km WLTP combinados.',
  'gac-aion-ut-2026':
    'Precio del GAC AION UT en Argentina: desde US$ 26.490, precio de lista. Hatchback eléctrico con 400 km NEDC en Elite y 500 km NEDC en Premium.',
  'gac-aion-v-2026':
    'Precio del GAC AION V en Argentina: US$ 36.990, precio de lista. SUV eléctrico de 201 hp, batería LFP de 75,26 kWh y 602 km NEDC de autonomía.',
  'gac-aion-es-2026':
    'Precio del GAC AION ES en Argentina: US$ 33.800, precio de lista. Sedán eléctrico de 134 hp, batería LFP de 55,2 kWh y 442 km NEDC de autonomía.',
  'gac-s7-2026':
    'Precio del GAC S7 en Argentina: US$ 79.990, precio de lista. SUV híbrido enchufable 4WD de 492 CV combinados y 150 km eléctricos NEDC de autonomía.',
  'gac-emkoo-2026':
    'Precio del GAC EMKOO en Argentina: desde US$ 33.800, precio de lista. SUV híbrido de 238 CV combinados, caja DHT y tracción delantera.',
  'gac-gs4-2026':
    'Precio del GAC GS4 en Argentina: US$ 34.990, precio de lista. SUV híbrido de 238 CV combinados, caja 2 DHT y baúl de 638 litros.',
  'gac-gs8-2026':
    'Precio del GAC GS8 en Argentina: US$ 60.000, precio de lista. SUV naftero de 7 asientos, motor 2.0 turbo de 251 CV y tracción integral.',
  'gac-empow-2026':
    'Precio del GAC EMPOW en Argentina: US$ 33.000, precio de lista. Sedán naftero 1.5 turbo de 177 CV y 270 Nm, con caja de doble embrague.',
  'gac-gs3-emzoom-2026':
    'Precio del GAC GS3 EMZOOM en Argentina: desde US$ 31.900, precio de lista. SUV naftero 1.5 turbo de 177 CV y caja de doble embrague.',
  'arcfox-t1-2026':
    'Arcfox T1 en Argentina: hatchback 100 % eléctrico de 95 CV y 176 Nm, batería LFP y hasta 375 km NEDC. Medidas y ficha técnica.',
  'arcfox-s5-2026':
    'Arcfox S5 en Argentina: sedán 100 % eléctrico de 250 CV y 360 Nm, batería LFP de 65 kWh y 530 km NEDC. Carga, medidas y ficha.',
  'arcfox-t5-2026':
    'Arcfox T5 en Argentina: SUV 100 % eléctrico de 250 CV y 360 Nm, batería LFP de 65 kWh y 475 km NEDC. Medidas y ficha técnica.',
  'arcfox-kaola-s-2026':
    'Arcfox Kaola S en Argentina: monovolumen eléctrico de 5 plazas, batería LFP de 58,8 kWh y 470 km NEDC. Medidas y ficha técnica.',
  'maxus-t60-max-2026':
    'Maxus T60 MAX en Argentina: pick-up diésel 4x4 de 163 HP y 400 Nm, caja automática ZF de 8 marchas y medidas de 5.365 mm de largo.',
  'maxus-t60-cs-2026':
    'Maxus T60 CS en Argentina: pick-up diésel de cabina simple, 163 HP y 400 Nm, caja manual de 6 marchas y tracción 4x2 o 4x4.',
  'maxus-t60-ma-2026':
    'Maxus T60 en Argentina: pick-up diésel de 163 HP y 400 Nm, caja manual de 6 marchas, tracción 4x2 o 4x4 y 5.365 mm de largo.',
  'maxus-eterron-9-2026':
    'Maxus eTerron 9 en Argentina: pick-up 100 % eléctrica de 442 HP y 700 Nm, batería de 102,2 kWh y 430 km WLTP en ciclo combinado.',
  'maxus-edeliver-5-2026':
    'Maxus eDeliver 5 en Argentina: furgón 100 % eléctrico de 120 kW y 240 Nm, batería de 64 kWh y hasta 335 km WLTP en ciclo mixto.',
  'maxus-edeliver-9-2026':
    'Maxus eDeliver 9 en Argentina: furgón 100 % eléctrico con batería LFP de 88,5 kWh, 201 HP y 315 km WLTP en ciclo mixto. Ficha técnica.',
  'maxus-d90-2026':
    'Maxus D90 en Argentina: SUV diésel mild hybrid de 7 asientos, 218 HP y 500 Nm, caja automática de 8 marchas y tracción Super 4WD.',
  'jmc-grand-avenue-gl-slx-2026':
    'JMC Grand Avenue GL/SLX en Argentina: pick-up de 5,4 m, con nafta 2.3 de 241 HP o diésel 2.3 de 175 HP. Versiones y ficha técnica.',
  'jmc-grand-avenue-pro-2026':
    'JMC Grand Avenue Pro en Argentina: pick-up naftera de 5,5 m, motor 2.3 de 254 HP y 450 Nm, con caja automática ZF de 8 marchas.',
  'jmc-n900-2026':
    'JMC N900 en Argentina: camión liviano diésel de 107 HP y 260 Nm, caja manual de 5 marchas, tracción 2WD y 4.650 mm de largo.',
  'shineray-t30-2026':
    'Shineray T30 en Argentina: minitruck naftero de cabina simple, motor 1.6 de 115 hp y 155 Nm, con 1.485 kg de carga útil.',
  'shineray-t50-2026':
    'Shineray T50 en Argentina: minitruck naftero de cabina simple, motor 1.6 de 115 hp y 156 Nm, con 1.825 kg de carga útil.',
  'shineray-t52-2026':
    'Shineray T52 en Argentina: minitruck naftero de doble cabina, motor 1.6 de 115 hp y 156 Nm, con 1.550 kg de carga útil. Ficha técnica.',
  'shineray-t50-box-2026':
    'Shineray T50 Box en Argentina: utilitario naftero con caja refrigerada, 115 hp, 1.420 kg de carga y 10,4 m³ de volumen. Ficha técnica.',
  'shineray-m7-furgon-2026':
    'Shineray M7 Furgón en Argentina: furgón naftero 2.0 de 136 hp y 194 Nm, con 2 plazas, 650 kg de carga y 5,0 m³ de volumen.',
  'shineray-m7-van-2026':
    'Shineray M7 Van en Argentina: van naftera 2.0 de 136 hp y 194 Nm, con 7 plazas, espacio para 5 valijas y caja manual de 5 marchas.',
  'omoda-o5-2026':
    'Omoda O5 en Argentina: SUV híbrido autorrecargable de 224 HP combinados, consumo mixto de 5,1 L/100 km y baúl de 372 litros.',
  'omoda-e5-2026':
    'Omoda E5 en Argentina: SUV 100% eléctrico de 208 HP, batería de 58,9 kWh, 505 km NEDC y carga del 20 al 80 % en 26 minutos.',
  'omoda-o7-2026':
    'Omoda O7 en Argentina: SUV híbrido enchufable de 275 CV combinados, con 60 km de autonomía eléctrica y baúl de 590 litros.',
  'dfsk-glory-580-2026':
    'DFSK Glory 580 en Argentina: SUV naftero de 7 plazas, motor 1.8 de 131 HP y 176 Nm, tanque de 58 L y baúl de 375 litros.',
  'dfsk-glory-600-2026':
    'DFSK Glory 600 en Argentina: SUV de 7 asientos, motor 1.5 turbo de 184 CV y 300 Nm, caja automática de 6 marchas y tracción delantera.',
  'dfsk-e5-plus-2026':
    'Precio del DFSK E5 Plus en Argentina: US$ 34.500. SUV híbrido enchufable de 7 plazas, batería de 18 kWh y 97 km eléctricos WLTC.',
  'dfsk-k01h-2026':
    'DFSK K01H en Argentina: minitruck naftero 1.2 de 82 HP y 115 Nm, caja manual de 5 marchas, tracción trasera y carga de 907 kg.',
  'dfsk-ec31-2026':
    'DFSK eC31 en Argentina: pick-up eléctrica de 60 kW y 200 Nm, batería LFP de 38,7 kWh, dos asientos y peso bruto de 2.600 kg.',
  'dfsk-ec35-2026':
    'DFSK eC35 en Argentina: furgón eléctrico de 60 kW y 200 Nm, con batería LFP de 38,7 kWh y peso bruto de 2.600 kg. Ficha técnica.',
  'forthing-u-tour-2026':
    'Forthing U-Tour en Argentina: monovolumen naftero con motor 1.5 turbo de 197 HP y 285 Nm, caja DCT de 7 marchas y 10 airbags.',
  'forthing-u-tour-hev-2026':
    'Forthing U-Tour HEV en Argentina: monovolumen híbrido de 7 asientos, con 252 hp combinados, motor 1.5 turbo y 10 airbags.',
  'forthing-v9-hev-2026':
    'Forthing V9 HEV en Argentina: monovolumen híbrido de 7 asientos, 252 CV combinados, tanque de 55 L y hasta 750 km de autonomía.',
  'forthing-v9-phev-2026':
    'Forthing V9 PHEV en Argentina: monovolumen híbrido enchufable de 7 asientos, con 252 CV y 280 Nm combinados y 10 airbags.',
  'shineray-t32-2026':
    'Shineray T32 en Argentina: minitruck naftero de doble cabina, motor 1.6 de 115 hp y 155 Nm, con caja de carga de 2.510 mm.',
  'shineray-x30-furgon-2026':
    'Shineray X30 Furgón en Argentina: furgón naftero 1.5 de 102 hp, con 2 plazas, 835 kg de carga, 4,2 m³ y frenos ABS con ESP.',
  'shineray-x30l-furgon-2026':
    'Shineray X30L Furgón en Argentina: furgón naftero 1.5 de 102 hp y 1.025 kg, en versiones de 2 asientos con 5,0 m³ y de 5 asientos.',
  'shineray-x30l-familiar-2026':
    'Shineray X30L Familiar en Argentina: van naftera de 7 plazas, motor 1.5 de 102 hp, doble airbag y aire de doble evaporador.',
  'shineray-x30l-ev-2026':
    'Shineray X30L EV en Argentina: van eléctrica de 7 plazas, con 80 hp, 220 Nm y batería de 41,9 kWh. Ficha técnica del modelo.',
  'kyc-furgon-v7-2026':
    'Precio del KYC Furgón V7 en Argentina: ARS 37.900.000, precio sugerido. Naftero de 116 CV, carga de 1.005 kg y 5,9 m³ de volumen.',
  'foton-tunland-v7-2026':
    'Foton Tunland V7 en Argentina: pick-up 4x4 mild hybrid 48 V, 175 hp combinados, 451 Nm, caja automática de 8 marchas y 6 airbags.',
  'foton-toano-2026':
    'Foton Toano en Argentina: furgón diésel 2.5 de 156 HP y 415 Nm, caja manual de 6 marchas, en versiones L2H2 de 9,1 m³ y L3H3.',
  'foton-eview-connect-2026':
    'Foton eView Connect en Argentina: furgón eléctrico de hasta 125 kW y 245 Nm, baterías LFP y autonomía de hasta 310 km WLTP.',
  'foton-ztruck-2026':
    'Foton Ztruck en Argentina: minitruck naftero de cabina simple o doble, motor 1.25 de 90 HP y 118 Nm, con caja manual de 5 marchas.',
  'dongfeng-captain-t-515-2026':
    'Dongfeng Captain T 515 en Argentina: camión liviano diésel de 148 hp y 330 Nm, caja manual de 5 marchas y carga de 2.810 kg.',
  'dongfeng-captain-w-412-cs-caja-2026':
    'Dongfeng Captain W 412 CS Caja en Argentina: camión naftero de 122 hp y 161 Nm, con caja cerrada, tanque de 45 L y carga de 1.650 kg.',
  'rely-r8-2026':
    'Rely R8 en Argentina: pick-up diésel 4WD de 120 kW y 420 Nm, caja manual de 6 marchas o automática de 8, en Comfort, Luxury y Limited.',
  'skywell-et5-2026':
    'Skywell ET5 en Argentina: SUV eléctrico de 150 kW y 320 Nm, batería ternaria de 71,984 kWh, 411 km de autonomía y 6 airbags.',
};

export const modelEditorial: Record<string, EditorialEntry> = {
  ...Object.fromEntries(
    Object.entries(handwrittenDescriptions).map(([id, description]) => [id, { description }])
  ),
  'lifan-mamut-2025': {
    title: 'KYC Mamut: desde ARS 36.600.000 y ficha técnica',
    description:
      'Precio del KYC Mamut en Argentina: desde ARS 36.600.000 (cabina simple dual), precio sugerido. Utilitario naftero 1.6 de 122 CV y caja manual de 5 marchas.',
  },
  'baic-x55-ii-2025': {
    title: 'BAIC X55 II: precio US$ 36.900 y ficha técnica',
    description:
      'Precio del BAIC X55 II en Argentina: US$ 36.900 para Luxury y HEV, precio de lista. La Luxury es 1.5 turbo con DCT de 7 marchas.',
  },
  'foton-view-cs2-2025': {
    description:
      'Foton View CS2 en Argentina: van de la gama de utilitarios Foton. Comparte catálogo con las pickups Tunland y los Aumark.',
  },
  ...fichasDiciembreEditorial,
  'haval-jolion-2025': {
    title: 'Haval Jolion: ficha técnica, versiones y medidas',
    description:
      'El Haval Jolion naftero en Argentina ofrece versiones Deluxe y Supreme, con motor 1.5 turbo de 141 HP, caja DCT de 7 marchas y tanque de 55 L.',
    sections: [
      {
        heading: 'Versiones del Haval Jolion',
        blocks: [
          {
            type: 'paragraph',
            text: 'La ficha oficial del Jolion facelift distingue dos versiones nafteras, Deluxe y Supreme, con la misma mecánica.',
          },
          {
            type: 'table',
            headers: ['Versión', 'Motor', 'Potencia', 'Caja', 'Tracción'],
            rows: [
              ['Jolion Deluxe', '1.5 turbo', '141 HP', 'DCT de 7 marchas', 'Delantera'],
              ['Jolion Supreme', '1.5 turbo', '141 HP', 'DCT de 7 marchas', 'Delantera'],
            ],
            note: `Fuente: [ficha técnica Jolion facelift de GWM Argentina](${JOLION_FACELIFT}), consultada el 16/12/2026.`,
          },
        ],
      },
      {
        heading: 'Jolion, Jolion HEV y Jolion PRO HEV: diferencias',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Motorización', 'Potencia', 'Caja'],
            rows: [
              ['Jolion (Deluxe y Supreme)', 'Nafta, 1.5 turbo', '141 HP', 'DCT de 7 marchas'],
              [
                '[Haval Jolion HEV](/marcas/haval/jolion-hev)',
                'Híbrido: 1.5 nafta + motor eléctrico',
                '94 CV nafta + 154 CV eléctrico',
                'Híbrida DHT',
              ],
              [
                '[Haval Jolion PRO HEV](/marcas/haval/jolion-pro-hev)',
                'Híbrido: 1.5 nafta + motor eléctrico',
                '188 HP combinados',
                'DHT',
              ],
            ],
            note: `Fuentes: [ficha Jolion facelift](${JOLION_FACELIFT}) (naftero); [página del Jolion HEV en GWM Argentina](${JOLION_HEV}); [ficha Jolion PRO HEV de GWM Argentina](${JOLION_PRO_PDF}). Consultadas el 16/12/2026.`,
          },
        ],
      },
      {
        heading: 'Motor y consumo del Haval Jolion',
        blocks: [
          {
            type: 'paragraph',
            text: 'El Jolion naftero usa un 1.5 turbo de 141 HP entre 5.600 y 6.000 rpm, con tanque de 55 litros.',
          },
          {
            type: 'paragraph',
            text: 'GWM publica consumos para sus híbridos Jolion:',
          },
          {
            type: 'table',
            headers: ['Modelo', 'Ciudad', 'Mixto', 'Ruta'],
            rows: [
              ['Jolion HEV', '15,9 km/L', '15,9 km/L', '19,2 km/L'],
              ['Jolion PRO HEV', '27 km/L', '19,6 km/L', '16,6 km/L'],
            ],
            note: `Fuentes: [ficha Jolion facelift](${JOLION_FACELIFT}); páginas de GWM Argentina del [Jolion HEV](${JOLION_HEV}) y del [Jolion PRO HEV](${JOLION_PRO}). Consultadas el 16/12/2026.`,
          },
        ],
      },
      {
        heading: 'Medidas del Haval Jolion',
        blocks: [
          {
            type: 'table',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.472 × 1.841 × 1.619 mm'],
              ['Distancia entre ejes', '2.700 mm'],
              ['Despeje', '163 mm'],
              ['Tanque', '55 L'],
            ],
            note: `Fuente: [ficha Jolion facelift de GWM Argentina](${JOLION_FACELIFT}).`,
          },
        ],
      },
      {
        heading: 'Rivales y modelos relacionados',
        blocks: [
          {
            type: 'list',
            items: [
              '[Haval H6](/marcas/haval/h6), el SUV mediano naftero de la marca.',
              '[Haval H6 HEV](/marcas/haval/h6-hev), el H6 híbrido.',
              '[Chery Tiggo 4 Pro](/marcas/chery/tiggo-4-pro), otro SUV compacto chino.',
              '[BAIC X55 II](/marcas/baic/x55-ii), SUV compacto naftero.',
              'Toda la gama, en la página de [Haval](/marcas/haval).',
            ],
          },
        ],
      },
    ],
  },
  'byd-song-pro-dmi-2025': {
    title: 'BYD Song Pro DM-i: desde US$ 35.490 y ficha técnica',
    description:
      'Precio del BYD Song Pro DM-i en Argentina: desde US$ 35.490 (GL), precio oficial. SUV híbrido enchufable, versiones GL y GS y ficha técnica.',
    sections: [
      {
        heading: 'Precio del BYD Song Pro DM-i',
        blocks: [
          {
            type: 'table',
            headers: ['Modelo', 'Versión', 'Precio (US$)', 'Tipo de precio'],
            rows: [
              ['Song Pro DM-i', 'GL', '35.490', 'Precio de compra publicado'],
              ['Song Pro DM-i', 'GS, interior Gravel Beige', '36.990', 'Precio de compra publicado'],
              ['Song Pro DM-i', 'GS, interior Black', '37.490', 'Precio de compra publicado'],
            ],
            note: 'Fuente: [configurador oficial de BYD Argentina](https://www.byd.com/ar/order/order-song-pro), consultado el 16/12/2026. El GL (71 km) sale igual en todas las combinaciones. El GS (100 km) cambia según el interior, con los nombres que usa el configurador. BYD indica que los precios están sujetos a cambios y remite al distribuidor. No hay fecha de vigencia publicada.',
          },
        ],
      },
      {
        heading: 'Versiones del BYD Song Pro DM-i: GL y GS',
        blocks: [
          {
            type: 'table',
            headers: ['Dato', 'GL', 'GS'],
            rows: [
              ['Batería Blade', '12,9 kWh', '18,3 kWh'],
              ['Autonomía eléctrica (NEDC)', '71 km', '100 km'],
              ['Autonomía combinada (NEDC)', '1.001 km', '1.030 km'],
              ['Consumo combinado (NEDC)', '4,4 L/100 km', '4,5 L/100 km'],
              ['Control de crucero', 'Convencional', 'Adaptativo (ACC)'],
              ['Asistencias', '—', 'AEB, BSD y RCTA'],
              ['Techo y carga inalámbrica', 'No', 'Sí'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Las dos versiones comparten 6 airbags, ESC, pantalla giratoria de 12,8 pulgadas, climatizador bizona, Apple CarPlay y Android Auto.',
          },
          {
            type: 'paragraph',
            text: 'Fuente: [ficha técnica Song Pro de BYD Argentina](https://www.byd.com/material/byd-site/ar/flyers_argentina/new/AR-BYD-SONG-PRO-20250903.pdf).',
          },
        ],
      },
      {
        heading: 'Medidas del BYD Song Pro',
        blocks: [
          {
            type: 'table',
            headers: ['Dato', 'Valor'],
            rows: [
              ['Largo × ancho × alto', '4.738 × 1.860 × 1.710 mm'],
              ['Distancia entre ejes', '2.712 mm'],
              ['Tanque', '52 L'],
              ['Neumáticos', '225/60 R18'],
            ],
            note: 'Fuente: [ficha técnica Song Pro de BYD Argentina](https://www.byd.com/material/byd-site/ar/flyers_argentina/new/AR-BYD-SONG-PRO-20250903.pdf).',
          },
        ],
      },
      {
        heading: 'Otros modelos BYD',
        blocks: [
          {
            type: 'list',
            items: [
              'Toda la gama, en la página de [BYD](/marcas/byd).',
              '[BYD Dolphin Mini](/marcas/byd/dolphin-mini) y [BYD Yuan Pro](/marcas/byd/yuan-pro), los eléctricos de la marca.',
              'El [BYD Ti7](/blog/byd-ti7-argentina-precio-oficial), el SUV súper híbrido DM-p.',
              'Para estimar el ahorro frente a un naftero, usá la [calculadora de ahorro](/calculadora-ahorro).',
            ],
          },
        ],
      },
    ],
  },
  'byd-yuan-pro-2025': {
    title: 'BYD Yuan Pro: precio desde US$ 30.990 y ficha técnica',
    description: handwrittenDescriptions['byd-yuan-pro-2025']!,
  },
  'byd-dolphin-mini-2025': {
    title: 'BYD Dolphin Mini: precio desde US$ 23.990 y ficha técnica',
    description: handwrittenDescriptions['byd-dolphin-mini-2025']!,
  },
  'kyc-furgon-v7-2026': {
    title: 'KYC Furgón V7: precio ARS 37.900.000 y ficha técnica',
    description: handwrittenDescriptions['kyc-furgon-v7-2026']!,
  },
  'mg-zs-2025': {
    description: handwrittenDescriptions['mg-zs-2025']!,
    sections: [
      {
        heading: 'Naftero e híbrido',
        blocks: [
          {
            type: 'paragraph',
            text: 'El [MG ZS Hybrid+](/marcas/mg/mg-zs-hybrid) es otra ficha: híbrido, con caja AT3 y una mecánica distinta.',
          },
        ],
      },
    ],
  },
  'mg-zs-hybrid-2026': {
    title: 'MG ZS Hybrid+: precio desde US$ 27.500 y ficha técnica',
    description:
      'Precio del MG ZS Hybrid+ en Argentina: desde US$ 27.500 (Comfort), precio oficial. Híbrido de 191 HP combinados, caja AT3 y batería de 1,83 kWh.',
    sections: [
      {
        heading: 'Versiones del MG ZS Hybrid+',
        blocks: [
          {
            type: 'table',
            headers: ['Versión', 'Precio', 'Vigencia'],
            rows: [
              ['Comfort', 'US$ 27.500', '18/12/2026'],
              ['Luxury', 'US$ 29.900', '18/12/2026'],
            ],
            note: 'Precio publicado por la marca. Consultado el 18/12/2026. Fuente: [MG Motor Argentina](https://www.mgargentina.ar/model/MG-ZS-HEV) y Autocosmos.',
          },
          {
            type: 'paragraph',
            text: 'El [New MG ZS](/marcas/mg/new-mg-zs) naftero es otra ficha, con caja CVT y motores de 114 HP o 168 HP según la versión.',
          },
        ],
      },
    ],
  },
};

const CHARGE_TIME_LINK =
  'Para estimar cuánto tarda en cargar según el cargador y el porcentaje de batería, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).';

const chargeTimeNotes: Record<string, string> = {
  'ora-3-2025': CHARGE_TIME_LINK,
  'byd-dolphin-mini-2025':
    'El GL y el GS tienen baterías distintas. Para estimar el tiempo de cada versión según el cargador, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
  'byd-yuan-pro-2025': CHARGE_TIME_LINK,
  'byd-song-pro-dmi-2025':
    'El GL y el GS tienen baterías distintas y carga en corriente alterna. Para estimar el tiempo de cada versión, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
  'byd-atto-2-dm-i-2026': CHARGE_TIME_LINK,
  'byd-seal-5-dm-i-2026': CHARGE_TIME_LINK,
  'byd-seal-u-dm-i-2026': CHARGE_TIME_LINK,
  'chery-tiggo-7-pro-2026':
    'La versión PHEV es la que se enchufa. Para estimar su tiempo de carga según el cargador, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
  'jac-js6-phev-2026': CHARGE_TIME_LINK,
  'changan-eado-plus-2026': CHARGE_TIME_LINK,
  'deepal-s05-2026': CHARGE_TIME_LINK,
  'leapmotor-b10-2026': CHARGE_TIME_LINK,
  'leapmotor-c10-2026': CHARGE_TIME_LINK,
  'jetour-t2-hibrido-2026':
    'La ficha 4WD publica batería y potencia de carga. Para estimar ese tiempo según el cargador, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
  'soueast-s06-2026': CHARGE_TIME_LINK,
  'lynk-co-06-2026':
    'La ficha publica la potencia de carga en corriente alterna. Para estimar ese tiempo según el cargador, usá la [calculadora de tiempo de carga](/calculadora-tiempo-carga-auto-electrico).',
};

for (const [id, text] of Object.entries(chargeTimeNotes)) {
  const entry = modelEditorial[id] ?? {};
  modelEditorial[id] = {
    ...entry,
    sections: [
      ...(entry.sections ?? []),
      {
        heading: 'Tiempo de carga',
        blocks: [{ type: 'paragraph', text }],
      },
    ],
  };
}

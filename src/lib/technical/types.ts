/** Tipos del relevamiento argentino. La fecha de consulta no es vigencia. */

export const CONSULTA_FECHA = '2026-11-08' as const;
/** Segunda consulta, para las fichas agregadas en diciembre. No refecha las anteriores. */
export const CONSULTA_FECHA_DIC = '2026-12-16' as const;
/** Consulta de potencia de carga sumada el 19/12/2026. */
export const CONSULTA_FECHA_CARGA = '2026-12-19' as const;
/** Alta de fichas y contraste de fuentes del 20/12/2026. */
export const CONSULTA_FECHA_ALTA = '2026-12-20' as const;
/** Alta de Forthing, GAC, Arcfox, Maxus, JMC y Shineray, consulta del 21/12/2026. */
export const CONSULTA_FECHA_MARCAS = '2026-12-21' as const;
/** Alta de fichas y contraste de fuentes del 26/12/2026. */
export const CONSULTA_FECHA_ALTA_2612 = '2026-12-26' as const;
/** Alta de fichas de prioridad media y baja, consulta del 26/12/2026. */
export const CONSULTA_FECHA_MEDIA = '2026-12-26' as const;
export const CONSULTA_ZONA = 'America/Argentina/Cordoba' as const;
export type ConsultaFecha =
  | typeof CONSULTA_FECHA
  | typeof CONSULTA_FECHA_DIC
  | typeof CONSULTA_FECHA_CARGA
  | typeof CONSULTA_FECHA_ALTA
  | typeof CONSULTA_FECHA_MARCAS
  | typeof CONSULTA_FECHA_ALTA_2612
  | typeof CONSULTA_FECHA_MEDIA;

export type SourceKind = 'primaria' | 'secundaria' | 'historica' | 'prensa';

export type FactStatus = 'confirmado' | 'historico';

export type Cobertura =
  | 'integrada'
  | 'historica'
  | 'retiro'
  | 'pendiente';

export interface Source {
  id: string;
  titulo: string;
  url?: string;
  tipo: SourceKind;
  /** Edición, fecha del documento o de la página, tal como consta. */
  edicion: string;
  consulta: ConsultaFecha;
  nota?: string;
}

export interface Fact {
  etiqueta: string;
  valor: string;
  fuenteId: string;
  estado: FactStatus;
  nota?: string;
}

export interface TechSection {
  id: string;
  titulo: string;
  intro?: string;
  hechos: Fact[];
}

export type PriceStatus =
  | 'lista-fechada'
  | 'observado-sin-vencimiento'
  | 'historico'
  | 'secundario-sin-vigencia'
  | 'prensa-sin-condiciones';

export interface PriceQuote {
  version: string;
  moneda: 'USD' | 'ARS';
  lista?: number;
  bonificado?: number;
  /** Fecha de la lista o "no explicitada". */
  fechaLista: string;
  /** Vigencia que la propia fuente declara, o la ausencia de vigencia. */
  vigencia: string;
  exclusiones?: string;
  fuenteId: string;
  estado: PriceStatus;
  nota?: string;
  /** Fin de vigencia AAAA-MM-DD solo cuando la fuente publica esa fecha. */
  validoHasta?: string;
}

export interface SpecSummary {
  motor: string;
  potencia: string;
  traccion: string;
  capacidad_tanque: string;
  peso: string;
}

export interface PriceSort {
  moneda: 'USD' | 'ARS';
  monto: number;
}

export interface PublicSheet {
  descripcion: string;
  combustible: string;
  transmision: string;
  categoria?: string;
  precio: string;
  /** Solo listas observadas como actuales y comparables. Históricos no ordenan. */
  precioOrden?: PriceSort | null;
  especificaciones: SpecSummary;
  caracteristicas: string[];
  anioNota: string;
  avisoCorto?: string;
  aviso?: string;
}

export interface ModelSheet {
  id: string;
  cobertura: Cobertura;
  /**
   * Año-modelo solo cuando una fuente lo acredita para esta ficha y esta versión.
   * No es la etiqueta del catálogo, la fecha del PDF ni el MY de otro documento.
   */
  anioModelo?: string;
  correspondencia: string;
  fuentes: Source[];
  secciones: TechSection[];
  conflictos: string[];
  pendientes: string[];
  precios: PriceQuote[];
  public: PublicSheet;
}

/**
 * Title y description propios de una ficha.
 * Si el modelo no está, la plantilla usa el title genérico.
 * El PR de textos de Jolion y Song Pro completa este mapa.
 */
export interface ModelEditorialSeo {
  title?: string;
  description?: string;
}

export const modelEditorial: Record<string, ModelEditorialSeo> = {};

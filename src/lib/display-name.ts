function fold(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function clean(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

/** El modelo ya abre con la marca, sin distinguir mayúsculas ni acentos, y en un corte de palabra. */
export function startsWithBrand(brand: string, model: string): boolean {
  const cleanBrand = clean(brand);
  const cleanModel = clean(model);
  if (!cleanBrand || !cleanModel) return false;
  const boundary = new RegExp(`^${escapeRegExp(fold(cleanBrand))}(?![0-9a-z])`);
  return boundary.test(fold(cleanModel));
}

/**
 * Nombre que usa la búsqueda, cuando el nombre de catálogo repetiría la marca.
 * Decisión de Martín: el H1 es «MG 3 (New MG 3)» y «MG ZS (New MG ZS)».
 */
const SEARCH_NAME: Record<string, string> = {
  'MG|New MG 3': 'MG 3 (New MG 3)',
  'MG|New MG ZS': 'MG ZS (New MG ZS)',
  'Changan|Deepal S05': 'Deepal S05',
};

/**
 * Nombre visible de una ficha. Si el modelo ya empieza con la marca, se deja así.
 * Si no, se devuelve «Marca Modelo» con un espacio.
 */
export function displayName(brand: string, model: string): string {
  const cleanBrand = clean(brand);
  const cleanModel = clean(model);
  if (!cleanBrand) return cleanModel;
  if (!cleanModel) return cleanBrand;
  const search = SEARCH_NAME[`${cleanBrand}|${cleanModel}`];
  if (search) return search;
  if (startsWithBrand(cleanBrand, cleanModel)) return cleanModel;
  return `${cleanBrand} ${cleanModel}`;
}

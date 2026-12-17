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
 * Nombre visible de una ficha. Si el modelo ya empieza con la marca, se deja así.
 * Si no, se devuelve «Marca Modelo» con un espacio.
 */
export function displayName(brand: string, model: string): string {
  const cleanBrand = clean(brand);
  const cleanModel = clean(model);
  if (!cleanBrand) return cleanModel;
  if (!cleanModel) return cleanBrand;
  if (startsWithBrand(cleanBrand, cleanModel)) return cleanModel;
  return `${cleanBrand} ${cleanModel}`;
}

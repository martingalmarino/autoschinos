import modelsData from '@/data/models.json';
import { presentCatalogModel } from '@/lib/technical/present';
import {
  brandSlug,
  modelSlug,
  type BrandInfo,
  type CarModel,
} from '@/lib/catalog';

export type { BrandInfo, CarModel, ModelFilters, SortOption } from '@/lib/catalog';
export {
  brandPath,
  brandSlug,
  CARS_PER_PAGE,
  catalogSort,
  filterModels,
  modelPath,
  modelSlug,
  slugify,
  sortModels,
} from '@/lib/catalog';

type RawModel = Omit<
  CarModel,
  | 'brand'
  | 'precioOrden'
  | 'anioNota'
  | 'avisoCorto'
  | 'identidadAviso'
  | 'fichaCobertura'
  | 'preciosPublicos'
>;

type RawModelsData = Record<
  string,
  {
    marca: string;
    modelos: RawModel[];
  }
>;

const data = modelsData as RawModelsData;

export function getAllModels(): CarModel[] {
  const models: CarModel[] = [];
  Object.entries(data).forEach(([brandName, brandData]) => {
    brandData.modelos.forEach((modelo) => {
      models.push(presentCatalogModel({ ...modelo, brand: brandName }));
    });
  });
  return models;
}

export function getBrandNames(): string[] {
  return Object.keys(data).sort((a, b) => a.localeCompare(b, 'es'));
}

export function brandNamesWithModels(
  brands: { name: string; modelCount: number }[]
): string[] {
  return brands.filter((brand) => brand.modelCount > 0).map((brand) => brand.name);
}

export function getPublishedBrandNames(): string[] {
  return brandNamesWithModels(
    getBrandNames().map((name) => ({
      name,
      modelCount: data[name].modelos.length,
    }))
  );
}

export function getBrands(): BrandInfo[] {
  return getPublishedBrandNames()
    .map((name) => ({
      name,
      slug: brandSlug(name),
      modelCount: data[name].modelos.filter((model) => model.noindex !== true).length,
    }))
    .filter((brand) => brand.modelCount > 0);
}

export function getBrandBySlug(slug: string): string | null {
  const found = getBrandNames().find((name) => brandSlug(name) === slug);
  return found ?? null;
}

export function getModelsByBrand(brandName: string): CarModel[] {
  return getAllModels().filter((model) => model.brand === brandName);
}

/** La ficha sigue online. Los bloques generados no la enlazan. */
export function isIndexableModel(model: Pick<CarModel, 'noindex'>): boolean {
  return model.noindex !== true;
}

export function indexableModels<T extends Pick<CarModel, 'noindex'>>(models: T[]): T[] {
  return models.filter(isIndexableModel);
}

/** Los modelos que muestra el catálogo: fichas publicadas, sin las que quedan en noindex. */
export function publishedModels(): CarModel[] {
  return indexableModels(getAllModels());
}

export function getModelBySlugs(
  brandSlugParam: string,
  modelSlugParam: string
): CarModel | null {
  const brandName = getBrandBySlug(brandSlugParam);
  if (!brandName) return null;
  return (
    getModelsByBrand(brandName).find(
      (model) => modelSlug(model.nombre) === modelSlugParam
    ) ?? null
  );
}

/** Marcas con al menos una ficha indexable. Una marca que solo tiene noindex no cuenta. */
export function getTotalBrandCount(): number {
  return getBrands().length;
}

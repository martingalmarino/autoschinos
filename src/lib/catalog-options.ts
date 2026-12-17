import type { CarModel } from '@/lib/catalog';
import { isPublicValue, publicCategory, publicFuel, publicTransmission } from '@/lib/technical/editorial';

export interface CatalogFilterOptions {
  marcas: string[];
  combustibles: string[];
  transmisiones: string[];
  segmentos: string[];
}

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, 'es'));
}

export function catalogFilterOptions(models: CarModel[]): CatalogFilterOptions {
  const transmisiones = models.flatMap((model) => {
    const transmission = publicTransmission(model);
    if (!transmission) return [];
    return transmission
      .split(' / ')
      .map((item) => item.trim())
      .filter(isPublicValue);
  });

  return {
    marcas: uniqueSorted(models.map((model) => model.brand)),
    combustibles: uniqueSorted(
      models.map(publicFuel).filter((value): value is string => Boolean(value))
    ),
    transmisiones: uniqueSorted(transmisiones),
    segmentos: uniqueSorted(
      models.map(publicCategory).filter((value): value is string => Boolean(value))
    ),
  };
}

import { getTotalBrandCount } from '@/lib/models';

export const HOME_TITLE = 'Autos chinos en Argentina 2026: marcas y precios';

export function homeDescription(brandCount = getTotalBrandCount()): string {
  return `Autos chinos en Argentina: ${brandCount} marcas con fichas técnicas de SUV, sedanes, pick-ups, eléctricos e híbridos que se venden en el país.`;
}

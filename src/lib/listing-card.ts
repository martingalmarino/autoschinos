import type { CarModel } from '@/lib/catalog';
import { modelPath } from '@/lib/catalog';
import { displayName } from '@/lib/display-name';
import { publicCategory, publicFuel } from '@/lib/technical/editorial';

/** Lo único que una tarjeta de listado necesita. Sin precios ni ficha técnica. */
export interface ListingCard {
  id: string;
  brand: string;
  nombre: string;
  /** Nombre para mostrar. No repite la marca si el modelo ya la trae. */
  label: string;
  imagen: string;
  href: string;
  categoria?: string;
  detalle?: string;
}

/** Marca, modelo y ficha. El buscador de la home no usa el resto del modelo. */
export interface SearchChoice {
  brand: string;
  nombre: string;
  /** Nombre para mostrar en el buscador. El filtro sigue usando `nombre`. */
  label: string;
  href: string;
}

export function toListingCard(model: CarModel): ListingCard {
  const categoria = publicCategory(model);
  const detalle = [publicFuel(model), model.transmision.trim()].filter(Boolean).join(' · ');
  return {
    id: model.id,
    brand: model.brand,
    nombre: model.nombre,
    label: displayName(model.brand, model.nombre),
    imagen: model.imagen,
    href: modelPath(model),
    ...(categoria ? { categoria } : {}),
    ...(detalle ? { detalle } : {}),
  };
}

export function toListingCards(models: CarModel[]): ListingCard[] {
  return models.filter((model) => model.noindex !== true).map(toListingCard);
}

export function toSearchChoice(model: CarModel): SearchChoice {
  return {
    brand: model.brand,
    nombre: model.nombre,
    label: displayName(model.brand, model.nombre),
    href: modelPath(model),
  };
}

export function toSearchChoices(models: CarModel[]): SearchChoice[] {
  return models.filter((model) => model.noindex !== true).map(toSearchChoice);
}

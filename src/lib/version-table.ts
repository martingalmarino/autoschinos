import type { CarModel } from '@/lib/catalog';
import { publicPrices } from '@/lib/technical/editorial';
import type { ModelSheet } from '@/lib/technical/types';

export interface VersionRow {
  version: string;
  motor?: string;
  precio: string;
  bonificado?: string;
  fecha: string;
}

function sharedMotor(motor: string, count: number): string | undefined {
  const text = motor.trim();
  if (!text) return undefined;
  if (count > 1 && /según| o | \/ /i.test(text)) return undefined;
  return text;
}

/** Filas de la tabla de versiones. Sin precio publicado, no hay tabla. */
export function versionRows(model: CarModel, sheet?: ModelSheet): VersionRow[] {
  const prices = publicPrices(sheet);
  if (!prices.length) return [];
  const motor = sharedMotor(model.especificaciones.motor, prices.length);
  return prices.map((price) => ({
    version: price.version,
    motor,
    precio: price.amount,
    bonificado: price.bonificado,
    fecha: price.note,
  }));
}

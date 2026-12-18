/**
 * Celdas cortas (precio, moneda, fecha, versión) quedan en una línea.
 * El texto largo se parte en los espacios, no en medio de una palabra.
 */
const COMPACT_HEADER = /precio|moneda|vigencia|consultado|fecha|plazas|ciclo|cambio/i;

export type TableCellTone = 'nowrap' | 'text';

export function tableCellTone(header: string, value?: string): TableCellTone {
  const label = header.trim();
  const cell = (value ?? label).replace(/\s+/g, ' ').trim();
  if (/^(?:US\$|\$)\s*\d/.test(cell)) return 'nowrap';
  if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(cell)) return 'nowrap';
  if (value == null) {
    if (cell.length <= 24) return 'nowrap';
    if (COMPACT_HEADER.test(label) && cell.length <= 32) return 'nowrap';
    return 'text';
  }
  if (cell.length > 22) return 'text';
  return 'nowrap';
}

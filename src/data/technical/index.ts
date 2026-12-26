import { baicSheets } from './baic';
import { bydSheets } from './byd';
import { changanSheets } from './changan';
import { cherySheets } from './chery';
import { diciembreSheets } from './diciembre';
import { dfskSheets } from './dfsk';
import { dongfengSheets } from './dongfeng';
import { fawSheets } from './faw';
import { fotonSheets } from './foton';
import { geelySheets } from './geely';
import { gwmSheets } from './gwm';
import { jacSheets } from './jac';
import { jetourSheets } from './jetour';
import { gama2026Sheets } from './gama-2026';
import { altaDiciembreSheets } from './alta-diciembre';
import { alta2612Sheets } from './alta-2612';
import { forthingSheets } from './forthing';
import { gacSheets } from './gac';
import { arcfoxSheets } from './arcfox';
import { maxusSheets } from './maxus';
import { jmcSheets } from './jmc';
import { shineraySheets } from './shineray';
import { mediaBajaDiciembreSheets } from './media-baja-diciembre';
import { kaiyiSheets } from './kaiyi';
import { lifanSheets } from './lifan';
import { mgSheets } from './mg';
import { omodaSheets } from './omoda';
import { soueastSheets } from './soueast';
import type { ModelSheet } from '@/lib/technical/types';

export const technicalSheets: ModelSheet[] = [
  ...cherySheets,
  ...geelySheets,
  ...dfskSheets,
  ...jacSheets,
  ...gwmSheets,
  ...baicSheets,
  ...fotonSheets,
  ...changanSheets,
  ...mgSheets,
  ...fawSheets,
  ...dongfengSheets,
  ...bydSheets,
  ...lifanSheets,
  ...soueastSheets,
  ...omodaSheets,
  ...jetourSheets,
  ...kaiyiSheets,
  ...gama2026Sheets,
  ...diciembreSheets,
  ...altaDiciembreSheets,
  ...alta2612Sheets,
  ...forthingSheets,
  ...gacSheets,
  ...arcfoxSheets,
  ...maxusSheets,
  ...jmcSheets,
  ...shineraySheets,
  ...mediaBajaDiciembreSheets,
];

const byId = new Map(technicalSheets.map((sheet) => [sheet.id, sheet]));

export function getSheet(id: string): ModelSheet | undefined {
  return byId.get(id);
}

export function getAllSheets(): ModelSheet[] {
  return technicalSheets;
}

/**
 * Fecha del último commit que cambia el contenido de los archivos propios
 * de una ruta. No usa el reloj, la fecha de modificación ni un merge.
 */
import { execSync } from 'node:child_process';
import { dataContent, isPageSource, pageContent } from '../src/lib/page-sources';

const ISO = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(Z|[+-]\d{2}:?\d{2})$/;

/** Córdoba no tiene horario de verano: el offset es siempre -03:00. */
const CORDOBA_OFFSET_MINUTES = -3 * 60;

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function offsetMinutes(zone: string): number {
  if (zone === 'Z') return 0;
  const sign = zone.startsWith('-') ? -1 : 1;
  const digits = zone.slice(1).replace(':', '');
  return sign * (Number(digits.slice(0, 2)) * 60 + Number(digits.slice(2)));
}

function civilFromUtc(utcMs: number): { year: number; month: number; day: number; hour: number; minute: number; second: number } {
  const dayMs = 86_400_000;
  let days = Math.floor(utcMs / dayMs);
  let rest = utcMs - days * dayMs;
  if (rest < 0) {
    days -= 1;
    rest += dayMs;
  }
  const second = Math.floor(rest / 1000) % 60;
  const minute = Math.floor(rest / 60_000) % 60;
  const hour = Math.floor(rest / 3_600_000);
  // Algoritmo civil de Howard Hinnant, con día 0 en 1970-01-01.
  const z = days + 719_468;
  const era = Math.floor(z / 146_097);
  const doe = z - era * 146_097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const year = yoe + era * 400;
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp < 10 ? mp + 3 : mp - 9;
  return { year: month <= 2 ? year + 1 : year, month, day, hour, minute, second };
}

/** Acepta Z, +00:00 o ±hh:mm y deja la misma hora en Córdoba. */
export function cordobaCommitIso(raw: string): string {
  const match = ISO.exec(raw);
  if (!match) {
    throw new Error(`content-lastmod: fecha de commit inválida (${raw}).`);
  }
  const [, year, month, day, hour, minute, second, zone] = match;
  const localAsUtc = Date.UTC(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second)
  );
  const utcMs = localAsUtc - offsetMinutes(zone) * 60_000;
  const cordoba = civilFromUtc(utcMs + CORDOBA_OFFSET_MINUTES * 60_000);
  return `${cordoba.year}-${pad(cordoba.month)}-${pad(cordoba.day)}T${pad(cordoba.hour)}:${pad(cordoba.minute)}:${pad(cordoba.second)}-03:00`;
}

function show(spec: string): string {
  try {
    return execSync(`git show ${spec}`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return '';
  }
}

function changed(hash: string, file: string): boolean {
  const next = show(`${hash}:${file}`);
  const previous = show(`${hash}^:${file}`);
  if (isPageSource(file)) return pageContent(next) !== pageContent(previous);
  return dataContent(next) !== dataContent(previous);
}

export function contentCommitIso(files: readonly string[]): string {
  const args = files.map((file) => JSON.stringify(file)).join(' ');
  const log = execSync(`git log --no-merges --format=%H%x09%cI -- ${args}`, {
    encoding: 'utf8',
  }).trim();
  if (!log) {
    throw new Error(`content-lastmod: ${files.join(', ')} no tiene un commit de contenido.`);
  }
  for (const line of log.split('\n')) {
    const [hash, iso] = line.split('\t');
    if (!hash || !iso || !ISO.test(iso)) {
      throw new Error(`content-lastmod: fecha de commit inválida (${line}).`);
    }
    if (files.some((file) => changed(hash, file))) return cordobaCommitIso(iso);
  }
  throw new Error(`content-lastmod: ${files.join(', ')} no tiene un cambio de contenido.`);
}

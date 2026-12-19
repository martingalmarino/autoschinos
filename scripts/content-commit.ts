/**
 * Fecha del último commit que cambia el contenido de los archivos propios
 * de una ruta. No usa el reloj, la fecha de modificación ni un merge.
 */
import { execSync } from 'node:child_process';
import { dataContent, isPageSource, pageContent } from '../src/lib/page-sources';

const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;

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
    if (files.some((file) => changed(hash, file))) return iso;
  }
  throw new Error(`content-lastmod: ${files.join(', ')} no tiene un cambio de contenido.`);
}

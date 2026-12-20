import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT = process.cwd();
const PUBLIC_ROOTS = ['src/data', 'src/app', 'src/components', 'src/lib'];
const AUTOCOSMOS_HOST = /autocosmos\.com\.ar/i;

function walk(entry: string, files: string[]) {
  const full = path.join(ROOT, entry);
  if (!fs.existsSync(full)) return;
  const stat = fs.statSync(full);
  if (stat.isFile()) {
    files.push(entry);
    return;
  }
  for (const name of fs.readdirSync(full)) {
    walk(path.join(entry, name), files);
  }
}

describe('Autocosmos sin enlace', () => {
  it('no deja URL ni href a autocosmos.com.ar en el contenido público', () => {
    const files: string[] = [];
    for (const root of PUBLIC_ROOTS) walk(root, files);
    assert.ok(files.length > 0, 'no hubo archivos públicos para revisar');
    assert.equal(
      files.some((file) => file.startsWith('src/data/')),
      true,
      'el recorrido tiene que incluir src/data'
    );
    const landingsDir = path.join(ROOT, 'src/data/editorial/landings');
    if (fs.existsSync(landingsDir)) {
      assert.equal(
        files.some((file) => file.startsWith('src/data/editorial/landings/')),
        true,
        'el recorrido tiene que incluir src/data/editorial/landings'
      );
    }

    const hits: string[] = [];
    for (const file of files) {
      const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
      if (AUTOCOSMOS_HOST.test(text)) hits.push(file);
    }
    assert.deepEqual(hits, []);
  });
});

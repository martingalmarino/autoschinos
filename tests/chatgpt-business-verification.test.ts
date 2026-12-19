import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const TOKEN = 'jEV-3JV2NT0dzah5_cHz2Vx3i8BGSt8yPdHbTdvsO8M';

describe('verificación de ChatGPT Business', () => {
  it('el layout raíz declara la meta y conserva theme-color y google', () => {
    const layout = fs.readFileSync(path.join(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    assert.match(layout, /verification:\s*\{\s*google:\s*'lbDenuhkDKb6-ShFhLocZ1qHqo-gP94tEZuM5Clgh-4'/);
    assert.match(layout, /'theme-color':\s*'#DC2626'/);
    assert.match(layout, /verificación de ChatGPT Business/);
    assert.match(
      layout,
      new RegExp(`'business-profile-verification':\\s*'${TOKEN}'`)
    );
    assert.match(
      layout,
      /<meta\s+name="business-profile-verification"\s+content="jEV-3JV2NT0dzah5_cHz2Vx3i8BGSt8yPdHbTdvsO8M"\s*\/>/
    );
  });

  it('ninguna página ni layout hijo pisa other', () => {
    const appDir = path.join(process.cwd(), 'src/app');
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(tsx|ts)$/.test(entry.name)) files.push(full);
      }
    };
    walk(appDir);

    for (const file of files) {
      if (file.endsWith(`${path.sep}layout.tsx`) && file === path.join(appDir, 'layout.tsx')) {
        continue;
      }
      const source = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(
        source,
        /\bother\s*:/,
        `${path.relative(process.cwd(), file)} define other y pisaría la meta del layout raíz`
      );
    }
  });
});

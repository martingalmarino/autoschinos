/**
 * Archivos propios de cada ruta estática. El lastmod sale del último commit
 * que cambia el contenido de esta lista.
 *
 * No cuentan los archivos compartidos: `src/app/layout.tsx`, `src/components`,
 * CSS, `src/lib`, configuración ni commits de merge.
 * Dentro del `page.tsx` tampoco cuentan los imports, el bloque de metadata
 * (title, description, Open Graph), las clases de estilo, los comentarios, la
 * config de ruta (`revalidate`, `dynamic`, `dynamicParams`) ni el reloj técnico
 * (`syncPublishClock`, `connection` y `async` en la firma de la página).
 *
 * Home: `src/app/page.tsx` y `src/data/editorial/home-destacados.json`.
 * El resto de `src/data/editorial` y los recortes de `public/home/slider` no entran.
 * /catalogo: su page. /marcas: su page y `src/data/editorial/marcas.ts`.
 * /calculadora-ahorro, /calculadora-tiempo-carga-auto-electrico, /acerca-de,
 * /contacto y las cuatro páginas legales: solo su page.
 * /patentamientos-autos-chinos: su page y `src/data/patentamientos-chinos.json`.
 * Las landings: su page y el JSON editorial de esa landing.
 * El lastmod de cada landing es el último commit de contenido de esos archivos.
 * La fecha `actualizado` del JSON no adelanta el lastmod.
 * /blog no está: el sitemap usa la nota publicada más reciente.
 */
export const STATIC_PAGE_SOURCES: Record<string, readonly string[]> = {
  '/': ['src/app/page.tsx', 'src/data/editorial/home-destacados.json'],
  '/catalogo': ['src/app/catalogo/page.tsx'],
  '/marcas': ['src/app/marcas/page.tsx', 'src/data/editorial/marcas.ts'],
  '/calculadora-ahorro': ['src/app/calculadora-ahorro/page.tsx'],
  '/calculadora-tiempo-carga-auto-electrico': ['src/app/calculadora-tiempo-carga-auto-electrico/page.tsx'],
  '/patentamientos-autos-chinos': [
    'src/app/patentamientos-autos-chinos/page.tsx',
    'src/data/patentamientos-chinos.json',
  ],
  '/autos-chinos-mas-baratos-argentina': [
    'src/app/autos-chinos-mas-baratos-argentina/page.tsx',
    'src/data/editorial/landings/autos-chinos-mas-baratos-argentina.json',
  ],
  '/autos-chinos-electricos-argentina': [
    'src/app/autos-chinos-electricos-argentina/page.tsx',
    'src/data/editorial/landings/autos-chinos-electricos-argentina.json',
  ],
  '/autos-chinos-hibridos-argentina': [
    'src/app/autos-chinos-hibridos-argentina/page.tsx',
    'src/data/editorial/landings/autos-chinos-hibridos-argentina.json',
  ],
  '/autos-chinos-chicos-argentina': [
    'src/app/autos-chinos-chicos-argentina/page.tsx',
    'src/data/editorial/landings/autos-chinos-chicos-argentina.json',
  ],
  '/suv-chinos-argentina': [
    'src/app/suv-chinos-argentina/page.tsx',
    'src/data/editorial/landings/suv-chinos-argentina.json',
  ],
  '/pick-ups-chinas-argentina': [
    'src/app/pick-ups-chinas-argentina/page.tsx',
    'src/data/editorial/landings/pick-ups-chinas-argentina.json',
  ],
  '/acerca-de': ['src/app/acerca-de/page.tsx'],
  '/contacto': ['src/app/contacto/page.tsx'],
  '/terminos-condiciones': ['src/app/terminos-condiciones/page.tsx'],
  '/politica-privacidad': ['src/app/politica-privacidad/page.tsx'],
  '/politica-cookies': ['src/app/politica-cookies/page.tsx'],
  '/aviso-legal': ['src/app/aviso-legal/page.tsx'],
};

/** El listado del blog, su paginación y cada categoría. */
export const BLOG_LASTMOD = 'nota publicada más reciente';

export function isSharedPath(file: string): boolean {
  if (file === 'src/app/layout.tsx') return true;
  if (file.startsWith('src/components/')) return true;
  if (file.startsWith('src/lib/')) return true;
  if (file.endsWith('.css')) return true;
  return /^(?:package(?:-lock)?\.json|next\.config\.[cm]?[jt]s|tsconfig(?:\.[a-z0-9-]+)?\.json|postcss\.config\.[cm]?[jt]s|tailwind\.config\.[cm]?[jt]s|eslint\.config\.[cm]?[jt]s)$/.test(
    file
  );
}

export function commitTouchesRoute(changedFiles: readonly string[], route: string): boolean {
  const own = new Set(STATIC_PAGE_SOURCES[route] ?? []);
  return changedFiles.some((file) => own.has(file));
}

export function isPageSource(file: string): boolean {
  return file.endsWith('/page.tsx') || file === 'src/app/page.tsx';
}

/** Texto de la página, sin imports, metadata, clases ni el nombre del componente. */
export function pageContent(source: string): string {
  const withoutImports = source
    .split('\n')
    .filter((line) => !/^\s*import\s/.test(line))
    .join('\n');
  return normalize(
    stripClassNames(
      stripTags(stripPublishClock(stripRouteConfig(stripComments(stripMetadata(withoutImports)))))
    )
  );
}

export function dataContent(source: string): string {
  return normalize(source);
}

function normalize(source: string): string {
  return source.replace(/\s+/g, ' ').trim();
}

function stripClassNames(source: string): string {
  return source
    .replace(/\sclassName\s*=\s*"[^"]*"/g, '')
    .replace(/\sclassName\s*=\s*\{[^}]*\}/g, '');
}

function stripTags(source: string): string {
  return source.replace(/<\/?[A-Za-z][\w.]*/g, '<');
}

function stripComments(source: string): string {
  return source
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}

function stripRouteConfig(source: string): string {
  return source.replace(
    /^\s*export const (?:revalidate|dynamic|dynamicParams)\s*=\s*[^;]+;\s*$/gm,
    ''
  );
}

/** Sacar el reloj de publicación o pasar la página de async a sync no es contenido. */
function stripPublishClock(source: string): string {
  return source
    .replace(/\bawait\s+syncPublishClock\s*\(\s*\)\s*;?/g, '')
    .replace(/\bsyncPublishClock\s*\(\s*\)\s*;?/g, '')
    .replace(/\bawait\s+connection\s*\(\s*\)\s*;?/g, '')
    .replace(/\bconnection\s*\(\s*\)\s*;?/g, '')
    .replace(/\basync\s+(?=function\b)/g, '');
}

function stripMetadata(source: string): string {
  const markers = [
    'export const metadata',
    'export async function generateMetadata',
    'export function generateMetadata',
  ];
  let result = '';
  let index = 0;
  while (index < source.length) {
    const marker = markers.find((item) => source.startsWith(item, index));
    if (!marker) {
      result += source[index];
      index += 1;
      continue;
    }
    let cursor = index + marker.length;
    while (cursor < source.length && source[cursor] !== '{' && source[cursor] !== '(') cursor += 1;
    if (cursor >= source.length) break;
    index = endOfBalanced(source, cursor);
    if (source[index] === ';') index += 1;
  }
  return result;
}

function endOfBalanced(source: string, start: number): number {
  const open = source[start];
  const close = open === '{' ? '}' : ')';
  let depth = 0;
  let index = start;
  let quote: string | null = null;
  while (index < source.length) {
    const char = source[index];
    if (quote) {
      if (char === '\\') {
        index += 2;
        continue;
      }
      if (char === quote) quote = null;
      index += 1;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      quote = char;
      index += 1;
      continue;
    }
    if (char === '/' && source[index + 1] === '/') {
      const newline = source.indexOf('\n', index);
      index = newline === -1 ? source.length : newline + 1;
      continue;
    }
    if (char === '/' && source[index + 1] === '*') {
      const end = source.indexOf('*/', index + 2);
      index = end === -1 ? source.length : end + 2;
      continue;
    }
    if (char === open) depth += 1;
    else if (char === close) {
      depth -= 1;
      if (depth === 0) return index + 1;
    }
    index += 1;
  }
  return source.length;
}

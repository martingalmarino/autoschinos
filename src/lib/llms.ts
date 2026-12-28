import { getPosts } from '@/lib/blog';
import { displayName } from '@/lib/display-name';
import { brandPath, getBrands, getModelsByBrand, modelPath } from '@/lib/models';
import { absoluteUrl, CONTACT_EMAIL, EDITOR_NAME, SITE_NAME, SITE_URL } from '@/lib/site';

function link(path: string, label: string, note?: string): string {
  const suffix = note ? `: ${note}` : '';
  return `- [${label}](${absoluteUrl(path)})${suffix}`;
}

/** Texto plano para asistentes. Se sirve en /llms.txt. */
export function llmsTxt(): string {
  const brands = getBrands();
  const posts = getPosts();
  const prices = posts.find((post) => post.slug.includes('precios-autos-chinos'));
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> Portal informativo sobre autos chinos en Argentina: ${brands.length} marcas y fichas técnicas de los modelos publicados. No vende autos ni representa a ninguna marca. Lo opera ${EDITOR_NAME}.`,
    '',
    '## Páginas principales',
    link('/', 'Inicio', 'marcas, modelos destacados y preguntas frecuentes'),
    link('/catalogo', 'Catálogo', 'listado de todas las fichas, con filtros'),
    link('/marcas', 'Marcas', 'las marcas chinas publicadas en el sitio'),
    link('/blog', 'Blog', 'lanzamientos, precios y novedades'),
    link('/calculadora-ahorro', 'Calculadora de ahorro', 'costo de uso de un eléctrico o híbrido frente a un naftero o diésel del catálogo'),
    link('/calculadora-tiempo-carga-auto-electrico', 'Tiempo de carga', 'estimación de carga por modelo, cargador y porcentaje de batería'),
    link('/acerca-de', 'Acerca de', 'quién publica el sitio y qué no hace'),
    link('/contacto', 'Contacto'),
    '',
    '## Marcas',
  ];

  for (const brand of brands) {
    lines.push(link(brandPath(brand.name), brand.name, `${brand.modelCount} modelos`));
    for (const model of getModelsByBrand(brand.name)) {
      if (model.noindex === true) continue;
      lines.push(`  - [${displayName(brand.name, model.nombre)}](${absoluteUrl(modelPath(model))})`);
    }
  }

  lines.push('', '## Precios');
  if (prices) {
    lines.push(
      link(
        `/blog/${prices.slug}`,
        prices.title,
        `publicado el ${prices.date}. Es la nota de precios vigente en el sitio`
      )
    );
  } else {
    lines.push('- No hay una nota de precios publicada.');
  }
  lines.push(
    '- Las fichas muestran un precio solo cuando hay un dato publicado en la propia ficha. Si no aparece, el sitio no lo está informando.'
  );

  lines.push(
    '',
    '## Opcional',
    link('/llms-full.txt', 'Versión completa', 'marcas, fichas, landings y notas publicadas, con los datos que muestra cada página'),
    '',
    '## Cómo citar y qué fuentes usa',
    `- Cada nota del blog lista sus fuentes al final. Las fichas técnicas resumen datos publicados por la marca, el importador o la cobertura del sitio.`,
    '- Los precios y las especificaciones cambian. Antes de una compra hay que confirmarlos con el fabricante o el importador oficial.',
    `- ${SITE_NAME} no es concesionario, no toma reservas y no intermedia ventas.`,
    `- Contacto editorial: ${CONTACT_EMAIL}`,
    `- Sitio: ${SITE_URL}`,
    ''
  );

  return lines.join('\n');
}

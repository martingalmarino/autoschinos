import { linkifyParagraph } from '@/lib/blog-links';
import { getPosts, latestMonthlyPricesPost, type BlogBlock, type BlogPost } from '@/lib/blog';
import { getAllModels, modelPath, type CarModel } from '@/lib/models';

const MODEL_PATH = /^\/marcas\/[^/]+\/[^/]+$/;

function blockTexts(block: BlogBlock): string[] {
  if (block.type === 'paragraph' || block.type === 'subheading') return [block.text];
  if (block.type === 'list') return block.items;
  if (block.type === 'callout') return block.title ? [block.title, block.text] : [block.text];
  if (block.type === 'keyfacts') {
    return [block.title ?? '', ...block.items.flatMap((item) => [item.label, item.value])];
  }
  if (block.type === 'models') return block.title ? [block.title] : [];
  if (block.type === 'image') return [block.alt, block.credit];
  return [block.caption ?? '', ...block.headers, ...block.rows.flat(), block.note ?? ''];
}

export function postTexts(post: BlogPost): string[] {
  return [
    post.title,
    post.description,
    ...post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...section.blocks.flatMap(blockTexts),
    ]),
  ].filter((text) => text.trim());
}

/** Rutas de ficha citadas en la nota. Una marca sola no entra. */
export function modelPathsInPost(post: BlogPost): string[] {
  const paths = new Set<string>();
  for (const text of postTexts(post)) {
    for (const part of linkifyParagraph(text)) {
      if (part.kind !== 'internal') continue;
      const path = part.href.split('?')[0].replace(/\/$/, '') || '/';
      if (MODEL_PATH.test(path)) paths.add(path);
    }
  }
  return [...paths];
}

export function modelsInPost(post: BlogPost, catalog: CarModel[] = getAllModels()): CarModel[] {
  const byPath = new Map(catalog.map((model) => [modelPath(model), model]));
  return modelPathsInPost(post).flatMap((path) => {
    const model = byPath.get(path);
    return model ? [model] : [];
  });
}

/**
 * Notas que enlazan la ficha, más el relevamiento mensual vigente.
 * El mensual va primero aunque la nota no nombre el modelo.
 */
export function notesForModel(model: CarModel, posts: BlogPost[] = getPosts()): BlogPost[] {
  const path = modelPath(model);
  const monthly = latestMonthlyPricesPost(posts);
  const linked = posts
    .filter((post) => post.slug !== monthly?.slug && modelPathsInPost(post).includes(path))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, 'es'));
  return monthly ? [monthly, ...linked] : linked;
}

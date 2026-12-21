import { getPosts, latestMonthlyPricesPost, MONTHLY_PRICES_SERIES, monthlyPricesLinkText, type BlogPost } from '@/lib/blog';
import { slugify } from '@/lib/catalog';

export const CATEGORY_INDEX_MIN = 3;

export const BLOG_INDEX_TITLE =
  'Blog de Autos Chinos en Argentina: Lanzamientos, Precios y Novedades';

export const BLOG_INDEX_H1 = 'Blog de autos chinos en Argentina';

export const BLOG_INDEX_INTRO =
  'Lanzamientos, precios por marca y versión y novedades de los autos chinos que se venden en Argentina.';

/** Meta description del índice. El párrafo visible sigue siendo `BLOG_INDEX_INTRO`. */
export const BLOG_INDEX_DESCRIPTION =
  'Lanzamientos, precios por versión, comparativas y novedades de los autos chinos que se venden en Argentina, con datos oficiales y fuentes citadas.';

const CATEGORY_INTROS: Record<string, string> = {
  lanzamientos:
    'Lanzamientos de autos chinos en Argentina: versiones, equipamiento y precios.',
  novedades:
    'Acuerdos, llegadas de marcas y cambios en la oferta de autos chinos en Argentina.',
};

export function categoryIntro(slug: string, name: string): string {
  return CATEGORY_INTROS[slug] ?? `Notas de ${name.toLowerCase()} sobre autos chinos en Argentina.`;
}

export interface BlogCategory {
  slug: string;
  name: string;
  count: number;
  posts: BlogPost[];
}

export function categoryPath(slug: string): string {
  return `/blog/categoria/${slug}`;
}

export function categoryGroups(posts: BlogPost[] = getPosts()): BlogCategory[] {
  const map = new Map<string, BlogCategory>();
  for (const post of posts) {
    const slug = slugify(post.category);
    const current = map.get(slug);
    if (current) {
      current.count += 1;
      current.posts.push(post);
    } else {
      map.set(slug, { slug, name: post.category, count: 1, posts: [post] });
    }
  }
  return [...map.values()];
}

export function categoryIsIndexable(count: number): boolean {
  return count >= CATEGORY_INDEX_MIN;
}

export const TAG_INDEX_MIN = CATEGORY_INDEX_MIN;

export interface BlogTag {
  slug: string;
  name: string;
  count: number;
  posts: BlogPost[];
}

export function tagPath(slug: string): string {
  return `/blog/tag/${slug}`;
}

export function tagIntro(name: string): string {
  return `Notas sobre ${name} de autos chinos en Argentina.`;
}

export function tagIsIndexable(count: number): boolean {
  return count >= TAG_INDEX_MIN;
}

export function tagGroups(posts: BlogPost[] = getPosts()): BlogTag[] {
  const map = new Map<string, BlogTag>();
  for (const post of posts) {
    for (const name of post.tags ?? []) {
      const slug = slugify(name);
      if (!slug) continue;
      const current = map.get(slug);
      if (current) {
        current.count += 1;
        current.posts.push(post);
      } else {
        map.set(slug, { slug, name, count: 1, posts: [post] });
      }
    }
  }
  return [...map.values()];
}

export function priceAnchor(post: BlogPost): string {
  return monthlyPricesLinkText(post);
}

/** Enlace visible al relevamiento anterior. Sin título ni explicación de frecuencia. */
export function previousPricesLinkText(post: BlogPost): string {
  const [year, month] = post.date.split('-').map(Number);
  const monthName = new Intl.DateTimeFormat('es-AR', {
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
  return `Ver los precios de ${monthName} de ${year}`;
}

export function currentPricePost(posts: BlogPost[] = getPosts()): BlogPost | undefined {
  return latestMonthlyPricesPost(posts);
}

export function priceMonthLinks(
  post: BlogPost,
  posts: BlogPost[]
): { previous?: BlogPost; next?: BlogPost } | null {
  if (post.series !== MONTHLY_PRICES_SERIES) return null;
  const ordered = posts
    .filter((item) => item.series === MONTHLY_PRICES_SERIES)
    .sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
  const index = ordered.findIndex((item) => item.slug === post.slug);
  if (index < 0) return null;
  return { previous: ordered[index - 1], next: ordered[index + 1] };
}

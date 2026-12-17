import { getPosts, type BlogPost } from '@/lib/blog';
import { slugify } from '@/lib/catalog';

export const CATEGORY_INDEX_MIN = 3;

export const BLOG_INDEX_TITLE =
  'Blog de Autos Chinos en Argentina: Lanzamientos, Precios y Novedades';

export const BLOG_INDEX_H1 = 'Blog de autos chinos en Argentina';

export const BLOG_INDEX_INTRO =
  'Lanzamientos, precios y novedades de las marcas que se venden en el país. Tres notas por semana: lunes, miércoles y viernes.';

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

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

export function priceAnchor(post: BlogPost): string {
  const month = MONTHS[Number(post.date.slice(5, 7)) - 1] ?? '';
  return `precios de autos chinos en Argentina ${month} ${post.date.slice(0, 4)}`;
}

export function currentPricePost(posts: BlogPost[] = getPosts()): BlogPost | undefined {
  return posts
    .filter((post) => post.series === 'precios-mensual')
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug))[0];
}

export function priceMonthLinks(
  post: BlogPost,
  posts: BlogPost[]
): { previous?: BlogPost; next?: BlogPost } | null {
  if (post.series !== 'precios-mensual') return null;
  const ordered = posts
    .filter((item) => item.series === 'precios-mensual')
    .sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
  const index = ordered.findIndex((item) => item.slug === post.slug);
  if (index < 0) return null;
  return { previous: ordered[index - 1], next: ordered[index + 1] };
}

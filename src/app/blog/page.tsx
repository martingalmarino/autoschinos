import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import BlogIndexIntro from '@/components/BlogIndexIntro';
import BlogList from '@/components/BlogList';
import { getPosts } from '@/lib/blog';
import { breadcrumbJsonLd } from '@/lib/json-ld';
import { absoluteUrl } from '@/lib/site';

const title = 'Blog de Autos Chinos en Argentina: Lanzamientos, Precios y Novedades';
const description =
  'Lanzamientos, precios y novedades de los autos chinos que se venden en Argentina.';
const emptyDescription = 'Blog de autoschinos.ar. Todavía no hay artículos publicados.';

export function generateMetadata(): Metadata {
  const posts = getPosts();
  return {
    title,
    description: posts.length ? description : emptyDescription,
    alternates: { canonical: absoluteUrl('/blog') },
    openGraph: {
      title: `${title} | autoschinos.ar`,
      description: posts.length ? description : emptyDescription,
      url: absoluteUrl('/blog'),
    },
  };
}

export default function BlogIndexPage() {
  const posts = getPosts();

  return (
    <SiteShell
      className="min-h-screen bg-gray-50"
      breadcrumbs={[
        { name: 'Inicio', href: '/' },
        { name: 'Blog', href: '/blog' },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Inicio', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />
      <section className="pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`mb-12 max-w-3xl ${posts.length ? '' : 'mx-auto text-center'}`}>
            <BlogIndexIntro />
            {posts.length === 0 ? <BlogList posts={posts} /> : null}
          </div>
          {posts.length > 0 ? <BlogList posts={posts} /> : null}
        </div>
      </section>
    </SiteShell>
  );
}

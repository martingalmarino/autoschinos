import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import BlogList from '@/components/BlogList';
import {
  categoryGroups,
  categoryIsIndexable,
  categoryPath,
} from '@/lib/blog-seo';
import { breadcrumbJsonLd } from '@/lib/json-ld';
import { absoluteUrl } from '@/lib/site';

interface PageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryGroups().map((group) => ({ category: group.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const group = categoryGroups().find((item) => item.slug === category);
  if (!group) return { title: 'Categoría' };
  const path = categoryPath(group.slug);
  const indexable = categoryIsIndexable(group.count);
  return {
    title: `${group.name}: notas de autos chinos en Argentina`,
    description: `Notas de ${group.name.toLowerCase()} sobre autos chinos en Argentina.`,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: absoluteUrl(path) },
  };
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const group = categoryGroups().find((item) => item.slug === category);
  if (!group) notFound();
  const path = categoryPath(group.slug);
  const crumbs = [
    { name: 'Inicio', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: group.name, href: path },
  ];

  return (
    <SiteShell className="min-h-screen bg-gray-50" breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbJsonLd(crumbs.map((item) => ({ name: item.name, path: item.href })))} />
      <section className="pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{group.name}</h1>
            <p className="text-lg text-gray-600">
              Notas de {group.name.toLowerCase()} sobre autos chinos en Argentina.
            </p>
          </div>
          <BlogList posts={group.posts} />
        </div>
      </section>
    </SiteShell>
  );
}

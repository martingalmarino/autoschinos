'use client';

import { useRouter } from 'next/navigation';
import { catalogHref, type CatalogQuery } from '@/lib/catalog';

export default function CatalogSort({ query }: { query: CatalogQuery }) {
  const router = useRouter();

  return (
    <select
      className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white"
      aria-label="Ordenar resultados"
      value={query.sort}
      onChange={(event) => {
        const sort = event.target.value;
        if (sort !== 'recientes' && sort !== 'marca-asc' && sort !== 'marca-desc') return;
        router.push(catalogHref({ ...query, sort, page: 1 }));
      }}
    >
      <option value="recientes">Más recientes</option>
      <option value="marca-asc">Marca A-Z</option>
      <option value="marca-desc">Marca Z-A</option>
    </select>
  );
}

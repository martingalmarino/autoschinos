'use client';

import { usePathname, useRouter } from 'next/navigation';
import { catalogHref, type CatalogQuery } from '@/lib/catalog';
import type { CatalogFilterOptions } from '@/lib/catalog-options';

interface CatalogFiltersProps {
  query: CatalogQuery;
  options: CatalogFilterOptions;
}

export default function CatalogFilters({ query, options }: CatalogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();

  const update = (updates: Partial<Pick<CatalogQuery, 'marca' | 'combustible' | 'transmision' | 'segmento'>>) => {
    const href = catalogHref({ ...query, ...updates, page: 1 });
    router.push(href || pathname);
  };

  return (
    <aside className="lg:w-1/4 min-w-0">
      <div className="bg-gray-50 rounded-xl p-4 md:p-6 h-fit grid grid-cols-2 lg:block gap-x-3">
        <div className="col-span-2 flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">Filtros</h2>
          <a href="/catalogo" className="text-sm text-primary-500 hover:text-primary-600 font-medium">
            Limpiar todo
          </a>
        </div>

        {(query.search || query.modelo) && (
          <div className="col-span-2 mb-4 flex flex-wrap gap-2">
            {query.search && (
              <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full">
                Búsqueda: {query.search}
              </span>
            )}
            {query.modelo && (
              <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full">
                Modelo: {query.modelo}
              </span>
            )}
          </div>
        )}

        <FilterSelect
          label="Marca"
          value={query.marca}
          emptyLabel="Todas las marcas"
          options={options.marcas}
          onChange={(value) => update({ marca: value })}
        />
        <FilterSelect
          label="Combustible"
          value={query.combustible}
          emptyLabel="Todos"
          options={options.combustibles}
          onChange={(value) => update({ combustible: value })}
        />
        <FilterSelect
          label="Transmisión"
          value={query.transmision}
          emptyLabel="Todas"
          options={options.transmisiones}
          onChange={(value) => update({ transmision: value })}
        />
        <FilterSelect
          label="Segmentos"
          value={query.segmento}
          emptyLabel="Todos"
          options={options.segmentos}
          onChange={(value) => update({ segmento: value })}
        />
      </div>
    </aside>
  );
}

function FilterSelect({
  label,
  value,
  emptyLabel,
  options,
  onChange,
}: {
  label: string;
  value: string;
  emptyLabel: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="mb-3 min-w-0">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full px-3 min-h-11 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        aria-label={`Seleccionar ${label.toLowerCase()}`}
      >
        <option value="">{emptyLabel}</option>
        {value && !options.includes(value) ? <option value={value}>{value}</option> : null}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

import Link from 'next/link';
import { getBrands } from '@/lib/models';
import { getBrandLogo } from '@/lib/logo-utils';

export default function BrandGrid() {
  const brands = getBrands();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {brands.map((brand) => (
        <Link
          key={brand.slug}
          href={`/marcas/${brand.slug}`}
          className="group rounded-lg border border-gray-200 p-4 md:p-6 hover:border-primary-600 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getBrandLogo(brand.name)}
              alt={`Logo ${brand.name}`}
              className="w-16 h-16 object-contain"
            />
            <div>
              <h3 className="text-lg font-bold group-hover:text-primary-700 text-gray-900">{brand.name}</h3>
              <p className="text-sm text-gray-500">
                {brand.modelCount}{' '}
                {brand.modelCount === 1 ? 'modelo' : 'modelos'}
              </p>
            </div>
          </div>
          <span className="text-primary-600 font-medium text-sm">
            Ver modelos →
          </span>
        </Link>
      ))}
    </div>
  );
}

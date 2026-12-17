import React from 'react';
import Link from 'next/link';
import { VARIANTS, type ProposalVariant } from '@/lib/blog-proposal';

const LABEL: Record<ProposalVariant, string> = {
  revista: 'Revista',
  redaccion: 'Redacción',
};

export default function VariantSwitch({
  variant,
  hrefFor,
}: {
  variant: ProposalVariant;
  hrefFor: (variant: ProposalVariant) => string;
}) {
  return (
    <nav aria-label="Forma de lectura" className="inline-flex rounded-full border border-stone-300 bg-white p-1 text-sm">
      {VARIANTS.map((item) => {
        const current = item === variant;
        return (
          <Link
            key={item}
            href={hrefFor(item)}
            aria-current={current ? 'page' : undefined}
            className={`rounded-full px-3 py-1 font-medium ${
              current ? 'bg-stone-900 text-white' : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            {LABEL[item]}
          </Link>
        );
      })}
    </nav>
  );
}

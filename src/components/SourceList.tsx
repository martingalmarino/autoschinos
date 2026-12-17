import React from 'react';

/** Hasta esta cantidad la lista arranca abierta. Con más, arranca plegada. */
export const SOURCE_LIST_OPEN_MAX = 5;

interface SourceListProps {
  count: number;
  children: React.ReactNode;
  className?: string;
}

export default function SourceList({ count, children, className }: SourceListProps) {
  return (
    <details
      open={count <= SOURCE_LIST_OPEN_MAX}
      className={['group/sources rounded-xl border border-gray-200 bg-gray-50 px-4 py-3', className]
        .filter(Boolean)
        .join(' ')}
    >
      <summary className="flex cursor-pointer items-center gap-2 rounded-md text-base font-semibold text-primary-700 [list-style:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-block shrink-0 border-b-2 border-r-2 border-primary-700 p-[3px] rotate-[-45deg] transition-transform group-open/sources:rotate-45"
        />
        {`Fuentes (${count})`}
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

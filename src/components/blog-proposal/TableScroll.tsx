'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * La tabla se desplaza en horizontal cuando no entra.
 * El fade y la leyenda aparecen solo si hay contenido fuera de vista.
 */
export function TableScroll({ label, children }: { label: string; children: React.ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ overflow: false, atStart: true, atEnd: true });

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const update = () => {
      const overflow = el.scrollWidth - el.clientWidth > 8;
      const atStart = el.scrollLeft <= 2;
      const atEnd = !overflow || el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEdge({ overflow, atStart, atEnd });
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    const table = el.querySelector('table');
    if (table) observer.observe(table);
    const fonts = document.fonts?.ready;
    if (fonts) fonts.then(update).catch(() => undefined);
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
      <div className="relative">
        <div
          ref={scroller}
          className="proposal-table-scroll overflow-x-auto overscroll-x-contain"
          tabIndex={0}
          role="region"
          aria-label={label}
        >
          {children}
        </div>
        {edge.overflow && !edge.atStart ? (
          <div className="proposal-table-fade is-left" aria-hidden="true" data-table-fade="left" />
        ) : null}
        {edge.overflow && !edge.atEnd ? (
          <div className="proposal-table-fade is-right" aria-hidden="true" data-table-fade="right" />
        ) : null}
      </div>
      {edge.overflow ? (
        <p className="border-t border-gray-200 px-3 py-1.5 text-xs text-gray-600" data-table-scroll-hint="true">
          Deslizá hacia el costado para ver toda la tabla.
        </p>
      ) : null}
    </div>
  );
}

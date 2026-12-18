'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * La tabla se desplaza en horizontal cuando no entra.
 * El fade y la leyenda aparecen solo si hay contenido fuera de vista.
 */
export function TableScroll({ label, children }: { label: string; children: React.ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ overflow: false, atStart: true, atEnd: true });

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const update = () => {
      const range = el.scrollWidth - el.clientWidth;
      const overflow = range > 1;
      if (progress.current) {
        const fraction = overflow ? Math.max(0, Math.min(1, el.scrollLeft / range)) : 0;
        progress.current.style.transform = 'translateX(' + fraction * 100 + '%)';
      }
      const atStart = el.scrollLeft <= 2;
      const atEnd = !overflow || el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEdge(prev => prev.overflow === overflow && prev.atStart === atStart && prev.atEnd === atEnd
        ? prev : { overflow, atStart, atEnd });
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
      <div hidden={!edge.overflow} data-table-scroll-hint="true">
        <p className="px-3 py-2 text-xs font-medium text-gray-600">
          <span aria-hidden="true">↔ </span>Deslizá hacia el costado para ver toda la tabla.
        </p>
        <div aria-hidden="true" className="h-1 bg-gray-200">
          <div ref={progress} className="h-full w-1/2 rounded-full bg-primary-700" />
        </div>
      </div>
      <div className="relative">
        <div
          ref={scroller}
          className="proposal-table-scroll overflow-x-auto overscroll-x-contain"
          data-scrolled={!edge.atStart}
          tabIndex={edge.overflow ? 0 : undefined}
          role="region"
          aria-label={label}
        >
          {children}
        </div>
        {edge.overflow && !edge.atEnd ? (
          <div className="proposal-table-fade is-right" aria-hidden="true" data-table-fade="right" />
        ) : null}
      </div>
    </div>
  );
}

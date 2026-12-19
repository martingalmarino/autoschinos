'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ListingCard } from '@/lib/listing-card';

export default function Hero({ slides = [] }: { slides?: ListingCard[] }) {
  const [index, setIndex] = useState(0);
  const active = slides[index];
  const move = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <section className="bg-gradient-to-br from-gray-50 to-slate-200 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 items-center">
        <div className="pt-7 md:py-14">
          <p className="ac-kicker">Guía de compra</p>
          <h1 className="text-4xl lg:text-6xl font-extrabold mt-3 mb-4 leading-tight">
            Autos chinos en Argentina<span className="text-primary-600">.</span>
          </h1>
          <p className="text-gray-700 md:text-lg max-w-md">
            Explorá modelos, consultá precios y compará versiones.
          </p>
          <Link href="/catalogo" className="hidden md:inline-block mt-6 font-semibold text-primary-700">Ver catálogo →</Link>
        </div>
        <div className="min-w-0 pb-3">
          <div className="relative h-52 md:h-72 lg:h-80 overflow-hidden mix-blend-multiply">
            <Image src={active?.imagen || '/images/hero-bg.jpg'} alt={active?.label || ''}
              fill priority fetchPriority="high" sizes="(min-width: 1280px) 608px, (min-width: 1024px) calc((100vw - 4rem) / 2), (min-width: 768px) calc((100vw - 3rem) / 2), (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)" className={active?.id === 'chery-tiggo-4-pro-2025' ? 'object-cover' : 'object-contain'} />
          </div>
          {active && (
            <div className="flex items-center gap-2 md:justify-end">
              {slides.length > 1 && (
                <>
                  <button type="button" className="ac-round" aria-label="Modelo anterior" onClick={() => move(-1)}>←</button>
                  <button type="button" className="ac-round" aria-label="Modelo siguiente" onClick={() => move(1)}>→</button>
                </>
              )}
              <span aria-live="polite">
                <Link className="text-sm font-semibold hover:text-primary-700" href={active.href}>{active.label} · Ver ficha →</Link>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

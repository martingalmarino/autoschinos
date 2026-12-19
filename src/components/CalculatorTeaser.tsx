import React from 'react';
import Link from 'next/link';

export default function CalculatorTeaser() {
  return (
    <section className="py-10 bg-[#171a20] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:flex items-center gap-12">
        <div><h2 className="text-2xl md:text-3xl font-bold mb-2">
          ¿Cuánto podrías ahorrar con un híbrido o eléctrico?
        </h2>
        <p className="text-gray-300 max-w-3xl mb-5 lg:mb-0">
          Compará el costo de uso de un eléctrico o un híbrido frente a un naftero o diésel, con precios de nafta y kWh editables y proyección a 5 años.
        </p></div>
        <Link
          href="/calculadora-ahorro"
          className="btn-primary inline-block shrink-0 transition-colors"
        >
          Abrir calculadora de ahorro
        </Link>
      </div>
    </section>
  );
}

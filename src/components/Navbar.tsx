'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bars3Icon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

export const navigation = [
  { name: 'Inicio', href: '/' },
  { name: 'Modelos', href: '/catalogo' },
  { name: 'Marcas', href: '/marcas' },
  { name: 'Ahorro', href: '/calculadora-ahorro' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contacto', href: '/contacto' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/catalogo?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/catalogo');
    }
    setIsMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {searchOpen && <div className="absolute inset-x-0 top-full bg-white p-4 border-b shadow-sm">
          <form onSubmit={handleSearch} className="relative max-w-3xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="search"
              autoFocus
              aria-label="Buscar por marca o modelo"
              onKeyDown={(event) => { if (event.key === 'Escape') setSearchOpen(false); }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscá por marca o modelo"
              className="block w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm"
            />
          </form>
        </div>}

        <div className="flex justify-between items-center h-16 lg:h-[72px] gap-3">
          <Link
            href="/"
            className="ac-logo"
          >
            autoschinos<span className="text-primary-600">.ar</span>
          </Link>

          <div className="hidden lg:flex items-center gap-3">
            {navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : item.href.startsWith('/#')
                    ? false
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.name}
                  aria-current={isActive ? 'page' : undefined}
                  href={item.href}
                  className={`px-2 lg:px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-primary-500 border-b-2 border-primary-500'
                      : 'text-gray-700 hover:text-primary-500'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <button type="button" className="ml-auto lg:ml-0 inline-flex items-center gap-2 p-3 font-semibold text-sm"
            aria-expanded={searchOpen} aria-label="Buscar modelos"
            onClick={() => { setSearchOpen(!searchOpen); setIsMenuOpen(false); }}>
            <MagnifyingGlassIcon className="w-5 h-5" /><span className="hidden lg:inline">Buscar</span>
          </button>
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => { setIsMenuOpen(!isMenuOpen); setSearchOpen(false); }}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary-500 hover:bg-gray-100"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Cerrar menú principal' : 'Abrir menú principal'}
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full lg:hidden border-y border-gray-200 bg-white max-h-[75vh] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary-500 block px-3 py-2 text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

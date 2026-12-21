import type { NextConfig } from 'next';
import { legacyRedirects } from './src/lib/technical/redirects';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // getPosts y loadHomeEditorial leen el disco con process.cwd(). El tracer
  // no siempre copia esos archivos, y en Vercel la función regenerada
  // quedaría sin notas o sin el criterio de la home.
  outputFileTracingIncludes: {
    // Next matchea estas claves con contains: '/' entraría en todas las rutas.
    '/**': [
      './src/data/blog/posts/**/*',
      './public/blog/**/*',
      './src/data/editorial/home-destacados.json',
      './public/home/slider/**/*',
    ],
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;

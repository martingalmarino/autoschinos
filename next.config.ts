import type { NextConfig } from 'next';
import { legacyRedirects } from './src/lib/technical/redirects';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // El sitemap lee las notas y sus portadas con fs. El tracer no las ve
  // y en Vercel /sitemap.xml queda sin posts.
  outputFileTracingIncludes: {
    '/sitemap.xml': ['./src/data/blog/posts/**/*', './public/blog/**/*'],
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;

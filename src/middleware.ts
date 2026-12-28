import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { catalogSuvRedirectLocation } from '@/lib/catalog-seo';
import { guideHttpResult } from '@/lib/guide-redirects';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/catalogo') {
    const params = Object.fromEntries(request.nextUrl.searchParams.entries());
    const destination = catalogSuvRedirectLocation(params, request.nextUrl.searchParams);
    if (destination) {
      const url = request.nextUrl.clone();
      const target = new URL(destination, request.url);
      url.pathname = target.pathname;
      url.search = target.search;
      return NextResponse.redirect(url, 301);
    }
  }

  // Legacy slug with parentheses (and common encodings)
  if (
    pathname === '/marcas/haval/ora-3-(good-cat)' ||
    pathname === '/marcas/haval/ora-3-%28good-cat%29' ||
    decodeURIComponent(pathname) === '/marcas/haval/ora-3-(good-cat)'
  ) {
    const url = request.nextUrl.clone();
    url.pathname = '/marcas/ora/ora-3-good-cat';
    return NextResponse.redirect(url, 308);
  }

  const guide = guideHttpResult(pathname);
  if (guide?.status === 301) {
    const url = request.nextUrl.clone();
    const destination = new URL(guide.destination, request.url);
    url.pathname = destination.pathname;
    url.search = destination.search;
    return NextResponse.redirect(url, 301);
  }
  if (guide?.status === 410) {
    return new NextResponse('Esta página fue retirada.', {
      status: 410,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'x-robots-tag': 'noindex',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/marcas/haval/:path*', '/guias/:path*', '/catalogo'],
};

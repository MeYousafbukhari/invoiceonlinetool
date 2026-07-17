import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { languagesList, localizedSlugs, defaultLocale } from './lib/slugs';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Skip assets, API, and static files
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // 2. Detect language from cookie or Accept-Language header
  const cookieLang = request.cookies.get('pref-lang')?.value;
  let detectedLang = 'en';

  if (cookieLang && languagesList.some((l) => l.code === cookieLang)) {
    detectedLang = cookieLang;
  } else {
    const acceptLang = request.headers.get('accept-language');
    if (acceptLang) {
      const match = languagesList.find((l) => acceptLang.toLowerCase().startsWith(l.code));
      if (match) {
        detectedLang = match.code;
      }
    }
  }

  // 3. Handle root path redirection (English resides directly on root '/' for speed)
  if (pathname === '/') {
    if (detectedLang !== 'en') {
      // Set preference cookie and redirect
      const response = NextResponse.redirect(new URL(`/${detectedLang}`, request.url));
      response.cookies.set('pref-lang', detectedLang, { path: '/', maxAge: 60 * 60 * 24 * 365 });
      return response;
    }
    return NextResponse.next();
  }

  // 4. Handle redirection for legacy or generic clean paths to their localized counterparts
  const pathRedirects: Record<string, 'generator' | 'dashboard' | 'history' | 'guides' | 'help' | 'terms' | 'privacy'> = {
    '/generator': 'generator',
    '/dashboard': 'dashboard',
    '/history': 'history',
    '/guides': 'guides',
    '/help': 'help',
    '/terms': 'terms',
    '/privacy': 'privacy',
  };

  if (pathname in pathRedirects) {
    const key = pathRedirects[pathname];
    const slug = localizedSlugs[detectedLang]?.[key] || localizedSlugs[defaultLocale][key];
    const prefix = detectedLang === 'en' ? '' : `/${detectedLang}`;
    const targetPath = `${prefix}/${slug}`;
    if (pathname === targetPath) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL(targetPath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all page paths except API, static resources, etc.
    '/((?!api|_next|static|.*\\..*|sitemap.xml|robots.txt|llm.txt).*)',
  ],
};

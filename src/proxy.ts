import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCALES = ["en", "es", "fr", "de", "it", "uk", "ru"] as const;
const DEFAULT_LOCALE = "en";
type Locale = (typeof LOCALES)[number];

function getLocaleFromPath(pathname: string): Locale | null {
  for (const locale of LOCALES) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale;
    }
  }
  return null;
}

const COOKIE_OPTIONS = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax" as const,
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, API routes and Next.js internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    /\.\w+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const pathLocale = getLocaleFromPath(pathname);

  if (pathLocale) {
    // Strip the locale segment and rewrite to the actual route
    const strippedPath = pathname.slice(pathLocale.length + 1) || "/";
    const url = request.nextUrl.clone();
    url.pathname = strippedPath;

    const response = NextResponse.rewrite(url);
    response.cookies.set("pdfcraft_locale", pathLocale, COOKIE_OPTIONS);
    return response;
  }

  // No locale in URL — ensure cookie is set to a valid locale (default: "en")
  const cookieLocale = request.cookies.get("pdfcraft_locale")?.value as Locale | undefined;
  const isValidCookie = cookieLocale && (LOCALES as readonly string[]).includes(cookieLocale);

  if (!isValidCookie) {
    // First visit or invalid cookie → set English as default
    const response = NextResponse.next();
    response.cookies.set("pdfcraft_locale", DEFAULT_LOCALE, COOKIE_OPTIONS);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LEGACY_LOCALES } from "@/lib/site";

const supabaseOrigin =
  process.env.SUPABASE_URL || "https://apzvcqabtxzyvqrviblp.supabase.co";

function buildCsp(nonce: string): string {
  const isDev = process.env.NODE_ENV === "development";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://static.cloudflareinsights.com https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.gstatic.com https://translate.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https://res.cloudinary.com https://www.gstatic.com https://translate.googleapis.com https://www.google.com",
    `connect-src 'self' ${supabaseOrigin} https://cloudflareinsights.com https://translate.googleapis.com https://translate-pa.googleapis.com`,
    "object-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce);

  const matchedLegacyLocale = LEGACY_LOCALES.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  // Permanently redirect legacy /{locale}/* URLs to clean root paths
  if (matchedLegacyLocale) {
    const strippedPath = pathname.slice(matchedLegacyLocale.length + 1) || "/";
    const redirectUrl = new URL(`${strippedPath}${search}`, request.url);
    const redirectResponse = NextResponse.redirect(redirectUrl, 308);
    redirectResponse.headers.set("Content-Security-Policy", csp);
    return redirectResponse;
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|.*\\.(?:png|jpg|jpeg|svg|webp|ico|xml|txt|webmanifest|woff2|woff|ttf|eot)).*)",
  ],
};

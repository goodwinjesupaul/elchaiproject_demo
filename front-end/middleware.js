import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextResponse } from "next/server";

const locales = ["en", "ar", "it", "zh", "ru"];
const defaultLocale = "en";

// Detect from Accept-Language headers
function getLocaleFromHeaders(request) {
  try {
    const headers = Object.fromEntries(request?.headers || []);
    const languages = new Negotiator({ headers }).languages();
    return match(languages, locales, defaultLocale);
  } catch (err) {
    console.error("Error parsing headers in getLocaleFromHeaders:", err);
    return defaultLocale;
  }
}

// Detect from referrer URL
function getLocaleFromReferer(request) {
  const referer = request.headers.get("referer");
  if (!referer) return null;

  try {
    const url = new URL(referer);
    const pathLocale = url.pathname.split("/")[1];
    if (locales.includes(pathLocale)) return pathLocale;
  } catch {
    return null;
  }

  return null;
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Skip if already localized
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  if (pathnameHasLocale) return;

  // Try referrer locale first
  const refererLocale = getLocaleFromReferer(request);

  // Fallback to Accept-Language or default
  const finalLocale = refererLocale || getLocaleFromHeaders(request);

  // Redirect to localized route
  request.nextUrl.pathname = `/${finalLocale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};

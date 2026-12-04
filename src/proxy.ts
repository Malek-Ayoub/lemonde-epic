import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "@/content/i18n/config";
import { updateSession } from "@/lib/supabase/middleware";
import { hasSupabaseEnv } from "@/lib/supabase/env";

/** Picks a locale from the Accept-Language header, falling back to default. */
function detectLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header.split(",")[0]?.trim().slice(0, 2).toLowerCase();
  return (locales as readonly string[]).includes(preferred ?? "")
    ? (preferred as string)
    : defaultLocale;
}

/**
 * 1) Refresh Supabase auth cookies
 * 2) Protect `/admin` (except `/admin/login`)
 * 3) Locale-prefix public paths (skip `/admin`)
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // Static-only mode: no Supabase credentials → the admin dashboard is
  // hidden entirely. Send /admin visitors to the public homepage instead of
  // rendering auth pages that cannot work. Re-enable by adding the env keys.
  if (isAdmin && !hasSupabaseEnv()) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  const { response, userId } = await updateSession(request);

  if (isAdmin) {
    const isLogin = pathname === "/admin/login";
    if (!isLogin && !userId) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
    if (isLogin && userId) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
    return response;
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return response;

  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const redirect = NextResponse.redirect(url);
  // Preserve refreshed auth cookies on the locale redirect response.
  response.cookies.getAll().forEach((cookie) => {
    redirect.cookies.set(cookie);
  });
  return redirect;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

import { NextRequest, NextResponse } from "next/server";
import { getAuth0, authConfigured } from "./lib/auth";
import { isLocale } from "./lib/locales";
export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/auth/") && !authConfigured)
    return NextResponse.redirect(new URL("/es/login?setup=1", request.url));
  const [, locale, section] = request.nextUrl.pathname.split("/");
  if (
    isLocale(locale || "") &&
    ["books", "spaces", "account"].includes(section)
  ) {
    const session = authConfigured
      ? await getAuth0().getSession(request)
      : null;
    if (!session)
      return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }
  if (authConfigured) return getAuth0().middleware(request);
  return NextResponse.next();
}
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};

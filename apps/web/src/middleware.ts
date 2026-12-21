// SHARED role guard — lead. Wrong role in the URL redirects to your
// own dashboard; no session cookie redirects to /login. The cookie is
// set by the login form (professor portal maps to the mentor role).
// FastAPI checks the role on every endpoint too.
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ROLE_PATHS = ["/student", "/mentor", "/company"];
export function middleware(req: NextRequest) {
  const role = req.cookies.get("intky_role")?.value;
  const path = req.nextUrl.pathname;
  const wanted = ROLE_PATHS.find((p) => path.startsWith(p));
  if (wanted && !role) return NextResponse.redirect(new URL("/login", req.url));
  if (wanted && role && !path.startsWith(`/${role}`)) {
    return NextResponse.redirect(new URL(`/${role}/dashboard`, req.url));
  }
  return NextResponse.next();
}
export const config = { matcher: ["/student/:path*", "/mentor/:path*", "/company/:path*"] };

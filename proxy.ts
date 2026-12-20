import { NextRequest, NextResponse } from "next/server";
import { errors, jwtVerify } from "jose";
import { buildCsp } from "./csp";

const BACKEND_URL = process.env.BACKEND_URL;
if (!BACKEND_URL) throw new Error("BACKEND_URL is not configured");
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET is not configured");
const JWT_KEY = new TextEncoder().encode(JWT_SECRET);

const PUBLIC_PATHS = ["/auth/login", "/auth/register"];
const TOKEN_COOKIE = "accessToken";
const REFRESH_COOKIE = "refreshToken";

type UserRole = "ADMIN" | "TECHNICIAN" | "USER";
type RouteRule = {
  path: string;
  match: "exact" | "prefix";
  allowedRoles: UserRole[];
};

const HOME: Record<UserRole, string> = {
  USER: "/tickets/my",
  TECHNICIAN: "/dashboard",
  ADMIN: "/dashboard",
};

const STAFF: UserRole[] = ["ADMIN", "TECHNICIAN"];
const ROLE_RULES: RouteRule[] = [
  { path: "/dashboard", match: "exact", allowedRoles: STAFF },
  { path: "/tickets", match: "exact", allowedRoles: STAFF },
  { path: "/buildings", match: "prefix", allowedRoles: STAFF },
  { path: "/computers", match: "prefix", allowedRoles: STAFF },
  { path: "/rooms", match: "prefix", allowedRoles: STAFF },
  { path: "/users", match: "prefix", allowedRoles: ["ADMIN"] },
];

function matchesPath(
  pathname: string,
  path: string,
  match: RouteRule["match"],
): boolean {
  return match === "exact"
    ? pathname === path
    : pathname === path || pathname.startsWith(`${path}/`);
}

// Invalid, expired or forged token = not logged in. Anything else throws,
// including a validly signed token whose role this file doesn't know.
async function getRole(token: string | undefined): Promise<UserRole | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWT_KEY, {
      algorithms: ["HS256"],
    });
    const { role } = payload;
    if (typeof role !== "string" || !Object.hasOwn(HOME, role))
      throw new Error(`Unknown role in access token: ${String(role)}`);
    return role as UserRole;
  } catch (error) {
    if (error instanceof errors.JOSEError) return null;
    throw error;
  }
}

function cookieValue(setCookies: string[], name: string): string | undefined {
  const prefix = `${name}=`;
  return setCookies
    .find((setCookie) => setCookie.startsWith(prefix))
    ?.slice(prefix.length)
    .split(";")[0];
}

// Writes the refreshed cookies onto the request so server components in this
// same request see them, and returns the raw Set-Cookie headers for the browser.
async function refreshSession(
  req: NextRequest,
): Promise<{ role: UserRole; setCookies: string[] } | null> {
  const response = await fetch(`${BACKEND_URL}/auth/refresh`, {
    method: "POST",
    headers: { cookie: req.cookies.toString() },
    cache: "no-store",
  });
  if (response.status === 401) return null;
  if (!response.ok)
    throw new Error(`Session refresh failed: ${response.status}`);

  const setCookies = response.headers.getSetCookie();
  for (const name of [TOKEN_COOKIE, REFRESH_COOKIE]) {
    const value = cookieValue(setCookies, name);
    if (value) req.cookies.set(name, value);
  }

  const role = await getRole(req.cookies.get(TOKEN_COOKIE)?.value);
  if (!role) throw new Error("Refresh succeeded but returned no valid token");
  return { role, setCookies };
}

function redirectTarget(
  pathname: string,
  role: UserRole | null,
  isPublic: boolean,
): string | null {
  if (!role) return isPublic ? null : "/auth/login";
  if (pathname === "/" || isPublic) return HOME[role];
  const denied = ROLE_RULES.some(
    (rule) =>
      matchesPath(pathname, rule.path, rule.match) &&
      !rule.allowedRoles.includes(role),
  );
  return denied ? HOME[role] : null;
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isPublic = PUBLIC_PATHS.some((path) =>
    matchesPath(pathname, path, "prefix"),
  );

  let role = await getRole(req.cookies.get(TOKEN_COOKIE)?.value);
  let setCookies: string[] = [];

  if (!role && !isPublic && req.cookies.has(REFRESH_COOKIE)) {
    const refreshed = await refreshSession(req);
    if (!refreshed) {
      const response = NextResponse.redirect(new URL("/auth/login", req.url));
      response.cookies.delete(TOKEN_COOKIE);
      response.cookies.delete(REFRESH_COOKIE);
      return response;
    }
    ({ role, setCookies } = refreshed);
  }

  const target = redirectTarget(pathname, role, isPublic);
  let response: NextResponse;
  if (target) {
    response = NextResponse.redirect(new URL(target, req.url));
  } else {
    const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
    const csp = buildCsp(nonce);
    const headers = new Headers(req.headers);
    headers.set("x-nonce", nonce);
    headers.set("Content-Security-Policy", csp);
    response = NextResponse.next({ request: { headers } });
    response.headers.set("Content-Security-Policy", csp);
  }

  for (const setCookie of setCookies)
    response.headers.append("Set-Cookie", setCookie);
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|icon-light-32x32.png|icon-dark-32x32.png|apple-icon.png).*)",
  ],
};

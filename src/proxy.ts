import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { refreshSession } from '@/lib/auth/refresh';
import { SESSION_COOKIE, seal, unseal } from '@/lib/auth/session';
import { ACCESS_TOKEN_HEADER } from '@/lib/auth/token';

/**
 * Route protection and the single place tokens are refreshed.
 *
 * Next 16 calls this file `proxy.ts`; it is what earlier versions called
 * `middleware.ts`.
 *
 * Refreshing here rather than in a route handler is deliberate — see the long
 * note in `src/lib/auth/refresh.ts`. In short: this is the only layer that sees
 * every request, can set a cookie, and can pass the new token to whatever runs
 * next, which is what makes a rotated token impossible to lose.
 *
 * Downstream code never refreshes. It reads the token through
 * `getAccessToken()`, which prefers the header set below.
 *
 * NOTE: no `export const runtime` here. Next 16 rejects route segment config in
 * this file - proxy always runs on Node - and the rejection does not surface as
 * a dev-time error: it breaks the route manifest, so every API route answers 404
 * instead. `pnpm build` is what reports it.
 */

/**
 * Refresh this long before the token actually expires.
 *
 * Without a skew, a request that starts 200ms before expiry arrives at the API
 * after it - a 401 for a token that looked valid when we checked. A minute also
 * covers ordinary clock drift between this host and the database.
 */
const REFRESH_SKEW_MS = 60_000;

/** Where an unauthenticated visitor is sent, and the pages that never redirect. */
const LOGIN_PATH = '/login';
const PUBLIC_PATHS = ['/login', '/api/auth/login'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  const raw = request.cookies.get(SESSION_COOKIE)?.value;
  const session = raw ? await unseal(raw) : null;

  if (!session) {
    if (isPublic) return NextResponse.next();
    return redirectToLogin(request);
  }

  // Already signed in and heading for the login page: send them onward instead.
  if (pathname === LOGIN_PATH) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  const fresh =
    session.expiresAt - Date.now() > REFRESH_SKEW_MS ? session : await refreshSession(session);

  if (!fresh) {
    // The refresh token is spent, revoked or expired. Clear it and start over.
    const response = isPublic ? NextResponse.next() : redirectToLogin(request);
    response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  /**
   * Hand the current access token to whatever runs next.
   *
   * A request header, not a cookie, because it must not reach the browser: this
   * value exists only between middleware and the Server Component or route
   * handler that serves this one request.
   */
  const headers = new Headers(request.headers);
  headers.set(ACCESS_TOKEN_HEADER, fresh.accessToken);

  const response = NextResponse.next({ request: { headers } });

  if (fresh !== session) {
    response.cookies.set(SESSION_COOKIE, await seal(fresh), {
      httpOnly: true,
      secure: process.env.SESSION_COOKIE_SECURE === 'true',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30
    });
  }

  return response;
}

/**
 * Sends a page view to /login, but answers an API call with JSON.
 *
 * Redirecting `/api/gql` would hand a `fetch` caller an HTML login page with
 * status 200, which surfaces as an unreadable JSON parse error rather than as
 * "you are signed out". The client checks for UNAUTHENTICATED and redirects.
 */
function redirectToLogin(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json(
      { errors: [{ message: 'Not signed in.', extensions: { code: 'UNAUTHENTICATED' } }] },
      { status: 401 }
    );
  }

  const url = new URL(LOGIN_PATH, request.url);

  if (request.method === 'GET') {
    url.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
  }

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)'
  ]
};

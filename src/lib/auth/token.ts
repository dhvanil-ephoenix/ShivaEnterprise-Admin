import 'server-only';

import { headers } from 'next/headers';

import { readSession } from '@/lib/auth/session';

/**
 * Carries the current access token from middleware to whatever serves the
 * request.
 *
 * Lives in its own module so that route handlers and Server Components can name
 * the header without importing `src/proxy.ts` - importing that would drag the
 * refresh machinery into their bundle and give it a second, unsynchronised copy
 * of the single-flight map.
 */
export const ACCESS_TOKEN_HEADER = 'x-shiva-access-token';

/**
 * The access token for this request.
 *
 * Prefers the header middleware set, because after a rotation the cookie in the
 * incoming request still holds the OLD token - the new one only reaches the
 * browser with this response. Reading the cookie first would therefore use a
 * token that was just replaced.
 *
 * Falls back to the cookie for the paths middleware does not cover.
 */
export async function getAccessToken(): Promise<string | null> {
  const fromMiddleware = (await headers()).get(ACCESS_TOKEN_HEADER);
  if (fromMiddleware) return fromMiddleware;

  return (await readSession())?.accessToken ?? null;
}

import { RefreshTokenDocument } from '@/features/auth/queries';
import { executeAdmin } from '@/lib/gql/execute';
import { extractRefreshToken, type Session } from '@/lib/auth/session';

/**
 * Token rotation. IMPORT THIS FROM `src/proxy.ts` AND NOWHERE ELSE.
 *
 * The backend rotates the refresh token on every use and treats a replay as an
 * attack: presenting a spent token revokes the whole session family (see
 * `AuthService`, and the "Refresh token reuse detected" path its e2e test
 * asserts). There is no grace period. So the only safe design is one where a
 * given refresh token is sent to the backend exactly once, ever.
 *
 * That is harder than it sounds, because a browser keeps sending the OLD cookie
 * until it has processed the response that replaces it. Two windows exist:
 *
 *   1. Truly concurrent — a page mounts and fires four queries at once, all with
 *      the same expired token.
 *   2. Slightly staggered — one request rotates, and 20ms later a second request
 *      that was already in flight arrives still carrying the old cookie. This is
 *      the common one, and it is why an in-flight map alone is not enough: by
 *      the time the second request arrives, the first has already finished and
 *      cleaned up.
 *
 * Both are handled by remembering the RESULT of a rotation, keyed by the token
 * that was spent, for long enough that any request still holding that token gets
 * the new session handed to it instead of replaying.
 *
 * Middleware is the one place this can live: it sees every request, can set
 * cookies, and can hand the fresh token to whatever runs next.
 *
 * Known limit: this is per process. Across several instances two concurrent
 * refreshes are still possible; the failure mode is a forced re-login, not a
 * breach. A shared cache (Redis) is the fix if this is ever run multi-instance.
 */

interface CacheEntry {
  session: Session | null;
  at: number;
}

/**
 * How long a spent token keeps returning its replacement.
 *
 * Needs to comfortably exceed a slow request's round trip, since that is the
 * window in which a stale cookie can still arrive. It does not weaken anything:
 * these entries are reachable only by presenting the spent token, which the
 * backend would refuse anyway.
 */
const RESULT_TTL_MS = 30_000;

/** Bounds memory if something pathological rotates in a loop. */
const MAX_ENTRIES = 500;

const inFlight = new Map<string, Promise<Session | null>>();
const recent = new Map<string, CacheEntry>();

export function refreshSession(session: Session): Promise<Session | null> {
  const spent = session.refreshToken;

  const cached = recent.get(spent);
  if (cached && Date.now() - cached.at < RESULT_TTL_MS) {
    return Promise.resolve(cached.session);
  }

  const existing = inFlight.get(spent);
  if (existing) return existing;

  const attempt = rotate(session)
    .then((result) => {
      remember(spent, result);
      return result;
    })
    .finally(() => {
      inFlight.delete(spent);
    });

  inFlight.set(spent, attempt);
  return attempt;
}

function remember(spent: string, session: Session | null): void {
  const now = Date.now();

  for (const [token, entry] of recent) {
    if (now - entry.at >= RESULT_TTL_MS) recent.delete(token);
  }

  if (recent.size >= MAX_ENTRIES) {
    // Insertion-ordered, so the first key is the oldest.
    const oldest = recent.keys().next().value;
    if (oldest !== undefined) recent.delete(oldest);
  }

  recent.set(spent, { session, at: now });
}

async function rotate(session: Session): Promise<Session | null> {
  const result = await executeAdmin(RefreshTokenDocument, undefined, {
    refreshToken: session.refreshToken
  });

  const payload = result.data?.refreshToken;
  if (!payload) return null;

  // The rotated token arrives as a Set-Cookie meant for a browser. If it is
  // somehow absent, keeping the old one would guarantee a reuse-detection
  // lockout on the next call - so treat that as a failed refresh instead.
  const rotated = extractRefreshToken(result.setCookie);
  if (!rotated) return null;

  return {
    accessToken: payload.accessToken,
    refreshToken: rotated,
    expiresAt: Date.now() + payload.expiresIn * 1000
  };
}

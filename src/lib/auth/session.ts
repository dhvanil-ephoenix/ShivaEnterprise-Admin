import 'server-only';

import { cookies } from 'next/headers';

import { env } from '@/lib/env';

/**
 * The BFF session.
 *
 * The browser never receives an access token. It receives one opaque, encrypted,
 * httpOnly cookie that only this server can open; every GraphQL call goes out
 * from the Next server with the real token attached.
 *
 * What is deliberately NOT in here: the user's profile. Roles, permissions and
 * site access are re-read from the database by the backend on every request, so
 * that a demotion takes effect immediately. Caching them in a cookie would undo
 * exactly that guarantee - and would push the cookie past the 4KB browser limit,
 * since a superadmin holds 70+ permission codes. Read the profile with `me`.
 */
export interface Session {
  accessToken: string;
  /** The backend's opaque refresh token, rotated on every use. */
  refreshToken: string;
  /** Epoch ms. Advisory only - the backend is the authority on expiry. */
  expiresAt: number;
}

export const SESSION_COOKIE = 'shiva_admin_session';

/** The cookie the backend sets on login; we hold it rather than the browser. */
export const BACKEND_REFRESH_COOKIE = 'shiva_rt';

/**
 * AES-256-GCM via Web Crypto rather than `node:crypto`.
 *
 * Web Crypto is available in both the Node and Edge runtimes, so this module
 * keeps working if a route handler is ever moved to the edge. `node:crypto`
 * would not.
 */
async function key(): Promise<CryptoKey> {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(env().SESSION_SECRET)
  );
  return crypto.subtle.importKey('raw', digest, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

function toBase64Url(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString('base64url');
}

export async function seal(session: Session): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = new TextEncoder().encode(JSON.stringify(session));

  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(), plaintext)
  );

  const packed = new Uint8Array(iv.length + ciphertext.length);
  packed.set(iv);
  packed.set(ciphertext, iv.length);

  return toBase64Url(packed);
}

/**
 * Returns null rather than throwing on anything malformed.
 *
 * A rotated SESSION_SECRET, a truncated cookie or a tampered one all land here,
 * and all of them mean the same thing operationally: there is no session. The
 * caller signs the user out; it does not need to know which.
 */
export async function unseal(value: string): Promise<Session | null> {
  try {
    const packed = Buffer.from(value, 'base64url');
    if (packed.length <= 12) return null;

    const plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: packed.subarray(0, 12) },
      await key(),
      packed.subarray(12)
    );

    const parsed: unknown = JSON.parse(new TextDecoder().decode(plaintext));

    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof (parsed as Session).accessToken !== 'string' ||
      typeof (parsed as Session).refreshToken !== 'string'
    ) {
      return null;
    }

    return parsed as Session;
  } catch {
    return null;
  }
}

export async function readSession(): Promise<Session | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  return raw ? unseal(raw) : null;
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env().SESSION_COOKIE_SECURE,
    /**
     * Lax, not Strict: a Strict cookie is withheld on a top-level navigation
     * that arrives from another site, so following a link into the panel would
     * land on the login page despite a valid session.
     */
    sameSite: 'lax' as const,
    path: '/'
  };
}

export async function writeSession(session: Session): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, await seal(session), {
    ...cookieOptions(),
    /**
     * Matched to the backend's refresh-token lifetime, not to the 15-minute
     * access token. The cookie outliving the access token is the point: it is
     * what the silent refresh uses.
     */
    maxAge: 60 * 60 * 24 * 30
  });
}

export async function clearSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

/**
 * Pulls the refresh token out of the backend's `Set-Cookie`.
 *
 * The backend issues it as an httpOnly cookie meant for a browser. We are not a
 * browser, so we lift the value and keep it inside our own sealed cookie - the
 * browser never sees it, and there is one session cookie instead of two.
 */
export function extractRefreshToken(setCookieHeaders: string[]): string | undefined {
  for (const header of setCookieHeaders) {
    const match = new RegExp(`(?:^|;\\s*)${BACKEND_REFRESH_COOKIE}=([^;]*)`).exec(header);
    if (match?.[1]) return decodeURIComponent(match[1]);
  }
  return undefined;
}

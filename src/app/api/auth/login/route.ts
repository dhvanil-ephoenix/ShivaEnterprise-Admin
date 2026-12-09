import { NextResponse } from 'next/server';
import { z } from 'zod';

import { LoginDocument } from '@/features/auth/queries';
import { executeAdmin, firstErrorMessage } from '@/lib/gql/execute';
import { extractRefreshToken, writeSession } from '@/lib/auth/session';

export const runtime = 'nodejs';
/** Never prerender or cache a credential exchange. */
export const dynamic = 'force-dynamic';

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

/**
 * Exchanges credentials for a session cookie.
 *
 * The response body carries the user's profile so the login page can redirect
 * intelligently - it deliberately does NOT carry the access token. That token
 * goes straight into the sealed cookie and is never serialised to the browser.
 */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter an email address and a password.' }, { status: 400 });
  }

  const result = await executeAdmin(LoginDocument, { input: parsed.data });
  const payload = result.data?.login;

  if (!payload) {
    /**
     * The backend answers a wrong password and an unknown address identically,
     * and it rate-limits this route. Pass its message through rather than
     * inventing one, so throttling ("Too many requests") reads correctly too.
     */
    return NextResponse.json({ error: firstErrorMessage(result.errors) }, { status: 401 });
  }

  const refreshToken = extractRefreshToken(result.setCookie);

  if (!refreshToken) {
    // Without it there is no way to renew, so the session would silently die at
    // the 15-minute mark. Better to fail now, visibly.
    return NextResponse.json(
      { error: 'The API did not issue a refresh token. Check COOKIE_* settings on the backend.' },
      { status: 502 }
    );
  }

  await writeSession({
    accessToken: payload.accessToken,
    refreshToken,
    expiresAt: Date.now() + payload.expiresIn * 1000
  });

  return NextResponse.json({ user: payload.user });
}

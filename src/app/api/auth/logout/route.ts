import { NextResponse } from 'next/server';

import { LogoutAllDocument, LogoutDocument } from '@/features/auth/queries';
import { executeAdmin } from '@/lib/gql/execute';
import { clearSession, readSession } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

/**
 * Ends the session on both sides.
 *
 * TWO CREDENTIALS ARE SENT, and both are required:
 *
 *   the refresh token, because `logout` identifies the session by hashing it -
 *   it does NOT read the access token. Sending only a Bearer header makes the
 *   mutation return `true` having revoked nothing, because its "no cookie, so
 *   nothing to do" branch also returns `true`. That combination is silent: the
 *   panel looks signed out while the access token keeps working for up to
 *   fifteen more minutes.
 *
 *   the access token, because `logoutAll` resolves the user from it.
 *
 * Order matters too. The backend call goes first, since that is what revokes the
 * `admin_session` row; a JWT cannot be recalled, so dropping our cookie alone
 * would leave a live credential behind.
 *
 * `?all=true` revokes every device - the right response to a suspected
 * compromise.
 */
export async function POST(request: Request) {
  const session = await readSession();
  const all = new URL(request.url).searchParams.get('all') === 'true';

  let revoked = false;

  if (session) {
    // Branched rather than a ternary in the argument: the two documents have
    // different result types, and a union of them infers as neither.
    const options = { accessToken: session.accessToken, refreshToken: session.refreshToken };

    try {
      if (all) {
        const result = await executeAdmin(LogoutAllDocument, undefined, options);
        revoked = (result.data?.logoutAll ?? 0) > 0;
      } else {
        const result = await executeAdmin(LogoutDocument, undefined, options);
        revoked = result.data?.logout === true;
      }
    } catch {
      // Swallowed on purpose: an unreachable API must not trap someone in a
      // session they are trying to leave. `revoked` stays false so the caller
      // can tell the difference.
    }
  }

  // Cleared regardless of how the backend answered - locally signed out either way.
  await clearSession();

  return NextResponse.json({ ok: true, revoked });
}

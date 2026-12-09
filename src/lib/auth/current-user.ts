import 'server-only';

import { cache } from 'react';

import { MeDocument } from '@/features/auth/queries';
import { executeAdmin } from '@/lib/gql/execute';
import { getAccessToken } from '@/lib/auth/token';

export interface CurrentUser {
  id: string;
  email: string;
  fullName: string;
  isSuperadmin: boolean;
  roles: string[];
  permissions: string[];
  /** Empty means every site - the convention `SiteAccessGuard` implements. */
  siteIds: string[];
}

/**
 * The signed-in user, for Server Components.
 *
 * Fetched rather than read from the cookie, deliberately. The backend re-reads
 * roles and permissions from the database on every request so that a demotion
 * takes effect at once; caching them in the session cookie would reintroduce
 * exactly the staleness that design avoids, and 70+ permission codes would push
 * the cookie past the 4KB limit besides.
 *
 * No refresh happens here. Middleware has already ensured the token in
 * `getAccessToken()` is current - a Server Component cannot persist a rotated
 * token, so attempting one here would spend it and lock the session out.
 *
 * `cache()` dedupes within a render pass: a layout and three components asking
 * for the user cost one round trip.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const accessToken = await getAccessToken();
  if (!accessToken) return null;

  const result = await executeAdmin(MeDocument, undefined, { accessToken });
  return result.data?.me ?? null;
});

/** For a page that must not render at all without a user. */
export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) throw new Error('Not signed in');
  return user;
}

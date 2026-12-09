'use client';

import * as React from 'react';

export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  isSuperadmin: boolean;
  roles: string[];
  /** `<resource>.<action>` codes, e.g. 'model.update'. */
  permissions: string[];
  /** Empty means every site - the convention SiteAccessGuard implements. */
  siteIds: string[];
}

const SessionContext = React.createContext<SessionUser | null>(null);

/**
 * The signed-in user, for client components.
 *
 * Fetched once per navigation on the server and handed down, rather than fetched
 * again in the browser: the layout already had to load it, and a second round
 * trip would only show a flash of an empty sidebar.
 *
 * What this is FOR is shaping the interface - hiding a menu item nobody can use,
 * disabling a button that would only fail. What it is NOT is a security
 * boundary. Every one of these codes is re-checked by the backend on every
 * request, which is the only place a check cannot be skipped.
 */
export function SessionProvider({
  user,
  children
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  return <SessionContext.Provider value={user}>{children}</SessionContext.Provider>;
}

/** Throws outside the dashboard layout, where there is always a user. */
export function useSession(): SessionUser {
  const user = React.useContext(SessionContext);

  if (!user) {
    throw new Error('useSession must be used inside SessionProvider (the dashboard layout).');
  }

  return user;
}

/** Null outside a session, for the few components that render either way. */
export function useOptionalSession(): SessionUser | null {
  return React.useContext(SessionContext);
}

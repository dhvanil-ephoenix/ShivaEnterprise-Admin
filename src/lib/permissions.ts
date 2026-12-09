import type { SessionUser } from '@/features/auth/session-context';

/**
 * Permission checks, matching the backend's `RolesGuard`.
 *
 * The rules are copied deliberately rather than invented: a superadmin bypasses
 * everything, roles match as "any of", and permissions match as "all of". If
 * this drifts from `backend/src/modules/auth/guards/roles.guard.ts` the panel
 * will offer actions the server then refuses, which reads as a bug rather than
 * as a permission.
 *
 * Codes are `<resource>.<action>`. The seed generates read/create/update/delete/
 * publish for every registered `catalog_object`, so `model.update` and
 * `enquiry.delete` exist without anyone writing them down.
 */
export type Action = 'read' | 'create' | 'update' | 'delete' | 'publish';

export function can(user: Pick<SessionUser, 'isSuperadmin' | 'permissions'>, ...codes: string[]) {
  if (user.isSuperadmin) return true;
  return codes.every((code) => user.permissions.includes(code));
}

/** `canDo(user, 'brand', 'update')` reads better at a call site than the string. */
export function canDo(
  user: Pick<SessionUser, 'isSuperadmin' | 'permissions'>,
  objectKey: string,
  action: Action
) {
  return can(user, `${objectKey}.${action}`);
}

/** "any of", matching the guard. */
export function hasRole(user: Pick<SessionUser, 'isSuperadmin' | 'roles'>, ...roles: string[]) {
  if (user.isSuperadmin) return true;
  return roles.some((role) => user.roles.includes(role));
}

/**
 * Whether the user may act on a given site.
 *
 * An EMPTY `siteIds` grants every site rather than none - the schema's
 * convention, and the opposite of what the shape suggests. Getting it backwards
 * would hide the whole catalog from every unrestricted administrator.
 */
export function canAccessSite(user: Pick<SessionUser, 'isSuperadmin' | 'siteIds'>, siteId: string) {
  if (user.isSuperadmin) return true;
  if (user.siteIds.length === 0) return true;
  return user.siteIds.includes(siteId);
}

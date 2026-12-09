/**
 * Where each registered object lives in the UI.
 *
 * Most objects are served by the generic workspace at `/objects/{key}`. Five are
 * not, because a flat table would be strictly worse for them - a category tree
 * rendered as a list loses the hierarchy, an asset grid loses the thumbnails.
 * Those get a bespoke screen, and this table is the single place that says so.
 *
 * A few more are administrative rather than catalog content, and belong under
 * Settings so the Workspace section stays about the products.
 *
 * An object NOT listed here falls through to `/objects/{key}` automatically -
 * which is the point of the registry: register a new entity and it appears,
 * navigable, with no change here.
 */

/** Objects with a screen of their own, keyed by `catalog_object.key`. */
export const BESPOKE_ROUTES: Record<string, string> = {
  category: '/taxonomy',
  spec_group: '/specs',
  spec_attribute: '/specs',
  asset: '/media',
  enquiry: '/enquiries'
};

/** Objects that belong under Settings rather than in the Workspace list. */
export const SETTINGS_ROUTES: Record<string, string> = {
  site: '/settings/sites',
  admin_user: '/settings/users',
  role: '/settings/roles',
  redirect: '/settings/redirects',
  unit: '/settings/units'
};

/** The catalog objects a person thinks of as "the products". Everything else is settings. */
export function isWorkspaceObject(key: string): boolean {
  return !(key in SETTINGS_ROUTES);
}

export function routeForObject(key: string): string {
  return BESPOKE_ROUTES[key] ?? SETTINGS_ROUTES[key] ?? `/objects/${key}`;
}

/** `/objects/brand/{id}` for the generic pages; bespoke screens own their own detail URL. */
export function routeForRecord(key: string, id: string): string {
  if (key in BESPOKE_ROUTES) return `${BESPOKE_ROUTES[key]}?id=${id}`;
  if (key in SETTINGS_ROUTES) return `${SETTINGS_ROUTES[key]}?id=${id}`;
  return `/objects/${key}/${id}`;
}

/**
 * Reverse lookup: which object key a bespoke path represents.
 *
 * `/specs` maps to two objects, so it resolves to the one the screen is
 * primarily about - used for breadcrumbs and the "current object" highlight.
 */
export const PRIMARY_OBJECT_FOR_ROUTE: Record<string, string> = {
  '/taxonomy': 'category',
  '/specs': 'spec_attribute',
  '/media': 'asset',
  '/enquiries': 'enquiry'
};

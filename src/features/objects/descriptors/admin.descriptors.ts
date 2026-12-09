import type { ObjectDescriptor } from '@/features/objects/descriptor';
import {
  AdminUserDocument,
  AdminUsersDocument,
  BulkDeleteRedirectsDocument,
  CreateAdminUserDocument,
  CreateRedirectDocument,
  CreateRoleDocument,
  CreateSiteDocument,
  CreateUnitDocument,
  DeleteAdminUserDocument,
  DeleteEnquiryDocument,
  DeleteRedirectDocument,
  DeleteSiteDocument,
  EnquiriesDocument,
  EnquiryDocument,
  RedirectDocument,
  RedirectsDocument,
  RestoreRedirectDocument,
  RestoreSiteDocument,
  RolesDocument,
  SiteDocument,
  SitesDocument,
  UnitsDocument,
  UpdateAdminUserDocument,
  UpdateRedirectDocument,
  UpdateSiteDocument
} from '@/features/objects/queries/admin-objects.queries';

/**
 * Administrative objects.
 *
 * Three of these are deliberately partial because the API is. Declaring only the
 * mutations that exist is what stops the grid rendering a button with nothing
 * behind it - see the `mutations` note on `ObjectDescriptor`.
 */

export const enquiryDescriptor: ObjectDescriptor = {
  key: 'enquiry',
  mode: 'cursor',
  list: EnquiriesDocument,
  detail: EnquiryDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', width: 160 },
    { key: 'phone', label: 'Phone', type: 'text', width: 140 },
    { key: 'email', label: 'Email', type: 'text', width: 200 },
    { key: 'city', label: 'City', type: 'text', width: 120 },
    /**
     * Read-only in the grid: changing a status fires a trigger that writes the
     * timeline and stamps `responded_at`, and the mutation takes an optional
     * note. That belongs to the pipeline board, not to a text cell.
     */
    { key: 'statusCode', label: 'Status', type: 'text', width: 110 },
    { key: 'source', label: 'Source', type: 'text', width: 100 },
    { key: 'company', label: 'Company', type: 'text', visible: false },
    { key: 'message', label: 'Message', type: 'text', width: 260 },
    { key: 'createdAt', label: 'Received', type: 'date', width: 120 }
  ],

  sortable: ['name', 'createdAt', 'statusCode'],
  defaultSort: { field: 'createdAt', direction: 'DESC' },

  filters: {
    search: { type: 'text' },
    statusCode: { type: 'text' },
    unassigned: { type: 'boolean' },
    createdAfter: { type: 'date' }
  },

  /** No create: a lead arrives through the public `submitEnquiry`, not from here. */
  mutations: { remove: DeleteEnquiryDocument },

  softDelete: true
};

export const redirectDescriptor: ObjectDescriptor = {
  key: 'redirect',
  mode: 'cursor',
  list: RedirectsDocument,
  detail: RedirectDocument,
  titleField: 'fromPath',

  fields: [
    { key: 'fromPath', label: 'From', type: 'code', width: 260 },
    { key: 'toPath', label: 'To', type: 'text', editable: true, width: 260 },
    { key: 'statusCode', label: 'Status', type: 'number', editable: true, width: 80 },
    { key: 'isRegex', label: 'Regex', type: 'boolean', editable: true, width: 80 },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 },
    /** Zero hits after launch usually means a typo in the source path. */
    { key: 'hitCount', label: 'Hits', type: 'number', width: 70 },
    { key: 'lastHitAt', label: 'Last hit', type: 'date', width: 120 },
    { key: 'note', label: 'Note', type: 'text', editable: true, visible: false }
  ],

  sortable: ['fromPath', 'hitCount', 'createdAt'],
  defaultSort: { field: 'fromPath', direction: 'ASC' },

  filters: {
    search: { type: 'text' },
    isActive: { type: 'boolean' },
    unusedOnly: { type: 'boolean' },
    siteId: { type: 'ref', object: 'site' }
  },

  mutations: {
    create: CreateRedirectDocument,
    update: UpdateRedirectDocument,
    remove: DeleteRedirectDocument,
    restore: RestoreRedirectDocument,
    bulkDelete: BulkDeleteRedirectsDocument
  },

  softDelete: true
};

export const adminUserDescriptor: ObjectDescriptor = {
  key: 'admin_user',
  mode: 'cursor',
  list: AdminUsersDocument,
  detail: AdminUserDocument,
  titleField: 'fullName',

  fields: [
    { key: 'fullName', label: 'Name', type: 'text', editable: true, width: 180 },
    /** Immutable: it is the login identity, and changing it is an account move. */
    { key: 'email', label: 'Email', type: 'text', width: 220 },
    { key: 'jobTitle', label: 'Job title', type: 'text', editable: true, width: 150 },
    { key: 'phone', label: 'Phone', type: 'text', editable: true, width: 130 },
    /**
     * Both read-only. Disabling an account revokes its live sessions, and
     * superadmin is granted by holding the role rather than by a flag - so both
     * go through their own mutations, which refuse to strand the last superadmin.
     */
    { key: 'isActive', label: 'Active', type: 'boolean', width: 80 },
    { key: 'isSuperadmin', label: 'Super', type: 'boolean', width: 70 },
    { key: 'lastLoginAt', label: 'Last seen', type: 'date', width: 120 }
  ],

  sortable: ['fullName', 'email', 'lastLoginAt', 'createdAt'],
  defaultSort: { field: 'fullName', direction: 'ASC' },

  filters: {
    search: { type: 'text' },
    isActive: { type: 'boolean' },
    roleCode: { type: 'text' }
  },

  mutations: {
    create: CreateAdminUserDocument,
    update: UpdateAdminUserDocument,
    remove: DeleteAdminUserDocument
  },

  softDelete: true
};

// -- reference tables: plain arrays, no cursor, no filter -----------------------

export const siteDescriptor: ObjectDescriptor = {
  key: 'site',
  mode: 'simple',
  list: SitesDocument,
  detail: SiteDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', editable: true, width: 200 },
    { key: 'code', label: 'Code', type: 'code', width: 140 },
    { key: 'primaryDomain', label: 'Domain', type: 'text', editable: true, width: 220 },
    { key: 'tagline', label: 'Tagline', type: 'text', editable: true, width: 240 },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 }
  ],

  sortable: ['name', 'code', 'position', 'createdAt'],
  defaultSort: { field: 'position', direction: 'ASC' },

  mutations: {
    create: CreateSiteDocument,
    update: UpdateSiteDocument,
    remove: DeleteSiteDocument,
    restore: RestoreSiteDocument
  },

  softDelete: true
};

export const unitDescriptor: ObjectDescriptor = {
  key: 'unit',
  mode: 'simple',
  list: UnitsDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', width: 180 },
    { key: 'code', label: 'Code', type: 'code', width: 120 },
    { key: 'symbol', label: 'Symbol', type: 'text', width: 100 },
    { key: 'quantityKind', label: 'Measures', type: 'text', width: 140 },
    { key: 'toBaseFactor', label: 'To base', type: 'number', width: 110 },
    { key: 'isActive', label: 'Active', type: 'boolean', width: 80 }
  ],

  sortable: ['name', 'code', 'position'],
  defaultSort: { field: 'position', direction: 'ASC' },

  /**
   * Create only. There is no `updateUnit` or `deleteUnit` in the API, so no
   * field above is editable and no delete action appears - a unit is referenced
   * by spec values and cannot simply be removed.
   */
  mutations: { create: CreateUnitDocument }
};

export const roleDescriptor: ObjectDescriptor = {
  key: 'role',
  mode: 'simple',
  list: RolesDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', width: 180 },
    { key: 'code', label: 'Code', type: 'code', width: 140 },
    { key: 'description', label: 'Description', type: 'text', width: 320 },
    /** System roles are seeded and cannot be renamed or removed. */
    { key: 'isSystem', label: 'System', type: 'boolean', width: 80 }
  ],

  sortable: ['name', 'code', 'position'],
  defaultSort: { field: 'position', direction: 'ASC' },

  /** Create only; grants are changed with `setRolePermissions`, not by editing. */
  mutations: { create: CreateRoleDocument }
};

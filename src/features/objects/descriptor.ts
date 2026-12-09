import type { Action } from '@/lib/permissions';

/**
 * What the workspace needs to know about one entity.
 *
 * The API gives us object-level metadata (`catalogObjects`) but no field
 * metadata, and each list query takes a *curated* typed filter input rather than
 * a generic operator grammar. So the shape of a table cannot be derived at
 * runtime — this is where it is declared, once, per object.
 *
 * Everything here is data. There is no per-object component: the same grid,
 * view bar and record page read these descriptors and render all of them.
 */

/**
 * A generated document, with its variable type deliberately not pinned.
 *
 * A descriptor holds one document per object, so nothing at this level can know
 * which. `gqlRequestDynamic` is the matching call site - see the note there for
 * what that does and does not still guarantee.
 */
export interface AnyDocument {
  toString(): string;
}

export type FieldType =
  | 'text'
  | 'longtext'
  | 'code' /** machine key — rendered mono, never editable */
  | 'number'
  | 'boolean'
  | 'date'
  | 'select' /** fixed options known at build time */
  | 'ref' /** another catalog object — renders as a chip */
  | 'colour' /** hex swatch */
  | 'position' /** numeric ordering — edited by dragging, not typing */
  | 'json';

export interface FieldDescriptor {
  /** Property on the row, matching the GraphQL selection. */
  key: string;
  label: string;
  type: FieldType;

  /**
   * Whether a cell can be edited in place. Defaults to false: an object with no
   * `update` mutation must not offer editing, and `code` is the idempotency key
   * the importer matches on — changing it would fork the record on re-import.
   */
  editable?: boolean;

  /** Shown in the table by default. Others are available via column options. */
  visible?: boolean;

  /** `select` only. */
  options?: { value: string; label: string }[];

  /** `ref` only — the `catalog_object.key` this points at, for the chip's icon and link. */
  refObject?: string;

  /** Column width hint in pixels. */
  width?: number;

  /** Sent to the update mutation under a different name, where the input differs. */
  inputKey?: string;
}

/** How a saved-view filter chip maps onto the object's curated filter input. */
export type FilterControl =
  | { type: 'text' }
  | { type: 'boolean' }
  | { type: 'select'; options: { value: string; label: string }[] }
  | { type: 'ref'; object: string }
  | { type: 'date' };

export interface ObjectDescriptor {
  /** Matches `catalog_object.key`, which is also the permission prefix. */
  key: string;

  /**
   * How the list query paginates.
   *
   * `cursor` — a Connection with `after`/`first`/`filter`/`sort`. Ten objects.
   * `simple` — a plain array with no arguments at all: `units`, `sites`,
   *   `roles`, `specGroups`, `specOptions`. Sorting and filtering those happens
   *   client-side because the API offers no way to ask for it.
   */
  mode: 'cursor' | 'simple';

  list: AnyDocument;

  /** Reads one record for the detail page. Absent where the object has no detail view. */
  detail?: AnyDocument;

  fields: FieldDescriptor[];

  /** The field shown as the record's title. Defaults to `name`. */
  titleField?: string;

  /**
   * MUST mirror the resolver's `sortableColumns` allow-list.
   *
   * The backend rejects an unknown sort field rather than interpolating it, so a
   * wrong entry here is a runtime error rather than a silent SQL hole. Verified
   * against the `sortableColumns` map in each service under
   * `backend/src/modules`.
   */
  sortable: string[];

  defaultSort?: { field: string; direction: 'ASC' | 'DESC' };

  filters?: Record<string, FilterControl>;

  /**
   * Only the mutations that actually exist.
   *
   * `unit` and `role` have create and nothing else; `enquiry` has no create at
   * all (that is the public `submitEnquiry`); `asset` is created by upload. The
   * grid renders an action only when its mutation is present here, so it can
   * never offer a button with nothing behind it.
   */
  mutations: {
    create?: AnyDocument;
    update?: AnyDocument;
    remove?: AnyDocument;
    restore?: AnyDocument;
    reorder?: AnyDocument;
    bulkDelete?: AnyDocument;
  };

  /** Supports `deletedAt` and therefore a "Deleted" view and a Restore action. */
  softDelete?: boolean;
}

/** The permission code a given action needs, e.g. `brand.update`. */
export function permissionFor(descriptor: ObjectDescriptor, action: Action): string {
  return `${descriptor.key}.${action}`;
}

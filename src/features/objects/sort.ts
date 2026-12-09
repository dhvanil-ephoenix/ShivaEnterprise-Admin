import type { ObjectDescriptor } from '@/features/objects/descriptor';
import type { SortSpec } from '@/features/objects/grid/use-record-list';

/**
 * Turns the `?sort=` parameter into the sort the list query takes.
 *
 * THE REASON THIS IS SHARED: the server prefetches a list and the client then
 * reads it from the cache, matched by query key. If the two derive the sort
 * differently the keys differ, the cache misses, and the client silently
 * refetches everything the server just fetched - a bug that shows up as nothing
 * at all until something else goes wrong on the client path.
 *
 * That happened: this logic was written twice and the two copies disagreed on
 * the empty case, one returning `undefined` and the other `[]`. Objects with a
 * default sort matched by luck; `colour`, which has none, did not.
 *
 * So it always returns an array, never `undefined`, and there is one copy.
 */
export function resolveSort(
  descriptor: ObjectDescriptor,
  sortParam: string | null | undefined
): SortSpec[] {
  if (!sortParam) return descriptor.defaultSort ? [descriptor.defaultSort] : [];

  const [field, direction] = sortParam.split(':');

  /**
   * An unknown field is dropped rather than passed through. The API rejects a
   * sort column that is not on its allow-list, so forwarding one turns a stale
   * bookmark into an error page.
   */
  if (!field || !descriptor.sortable.includes(field)) {
    return descriptor.defaultSort ? [descriptor.defaultSort] : [];
  }

  return [{ field, direction: direction === 'desc' ? 'DESC' : 'ASC' }];
}

/** The inverse, for writing the parameter back to the URL. */
export function toSortParam(sort: SortSpec[]): string | null {
  const first = sort[0];
  return first ? `${first.field}:${first.direction.toLowerCase()}` : null;
}

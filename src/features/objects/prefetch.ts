import 'server-only';

import type { QueryClient } from '@tanstack/react-query';

import type { ObjectDescriptor } from '@/features/objects/descriptor';
import { getAccessToken } from '@/lib/auth/token';
import { executeAdminDynamic } from '@/lib/gql/execute';
import type { ListParams } from './grid/use-record-list';

/**
 * Loads the first page on the server so the grid paints with rows, not a skeleton.
 *
 * This is the payoff for the BFF: because the Next server holds the token, a
 * Server Component can fetch. The alternative - a client-only grid - shows a
 * loading state on every navigation even when the data is already known.
 *
 * TWO THINGS MUST MATCH `useRecordList` EXACTLY, or the client refetches on
 * mount and the prefetch is wasted work that nobody notices:
 *
 *   the query key, including the `null`s for absent filter and sort
 *   the page size
 *
 * They are derived here from the same defaults for that reason. If the hook's
 * key changes, this has to change with it.
 */
export async function prefetchRecordList(
  queryClient: QueryClient,
  descriptor: ObjectDescriptor,
  params: ListParams = {}
): Promise<void> {
  const accessToken = await getAccessToken();
  if (!accessToken) return;

  /**
   * A simple-mode object takes no arguments at all and is cached under its own
   * key - `[key, 'list', 'simple']`, matching `useRecordList`. It is prefetched
   * for the same reason as the rest: so the page paints with rows rather than a
   * skeleton on every navigation.
   */
  if (descriptor.mode === 'simple') {
    await queryClient.prefetchQuery({
      queryKey: [descriptor.key, 'list', 'simple'],
      queryFn: async () => {
        const result = await executeAdminDynamic(descriptor.list, undefined, { accessToken });
        const value = Object.values((result.data ?? {}) as Record<string, unknown>)[0];
        return Array.isArray(value) ? value : [];
      }
    });

    return;
  }

  const pageSize = params.pageSize ?? 50;

  await queryClient.prefetchInfiniteQuery({
    queryKey: [descriptor.key, 'list', params.filter ?? null, params.sort ?? null, pageSize],
    initialPageParam: null as string | null,
    queryFn: async () => {
      const result = await executeAdminDynamic(
        descriptor.list,
        { first: pageSize, after: null, filter: params.filter, sort: params.sort },
        { accessToken }
      );

      /**
       * A failed prefetch resolves to an empty page rather than throwing. The
       * client will fetch again and show the real error there, where it can be
       * retried - throwing here would take down the whole page instead.
       */
      const connection = Object.values((result.data ?? {}) as Record<string, unknown>)[0];

      return (
        connection ?? {
          totalCount: 0,
          pageInfo: { hasNextPage: false, endCursor: null },
          edges: []
        }
      );
    }
  });
}

/**
 * Loads one record on the server, so the detail page paints with its fields.
 *
 * The query key must match `RecordDetail`'s exactly - `[key, 'detail', id]` -
 * or the client refetches on mount and this is wasted work that nothing reports.
 */
export async function prefetchRecord(
  queryClient: QueryClient,
  descriptor: ObjectDescriptor,
  id: string
): Promise<void> {
  if (!descriptor.detail) return;

  const accessToken = await getAccessToken();
  if (!accessToken) return;

  const detail = descriptor.detail;

  await queryClient.prefetchQuery({
    queryKey: [descriptor.key, 'detail', id],
    queryFn: async () => {
      const result = await executeAdminDynamic(detail, { id }, { accessToken });
      return result.data ?? {};
    }
  });
}

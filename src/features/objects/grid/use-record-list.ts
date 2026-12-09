'use client';

import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import * as React from 'react';

import type { ObjectDescriptor } from '@/features/objects/descriptor';
import { gqlRequestDynamic } from '@/lib/gql/client';

export interface SortSpec {
  field: string;
  direction: 'ASC' | 'DESC';
}

export interface ListParams {
  filter?: Record<string, unknown>;
  sort?: SortSpec[];
  pageSize?: number;
}

export interface RecordRow {
  id: string;
  [key: string]: unknown;
}

interface Connection {
  totalCount: number;
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  edges: { cursor: string; node: RecordRow }[];
}

/**
 * The rows for one object, paginated the way the API actually paginates.
 *
 * The admin endpoint is cursor-only — there is no `offset` argument anywhere —
 * so numbered pages are not merely unfashionable here, they are impossible. This
 * loads forward with `after`/`first` and appends, which is why the starter's
 * `use-data-table` (page numbers via nuqs) could not be reused.
 *
 * `totalCount` is free: the resolver counts with a window function in the same
 * query, so showing "53 records" costs no extra round trip.
 */
export function useRecordList(descriptor: ObjectDescriptor, params: ListParams = {}) {
  const pageSize = params.pageSize ?? 50;
  const key = [descriptor.key, 'list', params.filter ?? null, params.sort ?? null, pageSize];

  const cursor = useInfiniteQuery({
    queryKey: key,
    enabled: descriptor.mode === 'cursor',
    initialPageParam: null as string | null,
    queryFn: async ({ pageParam }) => {
      const data = await gqlRequestDynamic(descriptor.list, {
        first: pageSize,
        after: pageParam,
        filter: params.filter,
        sort: params.sort
      });

      return firstConnection(data);
    },
    getNextPageParam: (last) => (last.pageInfo.hasNextPage ? last.pageInfo.endCursor : undefined)
  });

  /**
   * `units`, `sites`, `roles`, `specGroups` and `specOptions` take no arguments
   * at all — they return the whole array. They are small reference tables, so
   * that is reasonable; it just means sorting and filtering happen here rather
   * than in Postgres.
   */
  const simple = useQuery({
    queryKey: [descriptor.key, 'list', 'simple'],
    enabled: descriptor.mode === 'simple',
    queryFn: async () => {
      const data = await gqlRequestDynamic(descriptor.list);
      return firstArray(data);
    }
  });

  const rows = React.useMemo(() => {
    if (descriptor.mode === 'simple') {
      return sortLocally(simple.data ?? [], params.sort);
    }
    return (cursor.data?.pages ?? []).flatMap((page) => page.edges.map((edge) => edge.node));
  }, [descriptor.mode, simple.data, cursor.data, params.sort]);

  const totalCount =
    descriptor.mode === 'simple'
      ? (simple.data?.length ?? 0)
      : (cursor.data?.pages[0]?.totalCount ?? 0);

  return {
    rows,
    totalCount,
    isLoading: descriptor.mode === 'simple' ? simple.isLoading : cursor.isLoading,
    isError: descriptor.mode === 'simple' ? simple.isError : cursor.isError,
    error: (descriptor.mode === 'simple' ? simple.error : cursor.error) as Error | null,
    hasNextPage: descriptor.mode === 'cursor' && cursor.hasNextPage,
    isFetchingNextPage: cursor.isFetchingNextPage,
    fetchNextPage: cursor.fetchNextPage,
    queryKey: key
  };
}

/**
 * Pulls the connection out without knowing the query's field name.
 *
 * Every list document selects exactly one root field, but it is called `brands`
 * on one and `adminUsers` on the next. Reading the single value avoids threading
 * the field name through every descriptor for no benefit.
 */
function firstConnection(data: unknown): Connection {
  const value = Object.values(data as Record<string, unknown>)[0];
  return (value ?? {
    totalCount: 0,
    pageInfo: { hasNextPage: false, endCursor: null },
    edges: []
  }) as Connection;
}

function firstArray(data: unknown): RecordRow[] {
  const value = Object.values(data as Record<string, unknown>)[0];
  return Array.isArray(value) ? (value as RecordRow[]) : [];
}

/** Client-side sort for `simple` objects. Locale-aware, so "Ö" files where a reader expects. */
function sortLocally(rows: RecordRow[], sort: SortSpec[] | undefined): RecordRow[] {
  const first = sort?.[0];
  if (!first) return rows;

  const factor = first.direction === 'DESC' ? -1 : 1;

  return rows.toSorted((a, b) => {
    const left = a[first.field];
    const right = b[first.field];

    if (left == null && right == null) return 0;
    if (left == null) return 1; // nulls last, matching the API's default
    if (right == null) return -1;

    if (typeof left === 'number' && typeof right === 'number') return (left - right) * factor;

    return String(left).localeCompare(String(right), undefined, { numeric: true }) * factor;
  });
}

'use client';

import * as React from 'react';
import Link from 'next/link';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import { useSession } from '@/features/auth/session-context';
import type { ObjectDescriptor } from '@/features/objects/descriptor';
import { routeForRecord } from '@/features/objects/routes';
import { canDo } from '@/lib/permissions';
import { cn } from '@/lib/utils';
import { RecordCell } from './record-cell';
import { useRecordList, type ListParams, type SortSpec } from './use-record-list';
import { useRecordUpdate } from './use-record-update';
import { useRecordActions } from './use-record-actions';

/**
 * The record grid.
 *
 * Dense by design: 32px rows, hairline separators, no zebra striping. The point
 * is to fit a working number of records on a laptop screen and to make a cell
 * feel like something you can type into, which is the whole difference between a
 * workspace and a report.
 *
 * Editing is offered only where it genuinely exists — the object needs an
 * `update` mutation AND the user needs `<key>.update`. `unit` and `role` have no
 * update mutation at all, so their cells are simply not editable rather than
 * failing when clicked.
 */
export function RecordGrid({
  descriptor,
  params,
  sort,
  onSortChange
}: {
  descriptor: ObjectDescriptor;
  params: ListParams;
  sort: SortSpec[];
  onSortChange: (sort: SortSpec[]) => void;
}) {
  const user = useSession();
  const list = useRecordList(descriptor, { ...params, sort });
  const update = useRecordUpdate(descriptor, list.queryKey);
  const actions = useRecordActions(descriptor, list.queryKey);

  const canEdit = Boolean(descriptor.mutations.update) && canDo(user, descriptor.key, 'update');
  const canDelete = actions.can.remove && canDo(user, descriptor.key, 'delete');
  const canRestore = actions.can.restore && canDo(user, descriptor.key, 'update');
  const columns = descriptor.fields.filter((field) => field.visible !== false);

  const [selected, setSelected] = React.useState<Set<string>>(new Set());

  const toggleRow = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const sentinel = React.useRef<HTMLDivElement>(null);
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = list;

  /**
   * Load the next page when the bottom comes into view.
   *
   * An observer rather than a scroll handler: it fires once per intersection
   * instead of on every frame of scrolling, and it keeps working when the list
   * is short enough that the sentinel is visible without scrolling at all.
   */
  React.useEffect(() => {
    const node = sentinel.current;
    if (!node || !hasNextPage) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && !isFetchingNextPage) {
        void fetchNextPage();
      }
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (list.isError) {
    return (
      <EmptyState
        title='Could not load these records'
        body={list.error?.message ?? 'The catalog API did not answer.'}
      />
    );
  }

  if (list.isLoading) return <GridSkeleton columns={columns.length} />;

  if (list.rows.length === 0) {
    return (
      <EmptyState
        title={`No ${descriptor.key.replace(/_/g, ' ')} records`}
        body={
          params.filter && Object.keys(params.filter).length > 0
            ? 'Nothing matches the current filters.'
            : 'Nothing here yet.'
        }
      />
    );
  }

  const toggleSort = (fieldKey: string) => {
    if (!descriptor.sortable.includes(fieldKey)) return;

    const current = sort[0];
    if (current?.field !== fieldKey) return onSortChange([{ field: fieldKey, direction: 'ASC' }]);
    if (current.direction === 'ASC') return onSortChange([{ field: fieldKey, direction: 'DESC' }]);
    onSortChange([]);
  };

  return (
    <div className='flex min-h-0 flex-1 flex-col'>
      <div className='min-h-0 flex-1 overflow-auto'>
        <table className='w-full border-separate border-spacing-0 text-left'>
          <thead className='sticky top-0 z-10'>
            <tr>
              {canDelete ? (
                <th scope='col' className='bg-background w-8 border-b px-2'>
                  <Checkbox
                    aria-label='Select all loaded records'
                    checked={selected.size > 0 && selected.size === list.rows.length}
                    onCheckedChange={(checked) =>
                      setSelected(
                        checked ? new Set(list.rows.map((row) => row.id)) : new Set<string>()
                      )
                    }
                  />
                </th>
              ) : null}
              {columns.map((field) => {
                const sortable = descriptor.sortable.includes(field.key);
                const active = sort[0]?.field === field.key;

                return (
                  <th
                    key={field.key}
                    scope='col'
                    style={field.width ? { width: field.width } : undefined}
                    className='bg-background text-muted-foreground border-b px-2 py-0 text-xs font-medium'
                  >
                    <button
                      type='button'
                      disabled={!sortable}
                      onClick={() => toggleSort(field.key)}
                      className={cn(
                        'flex h-8 w-full items-center gap-1',
                        sortable ? 'hover:text-foreground' : 'cursor-default'
                      )}
                      /* Sorting is server-side and allow-listed; a column the
                         resolver does not accept is not offered at all. */
                      title={sortable ? `Sort by ${field.label}` : `${field.label} is not sortable`}
                      aria-label={sortable ? `Sort by ${field.label}` : field.label}
                    >
                      <span className='truncate'>{field.label}</span>
                      {active ? (
                        sort[0]?.direction === 'ASC' ? (
                          <Icons.chevronUp className='size-3' />
                        ) : (
                          <Icons.chevronDown className='size-3' />
                        )
                      ) : null}
                    </button>
                  </th>
                );
              })}
              <th scope='col' className='bg-background w-10 border-b'>
                <span className='sr-only'>Open</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {list.rows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  'group h-8',
                  selected.has(row.id) ? 'bg-accent/60' : 'hover:bg-accent/40',
                  row.deletedAt ? 'opacity-50' : undefined
                )}
              >
                {canDelete ? (
                  <td className='border-b px-2'>
                    <Checkbox
                      aria-label='Select record'
                      checked={selected.has(row.id)}
                      onCheckedChange={() => toggleRow(row.id)}
                    />
                  </td>
                ) : null}
                {columns.map((field) => (
                  <td key={field.key} className='h-8 max-w-0 border-b p-0'>
                    <RecordCell
                      field={field}
                      value={row[field.key]}
                      editable={canEdit && Boolean(field.editable)}
                      onCommit={(value) => update.mutate({ id: row.id, key: field.key, value })}
                    />
                  </td>
                ))}
                <td className='border-b p-0'>
                  <div className='flex items-center justify-end gap-0.5 pr-1'>
                    {row.deletedAt && canRestore ? (
                      <Button
                        variant='ghost'
                        size='sm'
                        className='h-6 text-xs'
                        onClick={() => actions.restore.mutate(row.id)}
                        disabled={actions.restore.isPending}
                      >
                        Restore
                      </Button>
                    ) : null}
                    <Link
                      href={routeForRecord(descriptor.key, row.id)}
                      className='text-muted-foreground hover:text-foreground inline-flex size-8 items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                      aria-label='Open record'
                    >
                      <Icons.chevronRight className='size-4' />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div ref={sentinel} className='h-8' />

        {list.isFetchingNextPage ? (
          <div className='text-muted-foreground py-3 text-center text-xs'>Loading more…</div>
        ) : null}
      </div>

      {selected.size > 0 ? (
        <div className='bg-accent flex items-center gap-3 border-t px-3 py-1.5 text-xs'>
          <span className='font-medium'>{selected.size} selected</span>
          <Button
            variant='ghost'
            size='sm'
            className='h-6 text-xs'
            onClick={() => setSelected(new Set())}
          >
            Clear
          </Button>
          <Button
            variant='ghost'
            size='sm'
            className='text-destructive ml-auto h-6 text-xs'
            disabled={actions.bulkDelete.isPending || actions.remove.isPending}
            onClick={() => {
              const ids = [...selected];
              setSelected(new Set());

              // Bulk where the API offers it, one at a time otherwise: several
              // objects have `deleteX` but no `bulkDeleteX`, and nobody using
              // the panel should have to know which.
              if (actions.can.bulkDelete) actions.bulkDelete.mutate(ids);
              else for (const id of ids) actions.remove.mutate(id);
            }}
          >
            Delete {selected.size}
          </Button>
        </div>
      ) : null}

      <div className='text-muted-foreground flex items-center justify-between border-t px-3 py-1.5 text-xs'>
        <span>
          {list.rows.length} of {list.totalCount} {list.totalCount === 1 ? 'record' : 'records'}
        </span>
        {hasNextPage ? (
          <Button
            variant='ghost'
            size='sm'
            className='h-6 text-xs'
            onClick={() => void fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            Load more
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function GridSkeleton({ columns }: { columns: number }) {
  return (
    <div className='flex-1 p-3'>
      {Array.from({ length: 12 }).map((_, row) => (
        <div key={row} className='flex h-8 items-center gap-3 border-b'>
          {Array.from({ length: columns }).map((__, column) => (
            <Skeleton key={column} className='h-3 flex-1' />
          ))}
        </div>
      ))}
    </div>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className='flex flex-1 flex-col items-center justify-center gap-1 p-12 text-center'>
      <p className='text-sm font-medium'>{title}</p>
      <p className='text-muted-foreground text-sm'>{body}</p>
    </div>
  );
}

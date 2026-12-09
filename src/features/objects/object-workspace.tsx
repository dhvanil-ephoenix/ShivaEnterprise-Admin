'use client';

import * as React from 'react';
import { parseAsBoolean, parseAsString, useQueryState } from 'nuqs';
import { useQueryClient } from '@tanstack/react-query';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import { useSession } from '@/features/auth/session-context';
import { descriptorFor } from '@/features/objects/descriptors';
import { resolveSort, toSortParam } from '@/features/objects/sort';
import { canDo } from '@/lib/permissions';
import { cn } from '@/lib/utils';
import { RecordGrid } from './grid/record-grid';
import { RecordCreateDialog } from './grid/record-create-dialog';
import { useRecordActions } from './grid/use-record-actions';
import type { SortSpec } from './grid/use-record-list';

/**
 * One object's list view: the toolbar, and the grid below it.
 *
 * Search, sort and the deleted toggle all live in the URL rather than in
 * component state, so a filtered view is a link someone can send to a colleague,
 * and Back returns to the list they were looking at rather than to its
 * unfiltered form. It is also what lets the server prefetch exactly the page the
 * client is about to ask for.
 *
 * IT TAKES AN `objectKey`, NOT A DESCRIPTOR, and that is load-bearing. A
 * descriptor holds `TypedDocumentString` objects; those extend `String`, so
 * handing one from a Server Component to this client component makes React
 * serialise every document into its characters and the API then receives
 * `,q,u,e,r,y,...`. A string crosses the boundary intact, and the descriptor is
 * looked up here, on the client, from the module both sides already import.
 */
export function ObjectWorkspace({ objectKey, title }: { objectKey: string; title: string }) {
  const descriptor = descriptorFor(objectKey);
  const user = useSession();
  const queryClient = useQueryClient();

  const [search, setSearch] = useQueryState('q', parseAsString.withDefault(''));
  const [sortParam, setSortParam] = useQueryState('sort', parseAsString.withDefault(''));
  const [showDeleted, setShowDeleted] = useQueryState('deleted', parseAsBoolean.withDefault(false));

  const [draft, setDraft] = React.useState(search);
  const [creating, setCreating] = React.useState(false);

  /**
   * The field updates immediately, the URL on a delay. Writing to the URL per
   * keystroke would push a history entry per character and refetch on each one.
   */
  const pushSearch = useDebouncedCallback((value: string) => {
    void setSearch(value || null);
  }, 300);

  /** The same helper the server prefetch uses, so the query keys match. */
  const sort = React.useMemo<SortSpec[]>(
    () => (descriptor ? resolveSort(descriptor, sortParam) : []),
    [sortParam, descriptor]
  );

  const filter = React.useMemo(() => {
    const next: Record<string, unknown> = {};
    if (search) next.search = search;

    /**
     * "Deleted" is a filter, not a separate screen. Every read excludes
     * soft-deleted rows unless asked; `includeDeleted` is the ask, and the grid
     * then shows them dimmed with a Restore action.
     */
    if (showDeleted && descriptor?.softDelete) next.includeDeleted = true;

    return Object.keys(next).length > 0 ? next : undefined;
  }, [search, showDeleted, descriptor]);

  const listQueryKey = [objectKey, 'list', filter ?? null, sort, 50];
  const actions = useRecordActions(descriptor, listQueryKey);
  const canCreate = Boolean(descriptor) && actions.can.create && canDo(user, objectKey, 'create');

  /**
   * Registered in `catalog_object` but with no descriptor here yet. Saying so
   * beats an empty grid: the gap is in this app, not in the URL.
   */
  if (!descriptor) {
    return (
      <div className='flex flex-1 flex-col items-center justify-center gap-1.5 p-12 text-center'>
        <p className='text-sm font-medium'>{title} is not built yet</p>
        <p className='text-muted-foreground max-w-md text-sm'>
          Add a descriptor in src/features/objects/descriptors/ to make this screen work.
        </p>
      </div>
    );
  }

  return (
    <div className='flex min-h-0 flex-1 flex-col'>
      <div className='flex h-12 shrink-0 items-center gap-2 border-b px-3'>
        <h1 className='text-lg font-semibold tracking-tight'>{title}</h1>

        <div className='relative ml-auto w-56'>
          <Icons.search className='text-muted-foreground pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2' />
          <Input
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              pushSearch(event.target.value);
            }}
            placeholder='Search'
            className='h-7 pl-7'
            aria-label={`Search ${title}`}
          />
        </div>

        {descriptor.softDelete ? (
          <Button
            variant='ghost'
            size='sm'
            className={cn('h-7 text-xs', showDeleted && 'bg-accent')}
            aria-pressed={showDeleted}
            onClick={() => void setShowDeleted(showDeleted ? null : true)}
          >
            {showDeleted ? 'Hide deleted' : 'Show deleted'}
          </Button>
        ) : null}

        {canCreate ? (
          <Button size='sm' className='h-7 text-xs' onClick={() => setCreating(true)}>
            New
          </Button>
        ) : null}
      </div>

      <RecordGrid
        descriptor={descriptor}
        params={{ filter }}
        sort={sort}
        onSortChange={(next) => void setSortParam(toSortParam(next))}
      />

      {canCreate ? (
        <RecordCreateDialog
          descriptor={descriptor}
          open={creating}
          isPending={actions.create.isPending}
          onOpenChange={setCreating}
          onSubmit={(input) =>
            actions.create.mutate(input, {
              onSuccess: () => {
                setCreating(false);
                void queryClient.invalidateQueries({ queryKey: [descriptor.key] });
              }
            })
          }
        />
      ) : null}
    </div>
  );
}

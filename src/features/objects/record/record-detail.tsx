'use client';

import * as React from 'react';
import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { CatalogIcon } from '@/components/catalog-icon';
import { Icons } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useSession } from '@/features/auth/session-context';
import { descriptorFor } from '@/features/objects/descriptors';
import { RecordCell } from '@/features/objects/grid/record-cell';
import { useRecordUpdate } from '@/features/objects/grid/use-record-update';
import { useCatalogObjects } from '@/features/objects/use-catalog-objects';
import { routeForObject } from '@/features/objects/routes';
import { gqlRequestDynamic } from '@/lib/gql/client';
import { canDo } from '@/lib/permissions';
import { RecordNotes } from './record-notes';
import { RecordTimeline } from './record-timeline';
import { RecordVersions } from './record-versions';

/**
 * One record: its fields on the left, its history on the right.
 *
 * The fields use the same cell editors as the grid, so a value edits identically
 * whether you meet it in a table or on its own page — one behaviour to learn,
 * and one component to keep correct.
 *
 * The right column is where the workspace layer earns its place: notes, the
 * audit timeline and version history are all generic over `catalog_object`, so
 * every object gets them without writing anything per object.
 *
 * Takes an `objectKey`, not a descriptor - see the note on `ObjectWorkspace`.
 * Descriptors hold `TypedDocumentString` objects and cannot survive the RSC
 * boundary intact.
 */
export function RecordDetail({
  objectKey,
  id,
  label
}: {
  objectKey: string;
  id: string;
  label: string;
}) {
  const descriptor = descriptorFor(objectKey);
  const user = useSession();
  const queryClient = useQueryClient();
  const { byKey } = useCatalogObjects();
  const queryKey = [objectKey, 'detail', id];

  const record = useQuery({
    queryKey,
    queryFn: () => {
      const detail = descriptor?.detail;
      if (!detail) throw new Error(`${objectKey} has no detail query.`);
      return gqlRequestDynamic<Record<string, unknown>>(detail, { id });
    },
    enabled: Boolean(descriptor?.detail)
  });

  const update = useRecordUpdate(descriptor, queryKey);
  const canEdit = Boolean(descriptor?.mutations.update) && canDo(user, objectKey, 'update');

  const row = React.useMemo(() => {
    const data = record.data;
    if (!data) return undefined;
    return Object.values(data)[0] as Record<string, unknown> | null;
  }, [record.data]);

  if (record.isLoading) return <DetailSkeleton />;

  if (record.isError || !row) {
    return (
      <div className='flex flex-1 flex-col items-center justify-center gap-1.5 p-12 text-center'>
        <p className='text-sm font-medium'>Record not found</p>
        <p className='text-muted-foreground text-sm'>
          It may have been deleted. {record.error?.message ?? ''}
        </p>
      </div>
    );
  }

  const title = String(row[descriptor?.titleField ?? 'name'] ?? 'Untitled');
  const object = byKey.get(objectKey);
  const isDeleted = Boolean(row.deletedAt);

  return (
    <div className='flex min-h-0 flex-1 flex-col'>
      <div className='flex h-12 shrink-0 items-center gap-2 border-b px-3'>
        <Link
          href={routeForObject(objectKey)}
          className='text-muted-foreground hover:text-foreground inline-flex size-7 items-center justify-center rounded'
          aria-label={`Back to ${object?.labelPlural ?? label}`}
        >
          <Icons.chevronLeft className='size-4' />
        </Link>

        <CatalogIcon name={object?.icon} className='text-muted-foreground size-4' />
        <h1 className='truncate text-lg font-semibold tracking-tight'>{title}</h1>

        {isDeleted ? (
          <span className='border-destructive/30 text-destructive rounded border px-1.5 py-0.5 text-xs'>
            Deleted
          </span>
        ) : null}
      </div>

      <div className='grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px]'>
        <div className='min-h-0 overflow-auto border-r'>
          <dl className='divide-y'>
            {(descriptor?.fields ?? []).map((field) => (
              <div key={field.key} className='grid grid-cols-[160px_minmax(0,1fr)] items-stretch'>
                <dt className='text-muted-foreground flex items-center px-3 py-0 text-xs'>
                  {field.label}
                </dt>
                <dd className='h-8 min-w-0'>
                  <RecordCell
                    field={field}
                    value={row[field.key]}
                    editable={canEdit && Boolean(field.editable)}
                    onCommit={(value) => {
                      update.mutate(
                        { id, key: field.key, value },
                        {
                          // The timeline is the point of the record page, so it
                          // must reflect an edit made right beside it.
                          onSuccess: () => {
                            void queryClient.invalidateQueries({
                              queryKey: ['auditTrail', objectKey, id]
                            });
                            void queryClient.invalidateQueries({
                              queryKey: ['revisions', objectKey, id]
                            });
                          }
                        }
                      );
                    }}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className='min-h-0 overflow-auto'>
          <Tabs defaultValue='timeline' className='gap-0'>
            <TabsList className='h-9 w-full justify-start rounded-none border-b bg-transparent px-2'>
              <TabsTrigger value='timeline' className='text-xs'>
                Timeline
              </TabsTrigger>
              <TabsTrigger value='notes' className='text-xs'>
                Notes
              </TabsTrigger>
              <TabsTrigger value='versions' className='text-xs'>
                Versions
              </TabsTrigger>
            </TabsList>

            <TabsContent value='timeline'>
              <RecordTimeline objectKey={objectKey} entityId={id} />
            </TabsContent>
            <TabsContent value='notes'>
              <RecordNotes objectKey={objectKey} entityId={id} />
            </TabsContent>
            <TabsContent value='versions'>
              <RecordVersions objectKey={objectKey} entityId={id} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className='grid flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px]'>
      <div className='space-y-2 border-r p-3'>
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className='h-8 w-full' />
        ))}
      </div>
      <div className='space-y-3 p-4'>
        <Skeleton className='h-8 w-full' />
        <Skeleton className='h-8 w-full' />
      </div>
    </div>
  );
}

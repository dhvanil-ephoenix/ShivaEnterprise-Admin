import { notFound } from 'next/navigation';
import { HydrationBoundary, dehydrate } from '@tanstack/react-query';

import { descriptorFor } from '@/features/objects/descriptors';
import { ObjectWorkspace } from '@/features/objects/object-workspace';
import { prefetchRecordList } from '@/features/objects/prefetch';
import { CatalogObjectsDocument } from '@/features/objects/queries/catalog.queries';
import { resolveSort } from '@/features/objects/sort';
import { getCurrentUser } from '@/lib/auth/current-user';
import { getAccessToken } from '@/lib/auth/token';
import { executeAdmin } from '@/lib/gql/execute';
import { canDo } from '@/lib/permissions';
import { getQueryClient } from '@/lib/query-client';

/**
 * The whole of a list page, so every route that shows one is three lines.
 *
 * `/objects/[objectKey]`, `/taxonomy`, `/specs`, `/media`, `/enquiries` and the
 * five Settings screens all render exactly this. Having one copy is what keeps
 * permissions, prefetching and the empty states from drifting apart across ten
 * pages - and it is why the sort is resolved here with the same helper the
 * client uses, so the prefetch is actually the query the client asks for.
 */
export async function renderObjectPage({
  objectKey,
  searchParams,
  note
}: {
  objectKey: string;
  searchParams: Record<string, string | string[] | undefined>;
  /** Shown above the grid where a richer screen is still to be built. */
  note?: string;
}) {
  const [user, accessToken] = await Promise.all([getCurrentUser(), getAccessToken()]);

  const registry = await executeAdmin(CatalogObjectsDocument, undefined, {
    accessToken: accessToken ?? undefined
  });

  const object = registry.data?.catalogObjects.find((entry) => entry.key === objectKey);
  if (!object) notFound();

  /**
   * The server refuses the query anyway; this only replaces an empty grid and a
   * permission error with a plain explanation.
   */
  if (user && !canDo(user, objectKey, 'read')) {
    return (
      <Notice
        title={`You do not have access to ${object.labelPlural.toLowerCase()}`}
        body={`This needs the ${objectKey}.read permission. Ask a super admin if you need it.`}
      />
    );
  }

  const descriptor = descriptorFor(objectKey);

  if (!descriptor) {
    return (
      <Notice
        title={`${object.labelPlural} is not built yet`}
        body={`${object.tableName} is registered in the catalog, but this screen has not been written. Add a descriptor in src/features/objects/descriptors/.`}
      />
    );
  }

  const search = typeof searchParams.q === 'string' ? searchParams.q : undefined;
  const showDeleted = searchParams.deleted === 'true';

  const sort = resolveSort(
    descriptor,
    typeof searchParams.sort === 'string' ? searchParams.sort : undefined
  );

  const filter: Record<string, unknown> = {};
  if (search) filter.search = search;
  if (showDeleted && descriptor.softDelete) filter.includeDeleted = true;

  const queryClient = getQueryClient();
  await prefetchRecordList(queryClient, descriptor, {
    filter: Object.keys(filter).length > 0 ? filter : undefined,
    sort
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className='flex min-h-0 flex-1 flex-col'>
        {note ? (
          <p className='text-muted-foreground bg-muted/50 border-b px-3 py-1.5 text-xs'>{note}</p>
        ) : null}

        {/* objectKey, never the descriptor: it holds TypedDocumentString
            objects, which do not survive the RSC boundary intact. */}
        <ObjectWorkspace objectKey={objectKey} title={object.labelPlural} />
      </div>
    </HydrationBoundary>
  );
}

function Notice({ title, body }: { title: string; body: string }) {
  return (
    <div className='flex flex-1 flex-col items-center justify-center gap-1.5 p-12 text-center'>
      <p className='text-sm font-medium'>{title}</p>
      <p className='text-muted-foreground max-w-md text-sm'>{body}</p>
    </div>
  );
}

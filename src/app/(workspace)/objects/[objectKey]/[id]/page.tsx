import { notFound } from 'next/navigation';
import { HydrationBoundary, dehydrate } from '@tanstack/react-query';

import { descriptorFor } from '@/features/objects/descriptors';
import { RecordDetail } from '@/features/objects/record/record-detail';
import { CatalogObjectsDocument } from '@/features/objects/queries/catalog.queries';
import { getCurrentUser } from '@/lib/auth/current-user';
import { getAccessToken } from '@/lib/auth/token';
import { executeAdmin } from '@/lib/gql/execute';
import { canDo } from '@/lib/permissions';
import { getQueryClient } from '@/lib/query-client';
import { prefetchRecord } from '@/features/objects/prefetch';

export async function generateMetadata({
  params
}: {
  params: Promise<{ objectKey: string; id: string }>;
}) {
  const { objectKey } = await params;
  return { title: objectKey.replace(/_/g, ' ') };
}

/** One record of any object, with its notes, timeline and versions. */
export default async function RecordPage({
  params
}: {
  params: Promise<{ objectKey: string; id: string }>;
}) {
  const { objectKey, id } = await params;

  const [user, accessToken] = await Promise.all([getCurrentUser(), getAccessToken()]);

  const registry = await executeAdmin(CatalogObjectsDocument, undefined, {
    accessToken: accessToken ?? undefined
  });

  const object = registry.data?.catalogObjects.find((entry) => entry.key === objectKey);
  if (!object) notFound();

  if (user && !canDo(user, objectKey, 'read')) {
    return (
      <Notice
        title={`You do not have access to ${object.labelPlural.toLowerCase()}`}
        body={`This needs the ${objectKey}.read permission.`}
      />
    );
  }

  const descriptor = descriptorFor(objectKey);

  /**
   * `detail` is optional on a descriptor - some objects are only ever seen in a
   * list. Saying so beats a page that loads forever waiting for a query that was
   * never declared.
   */
  if (!descriptor?.detail) {
    return (
      <Notice
        title={`${object.label} records do not have a detail page`}
        body='This object is listed but has no single-record view yet.'
      />
    );
  }

  const queryClient = getQueryClient();
  await prefetchRecord(queryClient, descriptor, id);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* objectKey, not the descriptor - it cannot cross this boundary intact. */}
      <RecordDetail objectKey={objectKey} id={id} label={object.label} />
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

'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  RestoreRevisionDocument,
  RevisionsDocument
} from '@/features/objects/queries/workspace.queries';
import { useSession } from '@/features/auth/session-context';
import { GraphQLRequestError, gqlRequest } from '@/lib/gql/client';
import { canDo } from '@/lib/permissions';

/**
 * Point-in-time snapshots, and the way back to one.
 *
 * Restoring is NOT destructive - the restore itself writes a new revision, so
 * whatever is being replaced remains recoverable. That is unusual enough that
 * the UI says so, because "restore" normally means losing the current state.
 */
export function RecordVersions({ objectKey, entityId }: { objectKey: string; entityId: string }) {
  const user = useSession();
  const queryClient = useQueryClient();
  const queryKey = ['revisions', objectKey, entityId];

  const revisions = useQuery({
    queryKey,
    queryFn: () => gqlRequest(RevisionsDocument, { objectKey, entityId, limit: 50 })
  });

  const restore = useMutation({
    mutationFn: (revisionId: string) =>
      gqlRequest(RestoreRevisionDocument, { objectKey, revisionId }),
    onSuccess: () => {
      toast.success('Restored. The previous state was kept as a new version.');
      void queryClient.invalidateQueries({ queryKey });
      void queryClient.invalidateQueries({ queryKey: [objectKey] });
      void queryClient.invalidateQueries({ queryKey: ['auditTrail', objectKey, entityId] });
    },
    onError: (error) => {
      toast.error(error instanceof GraphQLRequestError ? error.message : 'Could not restore.');
    }
  });

  const canRestore = canDo(user, objectKey, 'update');

  if (revisions.isLoading) {
    return (
      <div className='space-y-3 p-4'>
        <Skeleton className='h-8 w-full' />
        <Skeleton className='h-8 w-full' />
      </div>
    );
  }

  const entries = revisions.data?.revisions ?? [];

  if (entries.length === 0) {
    return (
      <p className='text-muted-foreground p-4 text-sm'>
        No versions yet. One is written each time the record is saved.
      </p>
    );
  }

  return (
    <ul className='divide-y'>
      {entries.map((revision, index) => (
        <li key={revision.id} className='group flex items-center justify-between gap-3 px-4 py-2.5'>
          <div className='min-w-0'>
            <div className='flex items-baseline gap-2'>
              <span className='text-sm font-medium'>Version {revision.revisionNo}</span>
              {index === 0 ? <span className='text-muted-foreground text-xs'>current</span> : null}
            </div>
            <p className='text-muted-foreground text-xs'>
              {new Date(revision.createdAt).toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
              {revision.changeNote ? ` · ${revision.changeNote}` : ''}
            </p>
          </div>

          {canRestore && index > 0 ? (
            <Button
              variant='ghost'
              size='sm'
              className='h-7 shrink-0 text-xs opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
              disabled={restore.isPending}
              onClick={() => restore.mutate(revision.id)}
            >
              Restore
            </Button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

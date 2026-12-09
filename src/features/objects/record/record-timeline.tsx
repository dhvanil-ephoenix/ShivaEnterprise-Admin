'use client';

import { useQuery } from '@tanstack/react-query';

import { Skeleton } from '@/components/ui/skeleton';
import { AuditTrailDocument } from '@/features/objects/queries/workspace.queries';
import { gqlRequest } from '@/lib/gql/client';

/**
 * What has happened to this record, from the audit trail.
 *
 * The entries are written by a database trigger, not by the services, so this
 * shows changes made from anywhere - the panel, the CLI, a migration. An entry
 * with no actor is therefore not a bug: it is a write that did not come from a
 * signed-in request, which the workbook import is. Labelling those honestly is
 * more useful than hiding them.
 */
export function RecordTimeline({ objectKey, entityId }: { objectKey: string; entityId: string }) {
  const query = useQuery({
    queryKey: ['auditTrail', objectKey, entityId],
    queryFn: () => gqlRequest(AuditTrailDocument, { filter: { objectKey, entityId, limit: 50 } })
  });

  if (query.isLoading) {
    return (
      <div className='space-y-3 p-4'>
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className='h-8 w-full' />
        ))}
      </div>
    );
  }

  const entries = query.data?.auditTrail ?? [];

  if (entries.length === 0) {
    return <p className='text-muted-foreground p-4 text-sm'>No changes recorded yet.</p>;
  }

  return (
    <ol className='divide-y'>
      {entries.map((entry) => (
        <li key={entry.id} className='flex flex-col gap-0.5 px-4 py-2.5'>
          <div className='flex items-baseline justify-between gap-3'>
            <span className='text-sm'>
              <span className='font-medium'>{entry.actorLabel ?? 'System'}</span>{' '}
              <span className='text-muted-foreground'>{describe(entry.action)}</span>
            </span>
            <time className='text-muted-foreground shrink-0 text-xs' dateTime={entry.occurredAt}>
              {formatWhen(entry.occurredAt)}
            </time>
          </div>

          {entry.changedFields?.length ? (
            <p className='text-muted-foreground font-mono text-xs'>
              {entry.changedFields.join(', ')}
            </p>
          ) : null}

          {!entry.actorLabel ? (
            <p className='text-muted-foreground/70 text-xs'>
              Not from a signed-in session — an import or a direct database change.
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

function describe(action: string): string {
  if (action === 'insert') return 'created this record';
  if (action === 'update') return 'changed';
  if (action === 'delete') return 'deleted this record';
  return action;
}

/** Relative for the recent past, absolute once that stops being meaningful. */
function formatWhen(value: string): string {
  const then = new Date(value);
  const minutes = Math.round((Date.now() - then.getTime()) / 60000);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)}h ago`;

  return then.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

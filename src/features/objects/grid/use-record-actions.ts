'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ObjectDescriptor } from '@/features/objects/descriptor';
import { GraphQLRequestError, gqlRequestDynamic } from '@/lib/gql/client';

/**
 * Create, delete, restore and bulk delete for any object.
 *
 * Every one of these is optional. `unit` and `role` have no update or delete
 * mutation, `enquiry` has no create, `asset` is created by upload - so the hook
 * reports which actions are actually available and the UI renders only those.
 * Offering a button that cannot work is the failure mode this avoids.
 *
 * Deletes are SOFT everywhere in this API. "Delete" frees the record's slug and
 * code for reuse and takes it out of every list; the row is still there, and
 * Restore brings it back. The copy says so rather than implying it is gone.
 */
export function useRecordActions(
  /**
   * Optional because hooks cannot be called conditionally: a screen for an
   * object with no descriptor yet still has to call this before it can render
   * its "not built" message. Every action then reports itself unavailable.
   */
  descriptor: ObjectDescriptor | undefined,
  listQueryKey: unknown[]
) {
  const queryClient = useQueryClient();

  const refresh = () => {
    // The list key varies with filter and sort, so invalidate the object's whole
    // namespace: a delete affects every view of it, not just the current one.
    if (descriptor) void queryClient.invalidateQueries({ queryKey: [descriptor.key] });
    void queryClient.invalidateQueries({ queryKey: listQueryKey });
  };

  const create = useMutation({
    mutationFn: (input: Record<string, unknown>) =>
      gqlRequestDynamic(requireMutation(descriptor, 'create'), { input }),
    onSuccess: () => {
      toast.success('Created.');
      refresh();
    },
    onError: fail('Could not create that record.')
  });

  const remove = useMutation({
    mutationFn: (id: string) => gqlRequestDynamic(requireMutation(descriptor, 'remove'), { id }),
    onSuccess: () => {
      toast.success(
        descriptor?.softDelete ? 'Deleted. You can restore it from the Deleted view.' : 'Deleted.'
      );
      refresh();
    },
    onError: fail('Could not delete that record.')
  });

  const restore = useMutation({
    mutationFn: (id: string) => gqlRequestDynamic(requireMutation(descriptor, 'restore'), { id }),
    onSuccess: () => {
      toast.success('Restored.');
      refresh();
    },
    onError: fail('Could not restore that record.')
  });

  const bulkDelete = useMutation({
    mutationFn: (ids: string[]) =>
      gqlRequestDynamic(requireMutation(descriptor, 'bulkDelete'), { ids }),
    onSuccess: (result) => {
      /**
       * Bulk operations report per-row outcomes, and saying "197 succeeded"
       * without naming the three that did not leaves someone to find them by
       * hand. The backend returns the reasons; the toast passes the first along.
       */
      const outcome = (result as { bulkDeleteBrands?: BulkResult } | undefined) ?? {};
      const summary = Object.values(outcome)[0] as BulkResult | undefined;

      if (summary && summary.failed > 0) {
        toast.warning(
          `${summary.succeeded} deleted, ${summary.failed} could not be: ${
            summary.failures?.[0]?.reason ?? 'reason not given'
          }`
        );
      } else {
        toast.success(`${summary?.succeeded ?? 0} deleted.`);
      }

      refresh();
    },
    onError: fail('Could not delete those records.')
  });

  return {
    create,
    remove,
    restore,
    bulkDelete,
    /** What this object can actually do, from the mutations it declares. */
    can: {
      create: Boolean(descriptor?.mutations.create),
      remove: Boolean(descriptor?.mutations.remove),
      restore: Boolean(descriptor?.mutations.restore),
      bulkDelete: Boolean(descriptor?.mutations.bulkDelete)
    }
  };
}

/**
 * The document for one action, or a clear error.
 *
 * The UI only offers an action when `can.<action>` is true, so reaching this
 * without a document means the two disagreed - which is worth a named failure
 * rather than a non-null assertion that becomes "cannot read toString of
 * undefined" somewhere else.
 */
function requireMutation(
  descriptor: ObjectDescriptor | undefined,
  action: 'create' | 'remove' | 'restore' | 'bulkDelete'
) {
  const document = descriptor?.mutations[action];

  if (!document) {
    throw new Error(
      `${descriptor?.key ?? 'This object'} has no ${action} mutation. The API does not expose one.`
    );
  }

  return document;
}

/**
 * Reports the failure with the server's own words.
 *
 * The backend knows things this layer does not - that the code is already taken,
 * that the brand is not linked to the category, that a spec value failed its
 * type check - and it writes those for an administrator to act on. The fallback
 * is only for a transport failure, which has no message worth showing.
 */
function fail(fallback: string) {
  return (error: unknown) =>
    toast.error(error instanceof GraphQLRequestError ? error.message : fallback);
}

interface BulkResult {
  requested: number;
  succeeded: number;
  failed: number;
  failures?: { id: string; reason: string }[];
}

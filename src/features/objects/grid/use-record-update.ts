'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ObjectDescriptor } from '@/features/objects/descriptor';
import { GraphQLRequestError, gqlRequestDynamic } from '@/lib/gql/client';
import type { RecordRow } from './use-record-list';

interface UpdateArgs {
  id: string;
  /** Field key from the descriptor, and its new value. */
  key: string;
  value: unknown;
}

/**
 * Writes one edited cell, optimistically.
 *
 * The cell shows the new value immediately and rolls back if the server refuses
 * — which it regularly will, and for good reasons: a duplicate `code`, a spec
 * value that fails the type check, a brand not linked to the category. Those
 * messages are written for an administrator, so the toast shows the server's
 * words rather than "Update failed".
 *
 * The rollback restores the *whole* cached page rather than the single field:
 * an update can change more than what was typed (`updatedAt` always, and a
 * trigger may touch other columns), so patching one key back would leave the row
 * half-reverted.
 */
export function useRecordUpdate(
  /** Optional for the same reason as `useRecordActions`: hooks run unconditionally. */
  descriptor: ObjectDescriptor | undefined,
  queryKey: unknown[]
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, key, value }: UpdateArgs) => {
      if (!descriptor?.mutations.update) {
        throw new Error(`${descriptor?.key ?? 'This object'} has no update mutation.`);
      }

      const field = descriptor.fields.find((candidate) => candidate.key === key);

      return gqlRequestDynamic(descriptor.mutations.update, {
        id,
        input: { [field?.inputKey ?? key]: value }
      });
    },

    onMutate: async ({ id, key, value }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, (current: unknown) =>
        mapRows(current, (row) => (row.id === id ? { ...row, [key]: value } : row))
      );

      return { previous };
    },

    onError: (error, _variables, context) => {
      if (context?.previous !== undefined) {
        queryClient.setQueryData(queryKey, context.previous);
      }

      const message =
        error instanceof GraphQLRequestError ? error.message : 'Could not save that change.';

      toast.error(message);
    },

    /**
     * Refetch on success as well as on failure. The optimistic value is only
     * what was typed; the server may have normalised it, and `updatedAt` has
     * certainly moved. Settling from the server keeps the row honest.
     */
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey });
    }
  });
}

/**
 * Applies a row transform to either cache shape.
 *
 * `useInfiniteQuery` stores `{ pages: [{ edges: [{ node }] }] }` while the
 * simple mode stores a plain array. Handling both here keeps every caller from
 * caring which mode its object uses.
 */
function mapRows(current: unknown, transform: (row: RecordRow) => RecordRow): unknown {
  if (!current) return current;

  if (Array.isArray(current)) return current.map((row) => transform(row as RecordRow));

  const infinite = current as { pages?: { edges?: { node: RecordRow }[] }[] };

  if (!infinite.pages) return current;

  return {
    ...infinite,
    pages: infinite.pages.map((page) => ({
      ...page,
      edges: (page.edges ?? []).map((edge) => ({ ...edge, node: transform(edge.node) }))
    }))
  };
}

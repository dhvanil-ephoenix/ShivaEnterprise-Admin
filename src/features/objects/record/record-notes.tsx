'use client';

import * as React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import {
  AddRecordNoteDocument,
  DeleteRecordNoteDocument,
  RecordNotesDocument
} from '@/features/objects/queries/workspace.queries';
import { GraphQLRequestError, gqlRequest } from '@/lib/gql/client';

/** Notes on any record — the same component for every object. */
export function RecordNotes({ objectKey, entityId }: { objectKey: string; entityId: string }) {
  const queryClient = useQueryClient();
  const queryKey = ['recordNotes', objectKey, entityId];
  const [draft, setDraft] = React.useState('');

  const notes = useQuery({
    queryKey,
    queryFn: () => gqlRequest(RecordNotesDocument, { objectKey, entityId })
  });

  const add = useMutation({
    mutationFn: (body: string) => gqlRequest(AddRecordNoteDocument, { objectKey, entityId, body }),
    onSuccess: () => {
      setDraft('');
      void queryClient.invalidateQueries({ queryKey });
    },
    onError: (error) => {
      toast.error(error instanceof GraphQLRequestError ? error.message : 'Could not add the note.');
    }
  });

  const remove = useMutation({
    mutationFn: (id: string) => gqlRequest(DeleteRecordNoteDocument, { id }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey }),
    onError: (error) => {
      toast.error(
        error instanceof GraphQLRequestError ? error.message : 'Could not delete the note.'
      );
    }
  });

  return (
    <div className='flex flex-col'>
      <form
        className='space-y-2 border-b p-3'
        onSubmit={(event) => {
          event.preventDefault();
          if (draft.trim()) add.mutate(draft.trim());
        }}
      >
        <Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder='Add a note'
          rows={2}
          className='resize-none text-sm'
          onKeyDown={(event) => {
            // Ctrl/Cmd+Enter submits, so a note can be written without reaching
            // for the mouse; plain Enter stays a newline.
            if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
              event.preventDefault();
              if (draft.trim()) add.mutate(draft.trim());
            }
          }}
        />
        <div className='flex justify-end'>
          <Button type='submit' size='sm' className='h-7' disabled={!draft.trim() || add.isPending}>
            Add note
          </Button>
        </div>
      </form>

      {notes.isLoading ? (
        <div className='space-y-3 p-4'>
          <Skeleton className='h-10 w-full' />
          <Skeleton className='h-10 w-full' />
        </div>
      ) : (notes.data?.recordNotes.length ?? 0) === 0 ? (
        <p className='text-muted-foreground p-4 text-sm'>No notes yet.</p>
      ) : (
        <ul className='divide-y'>
          {notes.data?.recordNotes.map((note) => (
            <li key={note.id} className='group px-4 py-2.5'>
              <div className='flex items-baseline justify-between gap-3'>
                <span className='text-sm font-medium'>{note.authorName ?? 'Unknown'}</span>
                <div className='flex shrink-0 items-center gap-2'>
                  <time className='text-muted-foreground text-xs' dateTime={note.createdAt}>
                    {new Date(note.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short'
                    })}
                  </time>
                  <button
                    type='button'
                    onClick={() => remove.mutate(note.id)}
                    className='text-muted-foreground hover:text-destructive text-xs opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className='mt-0.5 text-sm whitespace-pre-wrap'>{note.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

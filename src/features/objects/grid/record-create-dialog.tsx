'use client';

import * as React from 'react';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { useAppForm } from '@/lib/form';
import type { FieldDescriptor, ObjectDescriptor } from '@/features/objects/descriptor';

/**
 * Creates a record, from the fields the descriptor marks as creatable.
 *
 * Unlike editing, creation IS a form: several values are required at once, the
 * server checks them together, and a half-filled record cannot be saved to be
 * finished later. So this is a proper validated form rather than a row of
 * inline cells.
 *
 * `code` is editable here and nowhere else. It is the key the importer matches
 * on, so it must be set deliberately at creation and never casually afterwards.
 */
export function RecordCreateDialog({
  descriptor,
  open,
  onOpenChange,
  onSubmit,
  isPending
}: {
  descriptor: ObjectDescriptor;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (input: Record<string, unknown>) => void;
  isPending: boolean;
}) {
  const fields = React.useMemo(() => creatableFields(descriptor), [descriptor]);

  const form = useAppForm({
    defaultValues: Object.fromEntries(fields.map((field) => [field.key, ''])) as Record<
      string,
      string
    >,
    validators: { onSubmit: schemaFor(fields) },
    onSubmit: ({ value }) => {
      // Empty strings are dropped rather than sent as "": an absent optional
      // field and an intentionally blank one are different to the API, and only
      // one of them is what an empty input means.
      const input = Object.fromEntries(
        Object.entries(value).filter(([, entry]) => String(entry).trim() !== '')
      );

      onSubmit(input);
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader>
          <DialogTitle>New {descriptor.key.replace(/_/g, ' ')}</DialogTitle>
          <DialogDescription>
            The code identifies this record permanently — the workbook importer matches on it.
          </DialogDescription>
        </DialogHeader>

        <form
          id='create-record'
          className='space-y-3'
          onSubmit={(event) => {
            event.preventDefault();
            void form.handleSubmit();
          }}
        >
          {fields.map((field) => (
            <form.AppField
              key={field.key}
              name={field.key}
              children={(bound) => (
                <bound.TextField
                  label={field.label}
                  type={field.type === 'number' ? 'number' : 'text'}
                  required={isRequired(field)}
                />
              )}
            />
          ))}
        </form>

        <DialogFooter>
          <Button variant='ghost' onClick={() => onOpenChange(false)} type='button'>
            Cancel
          </Button>
          <Button type='submit' form='create-record' disabled={isPending}>
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Which fields to ask for.
 *
 * Not everything on the record: `position`, dates and JSON are set by the system
 * or edited later, and asking for them at creation makes the form look like a
 * database table rather than a question.
 */
function creatableFields(descriptor: ObjectDescriptor): FieldDescriptor[] {
  return descriptor.fields.filter(
    (field) =>
      field.type !== 'position' &&
      field.type !== 'date' &&
      field.type !== 'json' &&
      field.key !== 'updatedAt' &&
      field.key !== 'createdAt' &&
      field.key !== 'deletedAt'
  );
}

/** `name` and `code` are what every create input in this API requires. */
function isRequired(field: FieldDescriptor): boolean {
  return field.key === 'name' || field.key === 'code';
}

function schemaFor(fields: FieldDescriptor[]) {
  return z.object(
    Object.fromEntries(
      fields.map((field) => [
        field.key,
        /**
         * Optional fields are `z.string()`, not `z.string().optional()`. The
         * form always holds a string - an untouched input is '' - so marking it
         * optional makes the schema's input type `string | undefined` and stops
         * matching the form's values. Empty means absent, and `onSubmit` drops
         * empties before they reach the API.
         */
        isRequired(field) ? z.string().min(1, { error: `${field.label} is required.` }) : z.string()
      ])
    )
  );
}

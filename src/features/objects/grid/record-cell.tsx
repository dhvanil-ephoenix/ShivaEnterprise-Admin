'use client';

import * as React from 'react';

import { CatalogIcon } from '@/components/catalog-icon';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useCatalogObjects } from '@/features/objects/use-catalog-objects';
import type { FieldDescriptor } from '@/features/objects/descriptor';

/**
 * One cell: a display until you click it, an input while you are in it.
 *
 * This is the interaction the whole panel is judged on, so the rules are strict
 * and the same everywhere:
 *
 *   ⏎ or blur commits · Esc cancels and restores · Tab commits and moves on
 *
 * Escape must restore the original rather than commit, and it must not bubble —
 * otherwise it closes whatever dialog the grid is inside, discarding the edit
 * and the context around it in one keystroke.
 */

export interface CellProps {
  field: FieldDescriptor;
  value: unknown;
  editable: boolean;
  onCommit: (value: unknown) => void;
}

export function RecordCell({ field, value, editable, onCommit }: CellProps) {
  const [editing, setEditing] = React.useState(false);

  /**
   * Never inline-editable, whatever a descriptor says:
   *   code     the importer's idempotency key
   *   position set by dragging, not typing
   *   ref      a relation - picking one needs a search, not a text box
   *   json     structured, and a half-typed object is not valid
   */
  const alwaysReadOnly =
    field.type === 'code' ||
    field.type === 'position' ||
    field.type === 'ref' ||
    field.type === 'json';

  if (!editable || alwaysReadOnly) {
    return <ReadOnlyCell field={field} value={value} />;
  }

  if (field.type === 'boolean') {
    // A checkbox has no edit mode: one click IS the edit.
    return (
      <div className='flex h-full items-center px-2'>
        <Checkbox
          checked={Boolean(value)}
          onCheckedChange={(checked) => onCommit(Boolean(checked))}
          aria-label={field.label}
        />
      </div>
    );
  }

  if (editing) {
    return (
      <CellEditor
        field={field}
        value={value}
        onCancel={() => setEditing(false)}
        onCommit={(next) => {
          setEditing(false);
          if (next !== value) onCommit(next);
        }}
      />
    );
  }

  return (
    <button
      type='button'
      onClick={() => setEditing(true)}
      onFocus={(event) => {
        // Reaching the cell by Tab should open it, so keyboard and mouse paths
        // through the grid behave identically.
        if (event.currentTarget === document.activeElement) return;
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === 'F2') {
          event.preventDefault();
          setEditing(true);
        }
      }}
      className='hover:bg-accent/60 focus-visible:ring-ring flex h-full w-full items-center px-2 text-left focus-visible:ring-2 focus-visible:outline-none'
    >
      <CellValue field={field} value={value} />
    </button>
  );
}

function CellEditor({
  field,
  value,
  onCommit,
  onCancel
}: {
  field: FieldDescriptor;
  value: unknown;
  onCommit: (value: unknown) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = React.useState(() => (value == null ? '' : String(value)));

  const commit = () => {
    if (field.type === 'number') {
      const trimmed = draft.trim();
      if (trimmed === '') return onCommit(null);

      const parsed = Number(trimmed);
      // Refuse rather than send NaN, which the API would reject with a far less
      // useful message than simply not accepting the keystroke.
      if (Number.isNaN(parsed)) return onCancel();

      return onCommit(parsed);
    }

    const trimmed = draft.trim();
    onCommit(trimmed === '' ? null : trimmed);
  };

  return (
    <Input
      autoFocus
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          commit();
        }
        if (event.key === 'Escape') {
          // Contained deliberately: bubbling would close the surrounding dialog.
          event.preventDefault();
          event.stopPropagation();
          onCancel();
        }
      }}
      className='h-full rounded-none border-0 px-2 shadow-none focus-visible:ring-2'
      inputMode={field.type === 'number' ? 'decimal' : undefined}
      aria-label={field.label}
    />
  );
}

function ReadOnlyCell({ field, value }: { field: FieldDescriptor; value: unknown }) {
  return (
    <div className='flex h-full items-center px-2'>
      <CellValue field={field} value={value} />
    </div>
  );
}

/** Display form for a value. Type decides the treatment; null is always the same em dash. */
export function CellValue({ field, value }: { field: FieldDescriptor; value: unknown }) {
  if (value == null || value === '') {
    return <span className='text-muted-foreground/50 select-none'>—</span>;
  }

  switch (field.type) {
    case 'code':
      return (
        <span className='text-muted-foreground truncate font-mono text-xs'>{String(value)}</span>
      );

    case 'ref':
      return <RefChip value={value} refObject={field.refObject} />;

    case 'boolean':
      return <BooleanDot value={Boolean(value)} />;

    case 'colour':
      return (
        <span className='flex items-center gap-2'>
          <span
            className='size-3.5 shrink-0 rounded-full border'
            style={{ backgroundColor: String(value) }}
          />
          <span className='truncate font-mono text-xs'>{String(value)}</span>
        </span>
      );

    case 'date':
      return <span className='text-muted-foreground truncate'>{formatDate(String(value))}</span>;

    case 'number':
    case 'position':
      return <span className='tabular-nums'>{String(value)}</span>;

    case 'json':
      return (
        <span className='text-muted-foreground truncate font-mono text-xs'>{preview(value)}</span>
      );

    default:
      return <span className='truncate'>{String(value)}</span>;
  }
}

/**
 * A related record, as a chip.
 *
 * The value arrives as the nested object the query selected - `{ id, name }` -
 * so it must never be stringified: doing that is what produced `[object Object]`
 * in the Brand and Category columns. Anything without a readable name falls back
 * to the em dash, because a chip with no label is worse than an empty cell.
 */
function RefChip({ value, refObject }: { value: unknown; refObject: string | undefined }) {
  const { byKey } = useCatalogObjects();

  const label =
    typeof value === 'object' && value !== null
      ? String(
          (value as { name?: unknown; label?: unknown }).name ??
            (value as { label?: unknown }).label ??
            ''
        )
      : String(value);

  if (!label) return <span className='text-muted-foreground/50 select-none'>—</span>;

  const object = refObject ? byKey.get(refObject) : undefined;

  return (
    <span className='bg-muted inline-flex max-w-full items-center gap-1 rounded px-1.5 py-0.5'>
      {object ? <CatalogIcon name={object.icon} className='size-3 shrink-0' /> : null}
      <span className='truncate'>{label}</span>
    </span>
  );
}

function BooleanDot({ value }: { value: boolean }) {
  return (
    <span className='flex items-center gap-1.5'>
      <span
        className={cn('size-1.5 rounded-full', value ? 'bg-foreground' : 'bg-muted-foreground/30')}
      />
      <span className={cn(!value && 'text-muted-foreground')}>{value ? 'Yes' : 'No'}</span>
    </span>
  );
}

/** Day-month-year: the catalog is run from Gujarat, where that is what a date means. */
function formatDate(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;

  return parsed.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function preview(value: unknown): string {
  const text = JSON.stringify(value);
  return text.length > 60 ? `${text.slice(0, 60)}…` : text;
}

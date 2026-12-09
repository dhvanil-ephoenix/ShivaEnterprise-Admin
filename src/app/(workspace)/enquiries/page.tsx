import type { Metadata } from 'next';

import { renderObjectPage } from '@/features/objects/object-page';

export const metadata: Metadata = { title: 'Enquiries' };

/**
 * Enquiries, on the shared list screen. A richer view is planned - see the note rendered above the grid.
 */
export default async function Page({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return renderObjectPage({
    objectKey: 'enquiry',
    searchParams: await searchParams,
    note: 'Showing enquiries as a list. The pipeline board with drag-between-statuses is still to come.'
  });
}

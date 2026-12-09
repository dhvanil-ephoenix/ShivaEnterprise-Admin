import type { Metadata } from 'next';

import { renderObjectPage } from '@/features/objects/object-page';

export const metadata: Metadata = { title: 'Media' };

/**
 * Media, on the shared list screen. A richer view is planned - see the note rendered above the grid.
 */
export default async function Page({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return renderObjectPage({
    objectKey: 'asset',
    searchParams: await searchParams,
    note: 'Showing uploaded files as a list. The folder tree, uploader and 360° spin sets are still to come.'
  });
}

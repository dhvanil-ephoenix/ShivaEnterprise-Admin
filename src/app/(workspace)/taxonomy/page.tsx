import type { Metadata } from 'next';

import { renderObjectPage } from '@/features/objects/object-page';

export const metadata: Metadata = { title: 'Categories' };

/**
 * Categories, on the shared list screen. A richer view is planned - see the note rendered above the grid.
 */
export default async function Page({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return renderObjectPage({
    objectKey: 'category',
    searchParams: await searchParams,
    note: 'Showing categories as a flat list. The n-level tree with drag-to-re-parent is still to come.'
  });
}

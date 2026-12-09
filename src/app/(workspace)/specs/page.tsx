import type { Metadata } from 'next';

import { renderObjectPage } from '@/features/objects/object-page';

export const metadata: Metadata = { title: 'Specifications' };

/**
 * Specifications, on the shared list screen. A richer view is planned - see the note rendered above the grid.
 */
export default async function Page({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return renderObjectPage({
    objectKey: 'spec_attribute',
    searchParams: await searchParams,
    note: 'Showing specification attributes only. The group tree and category inheritance view are still to come.'
  });
}

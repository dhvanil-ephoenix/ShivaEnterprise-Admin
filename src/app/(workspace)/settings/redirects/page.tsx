import type { Metadata } from 'next';

import { renderObjectPage } from '@/features/objects/object-page';

export const metadata: Metadata = { title: 'Redirects' };

/**
 * Redirects. Rendered by the same list screen as every other object.
 */
export default async function Page({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return renderObjectPage({
    objectKey: 'redirect',
    searchParams: await searchParams
  });
}

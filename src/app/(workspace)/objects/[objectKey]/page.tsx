import { renderObjectPage } from '@/features/objects/object-page';

export async function generateMetadata({ params }: { params: Promise<{ objectKey: string }> }) {
  const { objectKey } = await params;
  return { title: objectKey.replace(/_/g, ' ') };
}

/**
 * The generic list view — one page for every registered object.
 *
 * The five Settings routes and the four that are getting bespoke screens render
 * the same `renderObjectPage`, so permissions, prefetching and the empty states
 * cannot drift apart between them.
 */
export default async function ObjectListPage({
  params,
  searchParams
}: {
  params: Promise<{ objectKey: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ objectKey }, query] = await Promise.all([params, searchParams]);

  return renderObjectPage({ objectKey, searchParams: query });
}

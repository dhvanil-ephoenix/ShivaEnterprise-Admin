'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

import { useCatalogObjects } from '@/features/objects/use-catalog-objects';

export type BreadcrumbItem = {
  title: string;
  link: string;
};

/** Screens whose URL segment does not title-case into the right word. */
const LABELS: Record<string, string> = {
  objects: 'Objects',
  taxonomy: 'Categories',
  specs: 'Specifications',
  media: 'Media',
  enquiries: 'Enquiries',
  settings: 'Settings',
  i18n: 'Translations',
  seo: 'SEO'
};

/**
 * Breadcrumbs from the path, with object keys resolved to their real labels.
 *
 * `/objects/spec_attribute` has to read "Specifications", not "Spec_attribute" -
 * and the label belongs to the `catalog_object` row, not to a table in this
 * file. Resolving it from the registry means a new entity gets a correct
 * breadcrumb the moment it is registered, with no frontend change.
 *
 * A record id (the last segment of `/objects/brand/{uuid}`) is dropped rather
 * than rendered: a raw UUID in a breadcrumb tells the reader nothing. The record
 * page shows the record's own name in its header instead.
 */
export function useBreadcrumbs(): BreadcrumbItem[] {
  const pathname = usePathname();
  const { byKey } = useCatalogObjects();

  return useMemo(() => {
    const segments = pathname.split('/').filter(Boolean);
    const crumbs: BreadcrumbItem[] = [];

    for (const [index, segment] of segments.entries()) {
      const link = `/${segments.slice(0, index + 1).join('/')}`;

      // `/objects` on its own is not a page; the object itself is the crumb.
      if (segment === 'objects') continue;

      if (isUuid(segment)) continue;

      const object = byKey.get(segment);

      crumbs.push({
        title: object?.labelPlural ?? LABELS[segment] ?? titleCase(segment),
        link
      });
    }

    return crumbs;
  }, [pathname, byKey]);
}

function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

function titleCase(segment: string): string {
  return segment.replace(/[-_]/g, ' ').replace(/\b[a-z]/g, (character) => character.toUpperCase());
}

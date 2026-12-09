import { graphql } from '@/gql';

/**
 * The entity registry.
 *
 * `catalog_object` is documented in the backend as "the admin UI builds its
 * navigation from this", and that is exactly what happens: the sidebar, the
 * command menu and the breadcrumbs all read this list rather than a hardcoded
 * one, so registering a new entity type makes it appear with no frontend change.
 *
 * What it does NOT carry is field metadata - no columns, no types, no filters.
 * Those live in the descriptors under `src/features/objects/descriptors/`,
 * because the API exposes a curated typed filter input per object rather than a
 * generic operator grammar.
 */
export const CatalogObjectsDocument = graphql(`
  query CatalogObjects {
    catalogObjects {
      key
      tableName
      label
      labelPlural
      icon
      isHidden
      position
    }
  }
`);

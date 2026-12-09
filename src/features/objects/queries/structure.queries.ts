import { graphql } from '@/gql';

/**
 * Category, spec attribute and asset.
 *
 * All three are getting bespoke screens - a tree, a dictionary and a media
 * library - because a flat table loses what matters about each. These documents
 * back the interim grids in the meantime, and the list queries stay useful
 * afterwards: the bespoke screens need the same data in a different shape.
 */

// -- category -----------------------------------------------------------------

export const CategoriesDocument = graphql(`
  query Categories($first: Int, $after: String, $filter: CategoryFilterInput, $sort: [SortInput!]) {
    categories(first: $first, after: $after, filter: $filter, sort: $sort) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          id
          code
          name
          slug
          parentId
          depth
          isLeaf
          shortDescription
          position
          isActive
          updatedAt
          deletedAt
        }
      }
    }
  }
`);

export const CategoryDocument = graphql(`
  query Category($id: ID!) {
    category(id: $id) {
      id
      code
      name
      slug
      parentId
      depth
      isLeaf
      shortDescription
      description
      position
      isActive
      updatedAt
      deletedAt
    }
  }
`);

export const CreateCategoryDocument = graphql(`
  mutation CreateCategory($input: CreateCategoryInput!) {
    createCategory(input: $input) {
      id
      code
      name
    }
  }
`);

export const UpdateCategoryDocument = graphql(`
  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {
    updateCategory(id: $id, input: $input) {
      id
      name
      shortDescription
      isActive
      updatedAt
    }
  }
`);

export const DeleteCategoryDocument = graphql(`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`);

export const RestoreCategoryDocument = graphql(`
  mutation RestoreCategory($id: ID!) {
    restoreCategory(id: $id) {
      id
      deletedAt
    }
  }
`);

export const BulkDeleteCategoriesDocument = graphql(`
  mutation BulkDeleteCategories($ids: [ID!]!) {
    bulkDeleteCategories(ids: $ids) {
      requested
      succeeded
      failed
      failures {
        id
        reason
      }
    }
  }
`);

/** The tree, for the bespoke screen. Breadcrumbs and counts come from a view. */
export const CategoryTreeDocument = graphql(`
  query CategoryTree($rootId: ID, $siteId: ID) {
    categoryTree(rootId: $rootId, siteId: $siteId) {
      id
      code
      name
      slug
      parentId
      depth
      path
      urlPath
      breadcrumb
      position
      isLeaf
      directModelCount
      branchModelCount
    }
  }
`);

// -- spec attribute -----------------------------------------------------------

export const SpecAttributesDocument = graphql(`
  query SpecAttributes(
    $first: Int
    $after: String
    $filter: SpecAttributeFilterInput
    $sort: [SortInput!]
  ) {
    specAttributes(first: $first, after: $after, filter: $filter, sort: $sort) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          id
          code
          name
          dataTypeCode
          groupId
          unitId
          isFilterable
          isComparable
          isKeySpec
          isSearchable
          isMultiValued
          isRequired
          position
          isActive
          deletedAt
        }
      }
    }
  }
`);

export const SpecAttributeDocument = graphql(`
  query SpecAttribute($id: ID!) {
    specAttribute(id: $id) {
      id
      code
      name
      dataTypeCode
      groupId
      unitId
      helpText
      placeholder
      isFilterable
      isComparable
      isKeySpec
      isSearchable
      isMultiValued
      isRequired
      position
      isActive
      deletedAt
    }
  }
`);

export const CreateSpecAttributeDocument = graphql(`
  mutation CreateSpecAttribute($input: CreateSpecAttributeInput!) {
    createSpecAttribute(input: $input) {
      id
      code
      name
    }
  }
`);

export const UpdateSpecAttributeDocument = graphql(`
  mutation UpdateSpecAttribute($id: ID!, $input: UpdateSpecAttributeInput!) {
    updateSpecAttribute(id: $id, input: $input) {
      id
      name
      helpText
      isFilterable
      isComparable
      isKeySpec
      isSearchable
      isActive
    }
  }
`);

export const DeleteSpecAttributeDocument = graphql(`
  mutation DeleteSpecAttribute($id: ID!) {
    deleteSpecAttribute(id: $id)
  }
`);

export const SpecGroupsDocument = graphql(`
  query SpecGroups {
    specGroups {
      id
      code
      name
      parentId
      depth
      path
      position
      isActive
    }
  }
`);

// -- asset --------------------------------------------------------------------

/**
 * No `sort` argument. `assets` is one of two connections that does not take one
 * (`colours` is the other) even though `MediaService` defines a `sortableColumns`
 * map - the resolver never exposed it.
 */
export const AssetsDocument = graphql(`
  query Assets($first: Int, $after: String, $filter: AssetFilterInput) {
    assets(first: $first, after: $after, filter: $filter) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          id
          originalFilename
          mimeType
          byteSize
          width
          height
          title
          altText
          uploadStatus
          createdAt
          deletedAt
        }
      }
    }
  }
`);

/**
 * There is no single-`asset` query in the API - only `assets`. So the asset
 * descriptor declares no `detail` document and its record page says as much,
 * rather than loading forever waiting for a query that does not exist.
 */

export const UpdateAssetDocument = graphql(`
  mutation UpdateAsset($id: ID!, $input: UpdateAssetInput!) {
    updateAsset(id: $id, input: $input) {
      id
      title
      altText
    }
  }
`);

export const DeleteAssetDocument = graphql(`
  mutation DeleteAsset($id: ID!) {
    deleteAsset(id: $id)
  }
`);

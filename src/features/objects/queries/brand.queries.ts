import { graphql } from '@/gql';

/**
 * Brand — the object the whole rebuild is about.
 *
 * On the live WordPress site brands are category nodes, so KUBOTA is re-created
 * under Tractor, again under Harvester, again under Tiller. Here it is one row
 * linked through `brand_category`, and `brandCategories` on the record page is
 * what makes that visible: one brand, many placements.
 */

export const BrandsDocument = graphql(`
  query Brands($first: Int, $after: String, $filter: BrandFilterInput, $sort: [SortInput!]) {
    brands(first: $first, after: $after, filter: $filter, sort: $sort) {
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
          legalName
          countryCode
          websiteUrl
          shortDescription
          foundedYear
          position
          isActive
          createdAt
          updatedAt
          deletedAt
        }
      }
    }
  }
`);

export const BrandDocument = graphql(`
  query Brand($id: ID!) {
    brand(id: $id) {
      id
      code
      name
      slug
      legalName
      countryCode
      websiteUrl
      shortDescription
      description
      foundedYear
      position
      isActive
      createdAt
      updatedAt
      deletedAt
    }
  }
`);

export const CreateBrandDocument = graphql(`
  mutation CreateBrand($input: CreateBrandInput!) {
    createBrand(input: $input) {
      id
      code
      name
    }
  }
`);

export const UpdateBrandDocument = graphql(`
  mutation UpdateBrand($id: ID!, $input: UpdateBrandInput!) {
    updateBrand(id: $id, input: $input) {
      id
      code
      name
      slug
      legalName
      countryCode
      websiteUrl
      shortDescription
      foundedYear
      position
      isActive
      updatedAt
    }
  }
`);

export const DeleteBrandDocument = graphql(`
  mutation DeleteBrand($id: ID!) {
    deleteBrand(id: $id)
  }
`);

export const RestoreBrandDocument = graphql(`
  mutation RestoreBrand($id: ID!) {
    restoreBrand(id: $id) {
      id
      deletedAt
    }
  }
`);

export const ReorderBrandsDocument = graphql(`
  mutation ReorderBrands($items: [ReorderItemInput!]!) {
    reorderBrands(items: $items) {
      succeeded
      failed
    }
  }
`);

export const BulkDeleteBrandsDocument = graphql(`
  mutation BulkDeleteBrands($ids: [ID!]!) {
    bulkDeleteBrands(ids: $ids) {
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

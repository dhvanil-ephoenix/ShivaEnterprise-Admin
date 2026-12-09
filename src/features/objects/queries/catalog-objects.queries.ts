import { graphql } from '@/gql';

/**
 * List, detail and mutation documents for the catalog objects.
 *
 * They all follow the same shape, which is what makes one grid serve all of
 * them: `X(first, after, filter, sort) -> XConnection`, `createX(input)`,
 * `updateX(id, input)`, `deleteX(id)`, `restoreX(id)`.
 *
 * Only the mutations that exist are declared. `unit` and `role` have create and
 * nothing else; `enquiry` cannot be created here at all - that is the public
 * `submitEnquiry` - and an asset is created by upload, not by a form.
 */

// -- model --------------------------------------------------------------------

export const ModelsDocument = graphql(`
  query Models($first: Int, $after: String, $filter: ModelFilterInput, $sort: [SortInput!]) {
    models(first: $first, after: $after, filter: $filter, sort: $sort) {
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
          modelNumber
          launchYear
          summary
          position
          isActive
          isDiscontinued
          isNewArrival
          brandId
          categoryId
          brand {
            id
            name
          }
          category {
            id
            name
          }
          updatedAt
          deletedAt
        }
      }
    }
  }
`);

export const ModelDocument = graphql(`
  query Model($id: ID!) {
    model(id: $id) {
      id
      code
      name
      slug
      modelNumber
      launchYear
      summary
      description
      position
      isActive
      isDiscontinued
      isNewArrival
      brandId
      categoryId
      specSnapshot
      updatedAt
      deletedAt
    }
  }
`);

export const CreateModelDocument = graphql(`
  mutation CreateModel($input: CreateModelInput!) {
    createModel(input: $input) {
      id
      code
      name
    }
  }
`);

export const UpdateModelDocument = graphql(`
  mutation UpdateModel($id: ID!, $input: UpdateModelInput!) {
    updateModel(id: $id, input: $input) {
      id
      name
      modelNumber
      launchYear
      summary
      isActive
      isDiscontinued
      isNewArrival
      updatedAt
    }
  }
`);

export const DeleteModelDocument = graphql(`
  mutation DeleteModel($id: ID!) {
    deleteModel(id: $id)
  }
`);

export const RestoreModelDocument = graphql(`
  mutation RestoreModel($id: ID!) {
    restoreModel(id: $id) {
      id
      deletedAt
    }
  }
`);

export const BulkDeleteModelsDocument = graphql(`
  mutation BulkDeleteModels($ids: [ID!]!) {
    bulkDeleteModels(ids: $ids) {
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

// -- variant ------------------------------------------------------------------

export const VariantsDocument = graphql(`
  query Variants($first: Int, $after: String, $filter: VariantFilterInput, $sort: [SortInput!]) {
    variants(first: $first, after: $after, filter: $filter, sort: $sort) {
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
          sku
          summary
          position
          isDefault
          isActive
          modelId
          model {
            id
            name
          }
          updatedAt
          deletedAt
        }
      }
    }
  }
`);

export const VariantDocument = graphql(`
  query Variant($id: ID!) {
    variant(id: $id) {
      id
      code
      name
      slug
      sku
      summary
      position
      isDefault
      isActive
      modelId
      specSnapshot
      updatedAt
      deletedAt
    }
  }
`);

export const CreateVariantDocument = graphql(`
  mutation CreateVariant($input: CreateVariantInput!) {
    createVariant(input: $input) {
      id
      code
      name
    }
  }
`);

export const UpdateVariantDocument = graphql(`
  mutation UpdateVariant($id: ID!, $input: UpdateVariantInput!) {
    updateVariant(id: $id, input: $input) {
      id
      name
      sku
      summary
      isActive
      updatedAt
    }
  }
`);

export const DeleteVariantDocument = graphql(`
  mutation DeleteVariant($id: ID!) {
    deleteVariant(id: $id)
  }
`);

export const RestoreVariantDocument = graphql(`
  mutation RestoreVariant($id: ID!) {
    restoreVariant(id: $id) {
      id
      deletedAt
    }
  }
`);

// -- colour -------------------------------------------------------------------

/**
 * No `sort` argument — `colours` is one of two connections that does not take
 * one (`assets` is the other), even though `ColourService` defines a
 * `sortableColumns` map. The resolver simply never exposed it. Asking for sort
 * here is a validation error at codegen time, not a silent no-op, which is how
 * this was found.
 */
export const ColoursDocument = graphql(`
  query Colours($first: Int, $after: String, $filter: ColourFilterInput) {
    colours(first: $first, after: $after, filter: $filter) {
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
          hex
          hexSecondary
          finish
          position
          isActive
          deletedAt
        }
      }
    }
  }
`);

export const ColourDocument = graphql(`
  query Colour($id: ID!) {
    colour(id: $id) {
      id
      code
      name
      hex
      hexSecondary
      finish
      position
      isActive
      deletedAt
    }
  }
`);

export const CreateColourDocument = graphql(`
  mutation CreateColour($input: CreateColourInput!) {
    createColour(input: $input) {
      id
      code
      name
    }
  }
`);

export const UpdateColourDocument = graphql(`
  mutation UpdateColour($id: ID!, $input: UpdateColourInput!) {
    updateColour(id: $id, input: $input) {
      id
      name
      hex
      hexSecondary
      finish
      isActive
    }
  }
`);

export const DeleteColourDocument = graphql(`
  mutation DeleteColour($id: ID!) {
    deleteColour(id: $id)
  }
`);

export const RestoreColourDocument = graphql(`
  mutation RestoreColour($id: ID!) {
    restoreColour(id: $id) {
      id
      deletedAt
    }
  }
`);

import { graphql } from '@/gql';

/**
 * The administrative objects: enquiries, redirects, users, and the small
 * reference tables.
 *
 * Three of these are deliberately incomplete, because the API is:
 *
 *   `enquiry`  has no create - a lead arrives through the public `submitEnquiry`
 *   `unit`     has create and nothing else
 *   `role`     has create and `setRolePermissions`, but no update or delete
 *
 * The descriptors declare only what exists, so the grid never renders an action
 * with nothing behind it.
 */

// -- enquiry ------------------------------------------------------------------

export const EnquiriesDocument = graphql(`
  query Enquiries($first: Int, $after: String, $filter: EnquiryFilterInput, $sort: [SortInput!]) {
    enquiries(first: $first, after: $after, filter: $filter, sort: $sort) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          id
          name
          phone
          email
          company
          city
          message
          statusCode
          source
          assignedTo
          modelId
          respondedAt
          createdAt
          deletedAt
        }
      }
    }
  }
`);

export const EnquiryDocument = graphql(`
  query Enquiry($id: ID!) {
    enquiry(id: $id) {
      id
      name
      phone
      email
      company
      city
      message
      statusCode
      source
      referrer
      utm
      assignedTo
      modelId
      variantId
      respondedAt
      closedAt
      createdAt
      deletedAt
    }
  }
`);

export const DeleteEnquiryDocument = graphql(`
  mutation DeleteEnquiry($id: ID!) {
    deleteEnquiry(id: $id)
  }
`);

export const EnquiryStatusesDocument = graphql(`
  query EnquiryStatuses {
    enquiryStatuses {
      code
      name
      description
      colour
      isDefault
      isTerminal
      isWon
      position
    }
  }
`);

export const ChangeEnquiryStatusDocument = graphql(`
  mutation ChangeEnquiryStatus($enquiryId: ID!, $statusCode: String!, $note: String) {
    changeEnquiryStatus(enquiryId: $enquiryId, statusCode: $statusCode, note: $note) {
      id
      statusCode
      respondedAt
    }
  }
`);

// -- redirect -----------------------------------------------------------------

export const RedirectsDocument = graphql(`
  query Redirects($first: Int, $after: String, $filter: RedirectFilterInput, $sort: [SortInput!]) {
    redirects(first: $first, after: $after, filter: $filter, sort: $sort) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          id
          fromPath
          toPath
          statusCode
          isRegex
          isActive
          hitCount
          lastHitAt
          note
          siteId
          updatedAt
          deletedAt
        }
      }
    }
  }
`);

export const RedirectDocument = graphql(`
  query Redirect($id: ID!) {
    redirect(id: $id) {
      id
      fromPath
      toPath
      statusCode
      isRegex
      isActive
      hitCount
      lastHitAt
      note
      siteId
      updatedAt
      deletedAt
    }
  }
`);

export const CreateRedirectDocument = graphql(`
  mutation CreateRedirect($input: CreateRedirectInput!) {
    createRedirect(input: $input) {
      id
      fromPath
      toPath
    }
  }
`);

export const UpdateRedirectDocument = graphql(`
  mutation UpdateRedirect($id: ID!, $input: UpdateRedirectInput!) {
    updateRedirect(id: $id, input: $input) {
      id
      toPath
      statusCode
      isRegex
      isActive
      note
      updatedAt
    }
  }
`);

export const DeleteRedirectDocument = graphql(`
  mutation DeleteRedirect($id: ID!) {
    deleteRedirect(id: $id)
  }
`);

export const RestoreRedirectDocument = graphql(`
  mutation RestoreRedirect($id: ID!) {
    restoreRedirect(id: $id) {
      id
      deletedAt
    }
  }
`);

export const BulkDeleteRedirectsDocument = graphql(`
  mutation BulkDeleteRedirects($ids: [ID!]!) {
    bulkDeleteRedirects(ids: $ids) {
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

// -- admin user ---------------------------------------------------------------

export const AdminUsersDocument = graphql(`
  query AdminUsers(
    $first: Int
    $after: String
    $filter: AdminUserFilterInput
    $sort: [SortInput!]
  ) {
    adminUsers(first: $first, after: $after, filter: $filter, sort: $sort) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        cursor
        node {
          id
          email
          fullName
          phone
          jobTitle
          timezone
          isActive
          isSuperadmin
          lastLoginAt
          createdAt
          deletedAt
        }
      }
    }
  }
`);

export const AdminUserDocument = graphql(`
  query AdminUser($id: ID!) {
    adminUser(id: $id) {
      id
      email
      fullName
      phone
      jobTitle
      timezone
      isActive
      isSuperadmin
      lastLoginAt
      createdAt
      deletedAt
    }
  }
`);

export const CreateAdminUserDocument = graphql(`
  mutation CreateAdminUser($input: CreateAdminUserInput!) {
    createAdminUser(input: $input) {
      id
      email
      fullName
    }
  }
`);

export const UpdateAdminUserDocument = graphql(`
  mutation UpdateAdminUser($id: ID!, $input: UpdateAdminUserInput!) {
    updateAdminUser(id: $id, input: $input) {
      id
      fullName
      phone
      jobTitle
      timezone
    }
  }
`);

export const DeleteAdminUserDocument = graphql(`
  mutation DeleteAdminUser($id: ID!) {
    deleteAdminUser(id: $id)
  }
`);

// -- reference tables (no cursor, no arguments) --------------------------------

export const UnitsDocument = graphql(`
  query Units {
    units {
      id
      code
      name
      symbol
      quantityKind
      baseUnitId
      toBaseFactor
      position
      isActive
    }
  }
`);

export const CreateUnitDocument = graphql(`
  mutation CreateUnit($input: CreateUnitInput!) {
    createUnit(input: $input) {
      id
      code
      name
    }
  }
`);

export const SitesDocument = graphql(`
  query Sites {
    sites {
      id
      code
      name
      primaryDomain
      tagline
      position
      isActive
      updatedAt
      deletedAt
    }
  }
`);

export const SiteDocument = graphql(`
  query Site($id: ID!) {
    site(id: $id) {
      id
      code
      name
      primaryDomain
      tagline
      position
      isActive
      updatedAt
      deletedAt
    }
  }
`);

export const CreateSiteDocument = graphql(`
  mutation CreateSite($input: CreateSiteInput!) {
    createSite(input: $input) {
      id
      code
      name
    }
  }
`);

export const UpdateSiteDocument = graphql(`
  mutation UpdateSite($id: ID!, $input: UpdateSiteInput!) {
    updateSite(id: $id, input: $input) {
      id
      name
      primaryDomain
      tagline
      isActive
      updatedAt
    }
  }
`);

export const DeleteSiteDocument = graphql(`
  mutation DeleteSite($id: ID!) {
    deleteSite(id: $id)
  }
`);

export const RestoreSiteDocument = graphql(`
  mutation RestoreSite($id: ID!) {
    restoreSite(id: $id) {
      id
      deletedAt
    }
  }
`);

export const RolesDocument = graphql(`
  query Roles {
    roles {
      id
      code
      name
      description
      isSystem
      position
    }
  }
`);

export const CreateRoleDocument = graphql(`
  mutation CreateRole($input: CreateRoleInput!) {
    createRole(input: $input) {
      id
      code
      name
    }
  }
`);

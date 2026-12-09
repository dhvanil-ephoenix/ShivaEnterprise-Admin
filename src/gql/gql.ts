/* eslint-disable */
import * as types from './graphql';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
  '\n  mutation Login($input: LoginInput!) {\n    login(input: $input) {\n      accessToken\n      expiresIn\n      user {\n        ...SessionUser\n      }\n    }\n  }\n': typeof types.LoginDocument;
  '\n  mutation RefreshToken {\n    refreshToken {\n      accessToken\n      expiresIn\n      user {\n        ...SessionUser\n      }\n    }\n  }\n': typeof types.RefreshTokenDocument;
  '\n  mutation Logout {\n    logout\n  }\n': typeof types.LogoutDocument;
  '\n  mutation LogoutAll {\n    logoutAll\n  }\n': typeof types.LogoutAllDocument;
  '\n  query Me {\n    me {\n      ...SessionUser\n    }\n  }\n': typeof types.MeDocument;
  '\n  fragment SessionUser on AuthUser {\n    id\n    email\n    fullName\n    isSuperadmin\n    roles\n    permissions\n    siteIds\n  }\n': typeof types.SessionUserFragmentDoc;
  '\n  query Enquiries($first: Int, $after: String, $filter: EnquiryFilterInput, $sort: [SortInput!]) {\n    enquiries(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          name\n          phone\n          email\n          company\n          city\n          message\n          statusCode\n          source\n          assignedTo\n          modelId\n          respondedAt\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.EnquiriesDocument;
  '\n  query Enquiry($id: ID!) {\n    enquiry(id: $id) {\n      id\n      name\n      phone\n      email\n      company\n      city\n      message\n      statusCode\n      source\n      referrer\n      utm\n      assignedTo\n      modelId\n      variantId\n      respondedAt\n      closedAt\n      createdAt\n      deletedAt\n    }\n  }\n': typeof types.EnquiryDocument;
  '\n  mutation DeleteEnquiry($id: ID!) {\n    deleteEnquiry(id: $id)\n  }\n': typeof types.DeleteEnquiryDocument;
  '\n  query EnquiryStatuses {\n    enquiryStatuses {\n      code\n      name\n      description\n      colour\n      isDefault\n      isTerminal\n      isWon\n      position\n    }\n  }\n': typeof types.EnquiryStatusesDocument;
  '\n  mutation ChangeEnquiryStatus($enquiryId: ID!, $statusCode: String!, $note: String) {\n    changeEnquiryStatus(enquiryId: $enquiryId, statusCode: $statusCode, note: $note) {\n      id\n      statusCode\n      respondedAt\n    }\n  }\n': typeof types.ChangeEnquiryStatusDocument;
  '\n  query Redirects($first: Int, $after: String, $filter: RedirectFilterInput, $sort: [SortInput!]) {\n    redirects(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          fromPath\n          toPath\n          statusCode\n          isRegex\n          isActive\n          hitCount\n          lastHitAt\n          note\n          siteId\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.RedirectsDocument;
  '\n  query Redirect($id: ID!) {\n    redirect(id: $id) {\n      id\n      fromPath\n      toPath\n      statusCode\n      isRegex\n      isActive\n      hitCount\n      lastHitAt\n      note\n      siteId\n      updatedAt\n      deletedAt\n    }\n  }\n': typeof types.RedirectDocument;
  '\n  mutation CreateRedirect($input: CreateRedirectInput!) {\n    createRedirect(input: $input) {\n      id\n      fromPath\n      toPath\n    }\n  }\n': typeof types.CreateRedirectDocument;
  '\n  mutation UpdateRedirect($id: ID!, $input: UpdateRedirectInput!) {\n    updateRedirect(id: $id, input: $input) {\n      id\n      toPath\n      statusCode\n      isRegex\n      isActive\n      note\n      updatedAt\n    }\n  }\n': typeof types.UpdateRedirectDocument;
  '\n  mutation DeleteRedirect($id: ID!) {\n    deleteRedirect(id: $id)\n  }\n': typeof types.DeleteRedirectDocument;
  '\n  mutation RestoreRedirect($id: ID!) {\n    restoreRedirect(id: $id) {\n      id\n      deletedAt\n    }\n  }\n': typeof types.RestoreRedirectDocument;
  '\n  mutation BulkDeleteRedirects($ids: [ID!]!) {\n    bulkDeleteRedirects(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n': typeof types.BulkDeleteRedirectsDocument;
  '\n  query AdminUsers(\n    $first: Int\n    $after: String\n    $filter: AdminUserFilterInput\n    $sort: [SortInput!]\n  ) {\n    adminUsers(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          email\n          fullName\n          phone\n          jobTitle\n          timezone\n          isActive\n          isSuperadmin\n          lastLoginAt\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.AdminUsersDocument;
  '\n  query AdminUser($id: ID!) {\n    adminUser(id: $id) {\n      id\n      email\n      fullName\n      phone\n      jobTitle\n      timezone\n      isActive\n      isSuperadmin\n      lastLoginAt\n      createdAt\n      deletedAt\n    }\n  }\n': typeof types.AdminUserDocument;
  '\n  mutation CreateAdminUser($input: CreateAdminUserInput!) {\n    createAdminUser(input: $input) {\n      id\n      email\n      fullName\n    }\n  }\n': typeof types.CreateAdminUserDocument;
  '\n  mutation UpdateAdminUser($id: ID!, $input: UpdateAdminUserInput!) {\n    updateAdminUser(id: $id, input: $input) {\n      id\n      fullName\n      phone\n      jobTitle\n      timezone\n    }\n  }\n': typeof types.UpdateAdminUserDocument;
  '\n  mutation DeleteAdminUser($id: ID!) {\n    deleteAdminUser(id: $id)\n  }\n': typeof types.DeleteAdminUserDocument;
  '\n  query Units {\n    units {\n      id\n      code\n      name\n      symbol\n      quantityKind\n      baseUnitId\n      toBaseFactor\n      position\n      isActive\n    }\n  }\n': typeof types.UnitsDocument;
  '\n  mutation CreateUnit($input: CreateUnitInput!) {\n    createUnit(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateUnitDocument;
  '\n  query Sites {\n    sites {\n      id\n      code\n      name\n      primaryDomain\n      tagline\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n': typeof types.SitesDocument;
  '\n  query Site($id: ID!) {\n    site(id: $id) {\n      id\n      code\n      name\n      primaryDomain\n      tagline\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n': typeof types.SiteDocument;
  '\n  mutation CreateSite($input: CreateSiteInput!) {\n    createSite(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateSiteDocument;
  '\n  mutation UpdateSite($id: ID!, $input: UpdateSiteInput!) {\n    updateSite(id: $id, input: $input) {\n      id\n      name\n      primaryDomain\n      tagline\n      isActive\n      updatedAt\n    }\n  }\n': typeof types.UpdateSiteDocument;
  '\n  mutation DeleteSite($id: ID!) {\n    deleteSite(id: $id)\n  }\n': typeof types.DeleteSiteDocument;
  '\n  mutation RestoreSite($id: ID!) {\n    restoreSite(id: $id) {\n      id\n      deletedAt\n    }\n  }\n': typeof types.RestoreSiteDocument;
  '\n  query Roles {\n    roles {\n      id\n      code\n      name\n      description\n      isSystem\n      position\n    }\n  }\n': typeof types.RolesDocument;
  '\n  mutation CreateRole($input: CreateRoleInput!) {\n    createRole(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateRoleDocument;
  '\n  query Brands($first: Int, $after: String, $filter: BrandFilterInput, $sort: [SortInput!]) {\n    brands(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          legalName\n          countryCode\n          websiteUrl\n          shortDescription\n          foundedYear\n          position\n          isActive\n          createdAt\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.BrandsDocument;
  '\n  query Brand($id: ID!) {\n    brand(id: $id) {\n      id\n      code\n      name\n      slug\n      legalName\n      countryCode\n      websiteUrl\n      shortDescription\n      description\n      foundedYear\n      position\n      isActive\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n': typeof types.BrandDocument;
  '\n  mutation CreateBrand($input: CreateBrandInput!) {\n    createBrand(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateBrandDocument;
  '\n  mutation UpdateBrand($id: ID!, $input: UpdateBrandInput!) {\n    updateBrand(id: $id, input: $input) {\n      id\n      code\n      name\n      slug\n      legalName\n      countryCode\n      websiteUrl\n      shortDescription\n      foundedYear\n      position\n      isActive\n      updatedAt\n    }\n  }\n': typeof types.UpdateBrandDocument;
  '\n  mutation DeleteBrand($id: ID!) {\n    deleteBrand(id: $id)\n  }\n': typeof types.DeleteBrandDocument;
  '\n  mutation RestoreBrand($id: ID!) {\n    restoreBrand(id: $id) {\n      id\n      deletedAt\n    }\n  }\n': typeof types.RestoreBrandDocument;
  '\n  mutation ReorderBrands($items: [ReorderItemInput!]!) {\n    reorderBrands(items: $items) {\n      succeeded\n      failed\n    }\n  }\n': typeof types.ReorderBrandsDocument;
  '\n  mutation BulkDeleteBrands($ids: [ID!]!) {\n    bulkDeleteBrands(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n': typeof types.BulkDeleteBrandsDocument;
  '\n  query Models($first: Int, $after: String, $filter: ModelFilterInput, $sort: [SortInput!]) {\n    models(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          modelNumber\n          launchYear\n          summary\n          position\n          isActive\n          isDiscontinued\n          isNewArrival\n          brandId\n          categoryId\n          brand {\n            id\n            name\n          }\n          category {\n            id\n            name\n          }\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.ModelsDocument;
  '\n  query Model($id: ID!) {\n    model(id: $id) {\n      id\n      code\n      name\n      slug\n      modelNumber\n      launchYear\n      summary\n      description\n      position\n      isActive\n      isDiscontinued\n      isNewArrival\n      brandId\n      categoryId\n      specSnapshot\n      updatedAt\n      deletedAt\n    }\n  }\n': typeof types.ModelDocument;
  '\n  mutation CreateModel($input: CreateModelInput!) {\n    createModel(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateModelDocument;
  '\n  mutation UpdateModel($id: ID!, $input: UpdateModelInput!) {\n    updateModel(id: $id, input: $input) {\n      id\n      name\n      modelNumber\n      launchYear\n      summary\n      isActive\n      isDiscontinued\n      isNewArrival\n      updatedAt\n    }\n  }\n': typeof types.UpdateModelDocument;
  '\n  mutation DeleteModel($id: ID!) {\n    deleteModel(id: $id)\n  }\n': typeof types.DeleteModelDocument;
  '\n  mutation RestoreModel($id: ID!) {\n    restoreModel(id: $id) {\n      id\n      deletedAt\n    }\n  }\n': typeof types.RestoreModelDocument;
  '\n  mutation BulkDeleteModels($ids: [ID!]!) {\n    bulkDeleteModels(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n': typeof types.BulkDeleteModelsDocument;
  '\n  query Variants($first: Int, $after: String, $filter: VariantFilterInput, $sort: [SortInput!]) {\n    variants(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          sku\n          summary\n          position\n          isDefault\n          isActive\n          modelId\n          model {\n            id\n            name\n          }\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.VariantsDocument;
  '\n  query Variant($id: ID!) {\n    variant(id: $id) {\n      id\n      code\n      name\n      slug\n      sku\n      summary\n      position\n      isDefault\n      isActive\n      modelId\n      specSnapshot\n      updatedAt\n      deletedAt\n    }\n  }\n': typeof types.VariantDocument;
  '\n  mutation CreateVariant($input: CreateVariantInput!) {\n    createVariant(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateVariantDocument;
  '\n  mutation UpdateVariant($id: ID!, $input: UpdateVariantInput!) {\n    updateVariant(id: $id, input: $input) {\n      id\n      name\n      sku\n      summary\n      isActive\n      updatedAt\n    }\n  }\n': typeof types.UpdateVariantDocument;
  '\n  mutation DeleteVariant($id: ID!) {\n    deleteVariant(id: $id)\n  }\n': typeof types.DeleteVariantDocument;
  '\n  mutation RestoreVariant($id: ID!) {\n    restoreVariant(id: $id) {\n      id\n      deletedAt\n    }\n  }\n': typeof types.RestoreVariantDocument;
  '\n  query Colours($first: Int, $after: String, $filter: ColourFilterInput) {\n    colours(first: $first, after: $after, filter: $filter) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          hex\n          hexSecondary\n          finish\n          position\n          isActive\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.ColoursDocument;
  '\n  query Colour($id: ID!) {\n    colour(id: $id) {\n      id\n      code\n      name\n      hex\n      hexSecondary\n      finish\n      position\n      isActive\n      deletedAt\n    }\n  }\n': typeof types.ColourDocument;
  '\n  mutation CreateColour($input: CreateColourInput!) {\n    createColour(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateColourDocument;
  '\n  mutation UpdateColour($id: ID!, $input: UpdateColourInput!) {\n    updateColour(id: $id, input: $input) {\n      id\n      name\n      hex\n      hexSecondary\n      finish\n      isActive\n    }\n  }\n': typeof types.UpdateColourDocument;
  '\n  mutation DeleteColour($id: ID!) {\n    deleteColour(id: $id)\n  }\n': typeof types.DeleteColourDocument;
  '\n  mutation RestoreColour($id: ID!) {\n    restoreColour(id: $id) {\n      id\n      deletedAt\n    }\n  }\n': typeof types.RestoreColourDocument;
  '\n  query CatalogObjects {\n    catalogObjects {\n      key\n      tableName\n      label\n      labelPlural\n      icon\n      isHidden\n      position\n    }\n  }\n': typeof types.CatalogObjectsDocument;
  '\n  query Categories($first: Int, $after: String, $filter: CategoryFilterInput, $sort: [SortInput!]) {\n    categories(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          parentId\n          depth\n          isLeaf\n          shortDescription\n          position\n          isActive\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.CategoriesDocument;
  '\n  query Category($id: ID!) {\n    category(id: $id) {\n      id\n      code\n      name\n      slug\n      parentId\n      depth\n      isLeaf\n      shortDescription\n      description\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n': typeof types.CategoryDocument;
  '\n  mutation CreateCategory($input: CreateCategoryInput!) {\n    createCategory(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateCategoryDocument;
  '\n  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {\n    updateCategory(id: $id, input: $input) {\n      id\n      name\n      shortDescription\n      isActive\n      updatedAt\n    }\n  }\n': typeof types.UpdateCategoryDocument;
  '\n  mutation DeleteCategory($id: ID!) {\n    deleteCategory(id: $id)\n  }\n': typeof types.DeleteCategoryDocument;
  '\n  mutation RestoreCategory($id: ID!) {\n    restoreCategory(id: $id) {\n      id\n      deletedAt\n    }\n  }\n': typeof types.RestoreCategoryDocument;
  '\n  mutation BulkDeleteCategories($ids: [ID!]!) {\n    bulkDeleteCategories(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n': typeof types.BulkDeleteCategoriesDocument;
  '\n  query CategoryTree($rootId: ID, $siteId: ID) {\n    categoryTree(rootId: $rootId, siteId: $siteId) {\n      id\n      code\n      name\n      slug\n      parentId\n      depth\n      path\n      urlPath\n      breadcrumb\n      position\n      isLeaf\n      directModelCount\n      branchModelCount\n    }\n  }\n': typeof types.CategoryTreeDocument;
  '\n  query SpecAttributes(\n    $first: Int\n    $after: String\n    $filter: SpecAttributeFilterInput\n    $sort: [SortInput!]\n  ) {\n    specAttributes(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          dataTypeCode\n          groupId\n          unitId\n          isFilterable\n          isComparable\n          isKeySpec\n          isSearchable\n          isMultiValued\n          isRequired\n          position\n          isActive\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.SpecAttributesDocument;
  '\n  query SpecAttribute($id: ID!) {\n    specAttribute(id: $id) {\n      id\n      code\n      name\n      dataTypeCode\n      groupId\n      unitId\n      helpText\n      placeholder\n      isFilterable\n      isComparable\n      isKeySpec\n      isSearchable\n      isMultiValued\n      isRequired\n      position\n      isActive\n      deletedAt\n    }\n  }\n': typeof types.SpecAttributeDocument;
  '\n  mutation CreateSpecAttribute($input: CreateSpecAttributeInput!) {\n    createSpecAttribute(input: $input) {\n      id\n      code\n      name\n    }\n  }\n': typeof types.CreateSpecAttributeDocument;
  '\n  mutation UpdateSpecAttribute($id: ID!, $input: UpdateSpecAttributeInput!) {\n    updateSpecAttribute(id: $id, input: $input) {\n      id\n      name\n      helpText\n      isFilterable\n      isComparable\n      isKeySpec\n      isSearchable\n      isActive\n    }\n  }\n': typeof types.UpdateSpecAttributeDocument;
  '\n  mutation DeleteSpecAttribute($id: ID!) {\n    deleteSpecAttribute(id: $id)\n  }\n': typeof types.DeleteSpecAttributeDocument;
  '\n  query SpecGroups {\n    specGroups {\n      id\n      code\n      name\n      parentId\n      depth\n      path\n      position\n      isActive\n    }\n  }\n': typeof types.SpecGroupsDocument;
  '\n  query Assets($first: Int, $after: String, $filter: AssetFilterInput) {\n    assets(first: $first, after: $after, filter: $filter) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          originalFilename\n          mimeType\n          byteSize\n          width\n          height\n          title\n          altText\n          uploadStatus\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n': typeof types.AssetsDocument;
  '\n  mutation UpdateAsset($id: ID!, $input: UpdateAssetInput!) {\n    updateAsset(id: $id, input: $input) {\n      id\n      title\n      altText\n    }\n  }\n': typeof types.UpdateAssetDocument;
  '\n  mutation DeleteAsset($id: ID!) {\n    deleteAsset(id: $id)\n  }\n': typeof types.DeleteAssetDocument;
  '\n  query RecordNotes($objectKey: String!, $entityId: ID!) {\n    recordNotes(objectKey: $objectKey, entityId: $entityId) {\n      id\n      body\n      isPinned\n      createdAt\n      authorId\n      authorName\n    }\n  }\n': typeof types.RecordNotesDocument;
  '\n  mutation AddRecordNote($objectKey: String!, $entityId: ID!, $body: String!) {\n    addRecordNote(objectKey: $objectKey, entityId: $entityId, body: $body) {\n      id\n      body\n      createdAt\n      authorName\n    }\n  }\n': typeof types.AddRecordNoteDocument;
  '\n  mutation DeleteRecordNote($id: ID!) {\n    deleteRecordNote(id: $id)\n  }\n': typeof types.DeleteRecordNoteDocument;
  '\n  query AuditTrail($filter: AuditFilterInput) {\n    auditTrail(filter: $filter) {\n      id\n      occurredAt\n      actorId\n      actorLabel\n      action\n      entityTable\n      changedFields\n      requestId\n    }\n  }\n': typeof types.AuditTrailDocument;
  '\n  query Revisions($objectKey: String!, $entityId: ID!, $limit: Int) {\n    revisions(objectKey: $objectKey, entityId: $entityId, limit: $limit) {\n      id\n      revisionNo\n      changeNote\n      createdAt\n      createdBy\n    }\n  }\n': typeof types.RevisionsDocument;
  '\n  query RevisionDiff($objectKey: String!, $fromRevisionId: ID!, $toRevisionId: ID!) {\n    revisionDiff(\n      objectKey: $objectKey\n      fromRevisionId: $fromRevisionId\n      toRevisionId: $toRevisionId\n    ) {\n      field\n      before\n      after\n    }\n  }\n': typeof types.RevisionDiffDocument;
  '\n  mutation RestoreRevision($objectKey: String!, $revisionId: ID!) {\n    restoreRevision(objectKey: $objectKey, revisionId: $revisionId) {\n      objectKey\n      entityId\n    }\n  }\n': typeof types.RestoreRevisionDocument;
  '\n  query Favourites {\n    favourites {\n      id\n      objectKey\n      entityId\n      viewId\n      label\n      position\n      folderId\n      folderName\n    }\n  }\n': typeof types.FavouritesDocument;
  '\n  mutation AddFavourite($input: AddFavouriteInput!) {\n    addFavourite(input: $input) {\n      id\n      objectKey\n      entityId\n      label\n    }\n  }\n': typeof types.AddFavouriteDocument;
  '\n  mutation RemoveFavourite($id: ID!) {\n    removeFavourite(id: $id)\n  }\n': typeof types.RemoveFavouriteDocument;
};
const documents: Documents = {
  '\n  mutation Login($input: LoginInput!) {\n    login(input: $input) {\n      accessToken\n      expiresIn\n      user {\n        ...SessionUser\n      }\n    }\n  }\n':
    types.LoginDocument,
  '\n  mutation RefreshToken {\n    refreshToken {\n      accessToken\n      expiresIn\n      user {\n        ...SessionUser\n      }\n    }\n  }\n':
    types.RefreshTokenDocument,
  '\n  mutation Logout {\n    logout\n  }\n': types.LogoutDocument,
  '\n  mutation LogoutAll {\n    logoutAll\n  }\n': types.LogoutAllDocument,
  '\n  query Me {\n    me {\n      ...SessionUser\n    }\n  }\n': types.MeDocument,
  '\n  fragment SessionUser on AuthUser {\n    id\n    email\n    fullName\n    isSuperadmin\n    roles\n    permissions\n    siteIds\n  }\n':
    types.SessionUserFragmentDoc,
  '\n  query Enquiries($first: Int, $after: String, $filter: EnquiryFilterInput, $sort: [SortInput!]) {\n    enquiries(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          name\n          phone\n          email\n          company\n          city\n          message\n          statusCode\n          source\n          assignedTo\n          modelId\n          respondedAt\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.EnquiriesDocument,
  '\n  query Enquiry($id: ID!) {\n    enquiry(id: $id) {\n      id\n      name\n      phone\n      email\n      company\n      city\n      message\n      statusCode\n      source\n      referrer\n      utm\n      assignedTo\n      modelId\n      variantId\n      respondedAt\n      closedAt\n      createdAt\n      deletedAt\n    }\n  }\n':
    types.EnquiryDocument,
  '\n  mutation DeleteEnquiry($id: ID!) {\n    deleteEnquiry(id: $id)\n  }\n':
    types.DeleteEnquiryDocument,
  '\n  query EnquiryStatuses {\n    enquiryStatuses {\n      code\n      name\n      description\n      colour\n      isDefault\n      isTerminal\n      isWon\n      position\n    }\n  }\n':
    types.EnquiryStatusesDocument,
  '\n  mutation ChangeEnquiryStatus($enquiryId: ID!, $statusCode: String!, $note: String) {\n    changeEnquiryStatus(enquiryId: $enquiryId, statusCode: $statusCode, note: $note) {\n      id\n      statusCode\n      respondedAt\n    }\n  }\n':
    types.ChangeEnquiryStatusDocument,
  '\n  query Redirects($first: Int, $after: String, $filter: RedirectFilterInput, $sort: [SortInput!]) {\n    redirects(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          fromPath\n          toPath\n          statusCode\n          isRegex\n          isActive\n          hitCount\n          lastHitAt\n          note\n          siteId\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.RedirectsDocument,
  '\n  query Redirect($id: ID!) {\n    redirect(id: $id) {\n      id\n      fromPath\n      toPath\n      statusCode\n      isRegex\n      isActive\n      hitCount\n      lastHitAt\n      note\n      siteId\n      updatedAt\n      deletedAt\n    }\n  }\n':
    types.RedirectDocument,
  '\n  mutation CreateRedirect($input: CreateRedirectInput!) {\n    createRedirect(input: $input) {\n      id\n      fromPath\n      toPath\n    }\n  }\n':
    types.CreateRedirectDocument,
  '\n  mutation UpdateRedirect($id: ID!, $input: UpdateRedirectInput!) {\n    updateRedirect(id: $id, input: $input) {\n      id\n      toPath\n      statusCode\n      isRegex\n      isActive\n      note\n      updatedAt\n    }\n  }\n':
    types.UpdateRedirectDocument,
  '\n  mutation DeleteRedirect($id: ID!) {\n    deleteRedirect(id: $id)\n  }\n':
    types.DeleteRedirectDocument,
  '\n  mutation RestoreRedirect($id: ID!) {\n    restoreRedirect(id: $id) {\n      id\n      deletedAt\n    }\n  }\n':
    types.RestoreRedirectDocument,
  '\n  mutation BulkDeleteRedirects($ids: [ID!]!) {\n    bulkDeleteRedirects(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n':
    types.BulkDeleteRedirectsDocument,
  '\n  query AdminUsers(\n    $first: Int\n    $after: String\n    $filter: AdminUserFilterInput\n    $sort: [SortInput!]\n  ) {\n    adminUsers(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          email\n          fullName\n          phone\n          jobTitle\n          timezone\n          isActive\n          isSuperadmin\n          lastLoginAt\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.AdminUsersDocument,
  '\n  query AdminUser($id: ID!) {\n    adminUser(id: $id) {\n      id\n      email\n      fullName\n      phone\n      jobTitle\n      timezone\n      isActive\n      isSuperadmin\n      lastLoginAt\n      createdAt\n      deletedAt\n    }\n  }\n':
    types.AdminUserDocument,
  '\n  mutation CreateAdminUser($input: CreateAdminUserInput!) {\n    createAdminUser(input: $input) {\n      id\n      email\n      fullName\n    }\n  }\n':
    types.CreateAdminUserDocument,
  '\n  mutation UpdateAdminUser($id: ID!, $input: UpdateAdminUserInput!) {\n    updateAdminUser(id: $id, input: $input) {\n      id\n      fullName\n      phone\n      jobTitle\n      timezone\n    }\n  }\n':
    types.UpdateAdminUserDocument,
  '\n  mutation DeleteAdminUser($id: ID!) {\n    deleteAdminUser(id: $id)\n  }\n':
    types.DeleteAdminUserDocument,
  '\n  query Units {\n    units {\n      id\n      code\n      name\n      symbol\n      quantityKind\n      baseUnitId\n      toBaseFactor\n      position\n      isActive\n    }\n  }\n':
    types.UnitsDocument,
  '\n  mutation CreateUnit($input: CreateUnitInput!) {\n    createUnit(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateUnitDocument,
  '\n  query Sites {\n    sites {\n      id\n      code\n      name\n      primaryDomain\n      tagline\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n':
    types.SitesDocument,
  '\n  query Site($id: ID!) {\n    site(id: $id) {\n      id\n      code\n      name\n      primaryDomain\n      tagline\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n':
    types.SiteDocument,
  '\n  mutation CreateSite($input: CreateSiteInput!) {\n    createSite(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateSiteDocument,
  '\n  mutation UpdateSite($id: ID!, $input: UpdateSiteInput!) {\n    updateSite(id: $id, input: $input) {\n      id\n      name\n      primaryDomain\n      tagline\n      isActive\n      updatedAt\n    }\n  }\n':
    types.UpdateSiteDocument,
  '\n  mutation DeleteSite($id: ID!) {\n    deleteSite(id: $id)\n  }\n': types.DeleteSiteDocument,
  '\n  mutation RestoreSite($id: ID!) {\n    restoreSite(id: $id) {\n      id\n      deletedAt\n    }\n  }\n':
    types.RestoreSiteDocument,
  '\n  query Roles {\n    roles {\n      id\n      code\n      name\n      description\n      isSystem\n      position\n    }\n  }\n':
    types.RolesDocument,
  '\n  mutation CreateRole($input: CreateRoleInput!) {\n    createRole(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateRoleDocument,
  '\n  query Brands($first: Int, $after: String, $filter: BrandFilterInput, $sort: [SortInput!]) {\n    brands(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          legalName\n          countryCode\n          websiteUrl\n          shortDescription\n          foundedYear\n          position\n          isActive\n          createdAt\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.BrandsDocument,
  '\n  query Brand($id: ID!) {\n    brand(id: $id) {\n      id\n      code\n      name\n      slug\n      legalName\n      countryCode\n      websiteUrl\n      shortDescription\n      description\n      foundedYear\n      position\n      isActive\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n':
    types.BrandDocument,
  '\n  mutation CreateBrand($input: CreateBrandInput!) {\n    createBrand(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateBrandDocument,
  '\n  mutation UpdateBrand($id: ID!, $input: UpdateBrandInput!) {\n    updateBrand(id: $id, input: $input) {\n      id\n      code\n      name\n      slug\n      legalName\n      countryCode\n      websiteUrl\n      shortDescription\n      foundedYear\n      position\n      isActive\n      updatedAt\n    }\n  }\n':
    types.UpdateBrandDocument,
  '\n  mutation DeleteBrand($id: ID!) {\n    deleteBrand(id: $id)\n  }\n':
    types.DeleteBrandDocument,
  '\n  mutation RestoreBrand($id: ID!) {\n    restoreBrand(id: $id) {\n      id\n      deletedAt\n    }\n  }\n':
    types.RestoreBrandDocument,
  '\n  mutation ReorderBrands($items: [ReorderItemInput!]!) {\n    reorderBrands(items: $items) {\n      succeeded\n      failed\n    }\n  }\n':
    types.ReorderBrandsDocument,
  '\n  mutation BulkDeleteBrands($ids: [ID!]!) {\n    bulkDeleteBrands(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n':
    types.BulkDeleteBrandsDocument,
  '\n  query Models($first: Int, $after: String, $filter: ModelFilterInput, $sort: [SortInput!]) {\n    models(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          modelNumber\n          launchYear\n          summary\n          position\n          isActive\n          isDiscontinued\n          isNewArrival\n          brandId\n          categoryId\n          brand {\n            id\n            name\n          }\n          category {\n            id\n            name\n          }\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.ModelsDocument,
  '\n  query Model($id: ID!) {\n    model(id: $id) {\n      id\n      code\n      name\n      slug\n      modelNumber\n      launchYear\n      summary\n      description\n      position\n      isActive\n      isDiscontinued\n      isNewArrival\n      brandId\n      categoryId\n      specSnapshot\n      updatedAt\n      deletedAt\n    }\n  }\n':
    types.ModelDocument,
  '\n  mutation CreateModel($input: CreateModelInput!) {\n    createModel(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateModelDocument,
  '\n  mutation UpdateModel($id: ID!, $input: UpdateModelInput!) {\n    updateModel(id: $id, input: $input) {\n      id\n      name\n      modelNumber\n      launchYear\n      summary\n      isActive\n      isDiscontinued\n      isNewArrival\n      updatedAt\n    }\n  }\n':
    types.UpdateModelDocument,
  '\n  mutation DeleteModel($id: ID!) {\n    deleteModel(id: $id)\n  }\n':
    types.DeleteModelDocument,
  '\n  mutation RestoreModel($id: ID!) {\n    restoreModel(id: $id) {\n      id\n      deletedAt\n    }\n  }\n':
    types.RestoreModelDocument,
  '\n  mutation BulkDeleteModels($ids: [ID!]!) {\n    bulkDeleteModels(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n':
    types.BulkDeleteModelsDocument,
  '\n  query Variants($first: Int, $after: String, $filter: VariantFilterInput, $sort: [SortInput!]) {\n    variants(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          sku\n          summary\n          position\n          isDefault\n          isActive\n          modelId\n          model {\n            id\n            name\n          }\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.VariantsDocument,
  '\n  query Variant($id: ID!) {\n    variant(id: $id) {\n      id\n      code\n      name\n      slug\n      sku\n      summary\n      position\n      isDefault\n      isActive\n      modelId\n      specSnapshot\n      updatedAt\n      deletedAt\n    }\n  }\n':
    types.VariantDocument,
  '\n  mutation CreateVariant($input: CreateVariantInput!) {\n    createVariant(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateVariantDocument,
  '\n  mutation UpdateVariant($id: ID!, $input: UpdateVariantInput!) {\n    updateVariant(id: $id, input: $input) {\n      id\n      name\n      sku\n      summary\n      isActive\n      updatedAt\n    }\n  }\n':
    types.UpdateVariantDocument,
  '\n  mutation DeleteVariant($id: ID!) {\n    deleteVariant(id: $id)\n  }\n':
    types.DeleteVariantDocument,
  '\n  mutation RestoreVariant($id: ID!) {\n    restoreVariant(id: $id) {\n      id\n      deletedAt\n    }\n  }\n':
    types.RestoreVariantDocument,
  '\n  query Colours($first: Int, $after: String, $filter: ColourFilterInput) {\n    colours(first: $first, after: $after, filter: $filter) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          hex\n          hexSecondary\n          finish\n          position\n          isActive\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.ColoursDocument,
  '\n  query Colour($id: ID!) {\n    colour(id: $id) {\n      id\n      code\n      name\n      hex\n      hexSecondary\n      finish\n      position\n      isActive\n      deletedAt\n    }\n  }\n':
    types.ColourDocument,
  '\n  mutation CreateColour($input: CreateColourInput!) {\n    createColour(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateColourDocument,
  '\n  mutation UpdateColour($id: ID!, $input: UpdateColourInput!) {\n    updateColour(id: $id, input: $input) {\n      id\n      name\n      hex\n      hexSecondary\n      finish\n      isActive\n    }\n  }\n':
    types.UpdateColourDocument,
  '\n  mutation DeleteColour($id: ID!) {\n    deleteColour(id: $id)\n  }\n':
    types.DeleteColourDocument,
  '\n  mutation RestoreColour($id: ID!) {\n    restoreColour(id: $id) {\n      id\n      deletedAt\n    }\n  }\n':
    types.RestoreColourDocument,
  '\n  query CatalogObjects {\n    catalogObjects {\n      key\n      tableName\n      label\n      labelPlural\n      icon\n      isHidden\n      position\n    }\n  }\n':
    types.CatalogObjectsDocument,
  '\n  query Categories($first: Int, $after: String, $filter: CategoryFilterInput, $sort: [SortInput!]) {\n    categories(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          parentId\n          depth\n          isLeaf\n          shortDescription\n          position\n          isActive\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.CategoriesDocument,
  '\n  query Category($id: ID!) {\n    category(id: $id) {\n      id\n      code\n      name\n      slug\n      parentId\n      depth\n      isLeaf\n      shortDescription\n      description\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n':
    types.CategoryDocument,
  '\n  mutation CreateCategory($input: CreateCategoryInput!) {\n    createCategory(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateCategoryDocument,
  '\n  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {\n    updateCategory(id: $id, input: $input) {\n      id\n      name\n      shortDescription\n      isActive\n      updatedAt\n    }\n  }\n':
    types.UpdateCategoryDocument,
  '\n  mutation DeleteCategory($id: ID!) {\n    deleteCategory(id: $id)\n  }\n':
    types.DeleteCategoryDocument,
  '\n  mutation RestoreCategory($id: ID!) {\n    restoreCategory(id: $id) {\n      id\n      deletedAt\n    }\n  }\n':
    types.RestoreCategoryDocument,
  '\n  mutation BulkDeleteCategories($ids: [ID!]!) {\n    bulkDeleteCategories(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n':
    types.BulkDeleteCategoriesDocument,
  '\n  query CategoryTree($rootId: ID, $siteId: ID) {\n    categoryTree(rootId: $rootId, siteId: $siteId) {\n      id\n      code\n      name\n      slug\n      parentId\n      depth\n      path\n      urlPath\n      breadcrumb\n      position\n      isLeaf\n      directModelCount\n      branchModelCount\n    }\n  }\n':
    types.CategoryTreeDocument,
  '\n  query SpecAttributes(\n    $first: Int\n    $after: String\n    $filter: SpecAttributeFilterInput\n    $sort: [SortInput!]\n  ) {\n    specAttributes(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          dataTypeCode\n          groupId\n          unitId\n          isFilterable\n          isComparable\n          isKeySpec\n          isSearchable\n          isMultiValued\n          isRequired\n          position\n          isActive\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.SpecAttributesDocument,
  '\n  query SpecAttribute($id: ID!) {\n    specAttribute(id: $id) {\n      id\n      code\n      name\n      dataTypeCode\n      groupId\n      unitId\n      helpText\n      placeholder\n      isFilterable\n      isComparable\n      isKeySpec\n      isSearchable\n      isMultiValued\n      isRequired\n      position\n      isActive\n      deletedAt\n    }\n  }\n':
    types.SpecAttributeDocument,
  '\n  mutation CreateSpecAttribute($input: CreateSpecAttributeInput!) {\n    createSpecAttribute(input: $input) {\n      id\n      code\n      name\n    }\n  }\n':
    types.CreateSpecAttributeDocument,
  '\n  mutation UpdateSpecAttribute($id: ID!, $input: UpdateSpecAttributeInput!) {\n    updateSpecAttribute(id: $id, input: $input) {\n      id\n      name\n      helpText\n      isFilterable\n      isComparable\n      isKeySpec\n      isSearchable\n      isActive\n    }\n  }\n':
    types.UpdateSpecAttributeDocument,
  '\n  mutation DeleteSpecAttribute($id: ID!) {\n    deleteSpecAttribute(id: $id)\n  }\n':
    types.DeleteSpecAttributeDocument,
  '\n  query SpecGroups {\n    specGroups {\n      id\n      code\n      name\n      parentId\n      depth\n      path\n      position\n      isActive\n    }\n  }\n':
    types.SpecGroupsDocument,
  '\n  query Assets($first: Int, $after: String, $filter: AssetFilterInput) {\n    assets(first: $first, after: $after, filter: $filter) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          originalFilename\n          mimeType\n          byteSize\n          width\n          height\n          title\n          altText\n          uploadStatus\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n':
    types.AssetsDocument,
  '\n  mutation UpdateAsset($id: ID!, $input: UpdateAssetInput!) {\n    updateAsset(id: $id, input: $input) {\n      id\n      title\n      altText\n    }\n  }\n':
    types.UpdateAssetDocument,
  '\n  mutation DeleteAsset($id: ID!) {\n    deleteAsset(id: $id)\n  }\n':
    types.DeleteAssetDocument,
  '\n  query RecordNotes($objectKey: String!, $entityId: ID!) {\n    recordNotes(objectKey: $objectKey, entityId: $entityId) {\n      id\n      body\n      isPinned\n      createdAt\n      authorId\n      authorName\n    }\n  }\n':
    types.RecordNotesDocument,
  '\n  mutation AddRecordNote($objectKey: String!, $entityId: ID!, $body: String!) {\n    addRecordNote(objectKey: $objectKey, entityId: $entityId, body: $body) {\n      id\n      body\n      createdAt\n      authorName\n    }\n  }\n':
    types.AddRecordNoteDocument,
  '\n  mutation DeleteRecordNote($id: ID!) {\n    deleteRecordNote(id: $id)\n  }\n':
    types.DeleteRecordNoteDocument,
  '\n  query AuditTrail($filter: AuditFilterInput) {\n    auditTrail(filter: $filter) {\n      id\n      occurredAt\n      actorId\n      actorLabel\n      action\n      entityTable\n      changedFields\n      requestId\n    }\n  }\n':
    types.AuditTrailDocument,
  '\n  query Revisions($objectKey: String!, $entityId: ID!, $limit: Int) {\n    revisions(objectKey: $objectKey, entityId: $entityId, limit: $limit) {\n      id\n      revisionNo\n      changeNote\n      createdAt\n      createdBy\n    }\n  }\n':
    types.RevisionsDocument,
  '\n  query RevisionDiff($objectKey: String!, $fromRevisionId: ID!, $toRevisionId: ID!) {\n    revisionDiff(\n      objectKey: $objectKey\n      fromRevisionId: $fromRevisionId\n      toRevisionId: $toRevisionId\n    ) {\n      field\n      before\n      after\n    }\n  }\n':
    types.RevisionDiffDocument,
  '\n  mutation RestoreRevision($objectKey: String!, $revisionId: ID!) {\n    restoreRevision(objectKey: $objectKey, revisionId: $revisionId) {\n      objectKey\n      entityId\n    }\n  }\n':
    types.RestoreRevisionDocument,
  '\n  query Favourites {\n    favourites {\n      id\n      objectKey\n      entityId\n      viewId\n      label\n      position\n      folderId\n      folderName\n    }\n  }\n':
    types.FavouritesDocument,
  '\n  mutation AddFavourite($input: AddFavouriteInput!) {\n    addFavourite(input: $input) {\n      id\n      objectKey\n      entityId\n      label\n    }\n  }\n':
    types.AddFavouriteDocument,
  '\n  mutation RemoveFavourite($id: ID!) {\n    removeFavourite(id: $id)\n  }\n':
    types.RemoveFavouriteDocument
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation Login($input: LoginInput!) {\n    login(input: $input) {\n      accessToken\n      expiresIn\n      user {\n        ...SessionUser\n      }\n    }\n  }\n'
): typeof import('./graphql').LoginDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RefreshToken {\n    refreshToken {\n      accessToken\n      expiresIn\n      user {\n        ...SessionUser\n      }\n    }\n  }\n'
): typeof import('./graphql').RefreshTokenDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation Logout {\n    logout\n  }\n'
): typeof import('./graphql').LogoutDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation LogoutAll {\n    logoutAll\n  }\n'
): typeof import('./graphql').LogoutAllDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Me {\n    me {\n      ...SessionUser\n    }\n  }\n'
): typeof import('./graphql').MeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  fragment SessionUser on AuthUser {\n    id\n    email\n    fullName\n    isSuperadmin\n    roles\n    permissions\n    siteIds\n  }\n'
): typeof import('./graphql').SessionUserFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Enquiries($first: Int, $after: String, $filter: EnquiryFilterInput, $sort: [SortInput!]) {\n    enquiries(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          name\n          phone\n          email\n          company\n          city\n          message\n          statusCode\n          source\n          assignedTo\n          modelId\n          respondedAt\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').EnquiriesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Enquiry($id: ID!) {\n    enquiry(id: $id) {\n      id\n      name\n      phone\n      email\n      company\n      city\n      message\n      statusCode\n      source\n      referrer\n      utm\n      assignedTo\n      modelId\n      variantId\n      respondedAt\n      closedAt\n      createdAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').EnquiryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteEnquiry($id: ID!) {\n    deleteEnquiry(id: $id)\n  }\n'
): typeof import('./graphql').DeleteEnquiryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query EnquiryStatuses {\n    enquiryStatuses {\n      code\n      name\n      description\n      colour\n      isDefault\n      isTerminal\n      isWon\n      position\n    }\n  }\n'
): typeof import('./graphql').EnquiryStatusesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation ChangeEnquiryStatus($enquiryId: ID!, $statusCode: String!, $note: String) {\n    changeEnquiryStatus(enquiryId: $enquiryId, statusCode: $statusCode, note: $note) {\n      id\n      statusCode\n      respondedAt\n    }\n  }\n'
): typeof import('./graphql').ChangeEnquiryStatusDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Redirects($first: Int, $after: String, $filter: RedirectFilterInput, $sort: [SortInput!]) {\n    redirects(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          fromPath\n          toPath\n          statusCode\n          isRegex\n          isActive\n          hitCount\n          lastHitAt\n          note\n          siteId\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').RedirectsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Redirect($id: ID!) {\n    redirect(id: $id) {\n      id\n      fromPath\n      toPath\n      statusCode\n      isRegex\n      isActive\n      hitCount\n      lastHitAt\n      note\n      siteId\n      updatedAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RedirectDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateRedirect($input: CreateRedirectInput!) {\n    createRedirect(input: $input) {\n      id\n      fromPath\n      toPath\n    }\n  }\n'
): typeof import('./graphql').CreateRedirectDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateRedirect($id: ID!, $input: UpdateRedirectInput!) {\n    updateRedirect(id: $id, input: $input) {\n      id\n      toPath\n      statusCode\n      isRegex\n      isActive\n      note\n      updatedAt\n    }\n  }\n'
): typeof import('./graphql').UpdateRedirectDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteRedirect($id: ID!) {\n    deleteRedirect(id: $id)\n  }\n'
): typeof import('./graphql').DeleteRedirectDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreRedirect($id: ID!) {\n    restoreRedirect(id: $id) {\n      id\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RestoreRedirectDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation BulkDeleteRedirects($ids: [ID!]!) {\n    bulkDeleteRedirects(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n'
): typeof import('./graphql').BulkDeleteRedirectsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query AdminUsers(\n    $first: Int\n    $after: String\n    $filter: AdminUserFilterInput\n    $sort: [SortInput!]\n  ) {\n    adminUsers(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          email\n          fullName\n          phone\n          jobTitle\n          timezone\n          isActive\n          isSuperadmin\n          lastLoginAt\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').AdminUsersDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query AdminUser($id: ID!) {\n    adminUser(id: $id) {\n      id\n      email\n      fullName\n      phone\n      jobTitle\n      timezone\n      isActive\n      isSuperadmin\n      lastLoginAt\n      createdAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').AdminUserDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateAdminUser($input: CreateAdminUserInput!) {\n    createAdminUser(input: $input) {\n      id\n      email\n      fullName\n    }\n  }\n'
): typeof import('./graphql').CreateAdminUserDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateAdminUser($id: ID!, $input: UpdateAdminUserInput!) {\n    updateAdminUser(id: $id, input: $input) {\n      id\n      fullName\n      phone\n      jobTitle\n      timezone\n    }\n  }\n'
): typeof import('./graphql').UpdateAdminUserDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteAdminUser($id: ID!) {\n    deleteAdminUser(id: $id)\n  }\n'
): typeof import('./graphql').DeleteAdminUserDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Units {\n    units {\n      id\n      code\n      name\n      symbol\n      quantityKind\n      baseUnitId\n      toBaseFactor\n      position\n      isActive\n    }\n  }\n'
): typeof import('./graphql').UnitsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateUnit($input: CreateUnitInput!) {\n    createUnit(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateUnitDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Sites {\n    sites {\n      id\n      code\n      name\n      primaryDomain\n      tagline\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').SitesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Site($id: ID!) {\n    site(id: $id) {\n      id\n      code\n      name\n      primaryDomain\n      tagline\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').SiteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateSite($input: CreateSiteInput!) {\n    createSite(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateSiteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateSite($id: ID!, $input: UpdateSiteInput!) {\n    updateSite(id: $id, input: $input) {\n      id\n      name\n      primaryDomain\n      tagline\n      isActive\n      updatedAt\n    }\n  }\n'
): typeof import('./graphql').UpdateSiteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteSite($id: ID!) {\n    deleteSite(id: $id)\n  }\n'
): typeof import('./graphql').DeleteSiteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreSite($id: ID!) {\n    restoreSite(id: $id) {\n      id\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RestoreSiteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Roles {\n    roles {\n      id\n      code\n      name\n      description\n      isSystem\n      position\n    }\n  }\n'
): typeof import('./graphql').RolesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateRole($input: CreateRoleInput!) {\n    createRole(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateRoleDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Brands($first: Int, $after: String, $filter: BrandFilterInput, $sort: [SortInput!]) {\n    brands(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          legalName\n          countryCode\n          websiteUrl\n          shortDescription\n          foundedYear\n          position\n          isActive\n          createdAt\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').BrandsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Brand($id: ID!) {\n    brand(id: $id) {\n      id\n      code\n      name\n      slug\n      legalName\n      countryCode\n      websiteUrl\n      shortDescription\n      description\n      foundedYear\n      position\n      isActive\n      createdAt\n      updatedAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').BrandDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateBrand($input: CreateBrandInput!) {\n    createBrand(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateBrandDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateBrand($id: ID!, $input: UpdateBrandInput!) {\n    updateBrand(id: $id, input: $input) {\n      id\n      code\n      name\n      slug\n      legalName\n      countryCode\n      websiteUrl\n      shortDescription\n      foundedYear\n      position\n      isActive\n      updatedAt\n    }\n  }\n'
): typeof import('./graphql').UpdateBrandDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteBrand($id: ID!) {\n    deleteBrand(id: $id)\n  }\n'
): typeof import('./graphql').DeleteBrandDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreBrand($id: ID!) {\n    restoreBrand(id: $id) {\n      id\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RestoreBrandDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation ReorderBrands($items: [ReorderItemInput!]!) {\n    reorderBrands(items: $items) {\n      succeeded\n      failed\n    }\n  }\n'
): typeof import('./graphql').ReorderBrandsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation BulkDeleteBrands($ids: [ID!]!) {\n    bulkDeleteBrands(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n'
): typeof import('./graphql').BulkDeleteBrandsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Models($first: Int, $after: String, $filter: ModelFilterInput, $sort: [SortInput!]) {\n    models(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          modelNumber\n          launchYear\n          summary\n          position\n          isActive\n          isDiscontinued\n          isNewArrival\n          brandId\n          categoryId\n          brand {\n            id\n            name\n          }\n          category {\n            id\n            name\n          }\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').ModelsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Model($id: ID!) {\n    model(id: $id) {\n      id\n      code\n      name\n      slug\n      modelNumber\n      launchYear\n      summary\n      description\n      position\n      isActive\n      isDiscontinued\n      isNewArrival\n      brandId\n      categoryId\n      specSnapshot\n      updatedAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').ModelDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateModel($input: CreateModelInput!) {\n    createModel(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateModelDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateModel($id: ID!, $input: UpdateModelInput!) {\n    updateModel(id: $id, input: $input) {\n      id\n      name\n      modelNumber\n      launchYear\n      summary\n      isActive\n      isDiscontinued\n      isNewArrival\n      updatedAt\n    }\n  }\n'
): typeof import('./graphql').UpdateModelDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteModel($id: ID!) {\n    deleteModel(id: $id)\n  }\n'
): typeof import('./graphql').DeleteModelDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreModel($id: ID!) {\n    restoreModel(id: $id) {\n      id\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RestoreModelDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation BulkDeleteModels($ids: [ID!]!) {\n    bulkDeleteModels(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n'
): typeof import('./graphql').BulkDeleteModelsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Variants($first: Int, $after: String, $filter: VariantFilterInput, $sort: [SortInput!]) {\n    variants(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          sku\n          summary\n          position\n          isDefault\n          isActive\n          modelId\n          model {\n            id\n            name\n          }\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').VariantsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Variant($id: ID!) {\n    variant(id: $id) {\n      id\n      code\n      name\n      slug\n      sku\n      summary\n      position\n      isDefault\n      isActive\n      modelId\n      specSnapshot\n      updatedAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').VariantDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateVariant($input: CreateVariantInput!) {\n    createVariant(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateVariantDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateVariant($id: ID!, $input: UpdateVariantInput!) {\n    updateVariant(id: $id, input: $input) {\n      id\n      name\n      sku\n      summary\n      isActive\n      updatedAt\n    }\n  }\n'
): typeof import('./graphql').UpdateVariantDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteVariant($id: ID!) {\n    deleteVariant(id: $id)\n  }\n'
): typeof import('./graphql').DeleteVariantDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreVariant($id: ID!) {\n    restoreVariant(id: $id) {\n      id\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RestoreVariantDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Colours($first: Int, $after: String, $filter: ColourFilterInput) {\n    colours(first: $first, after: $after, filter: $filter) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          hex\n          hexSecondary\n          finish\n          position\n          isActive\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').ColoursDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Colour($id: ID!) {\n    colour(id: $id) {\n      id\n      code\n      name\n      hex\n      hexSecondary\n      finish\n      position\n      isActive\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').ColourDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateColour($input: CreateColourInput!) {\n    createColour(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateColourDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateColour($id: ID!, $input: UpdateColourInput!) {\n    updateColour(id: $id, input: $input) {\n      id\n      name\n      hex\n      hexSecondary\n      finish\n      isActive\n    }\n  }\n'
): typeof import('./graphql').UpdateColourDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteColour($id: ID!) {\n    deleteColour(id: $id)\n  }\n'
): typeof import('./graphql').DeleteColourDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreColour($id: ID!) {\n    restoreColour(id: $id) {\n      id\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RestoreColourDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query CatalogObjects {\n    catalogObjects {\n      key\n      tableName\n      label\n      labelPlural\n      icon\n      isHidden\n      position\n    }\n  }\n'
): typeof import('./graphql').CatalogObjectsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Categories($first: Int, $after: String, $filter: CategoryFilterInput, $sort: [SortInput!]) {\n    categories(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          slug\n          parentId\n          depth\n          isLeaf\n          shortDescription\n          position\n          isActive\n          updatedAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').CategoriesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Category($id: ID!) {\n    category(id: $id) {\n      id\n      code\n      name\n      slug\n      parentId\n      depth\n      isLeaf\n      shortDescription\n      description\n      position\n      isActive\n      updatedAt\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').CategoryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateCategory($input: CreateCategoryInput!) {\n    createCategory(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateCategoryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {\n    updateCategory(id: $id, input: $input) {\n      id\n      name\n      shortDescription\n      isActive\n      updatedAt\n    }\n  }\n'
): typeof import('./graphql').UpdateCategoryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteCategory($id: ID!) {\n    deleteCategory(id: $id)\n  }\n'
): typeof import('./graphql').DeleteCategoryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreCategory($id: ID!) {\n    restoreCategory(id: $id) {\n      id\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').RestoreCategoryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation BulkDeleteCategories($ids: [ID!]!) {\n    bulkDeleteCategories(ids: $ids) {\n      requested\n      succeeded\n      failed\n      failures {\n        id\n        reason\n      }\n    }\n  }\n'
): typeof import('./graphql').BulkDeleteCategoriesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query CategoryTree($rootId: ID, $siteId: ID) {\n    categoryTree(rootId: $rootId, siteId: $siteId) {\n      id\n      code\n      name\n      slug\n      parentId\n      depth\n      path\n      urlPath\n      breadcrumb\n      position\n      isLeaf\n      directModelCount\n      branchModelCount\n    }\n  }\n'
): typeof import('./graphql').CategoryTreeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query SpecAttributes(\n    $first: Int\n    $after: String\n    $filter: SpecAttributeFilterInput\n    $sort: [SortInput!]\n  ) {\n    specAttributes(first: $first, after: $after, filter: $filter, sort: $sort) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          code\n          name\n          dataTypeCode\n          groupId\n          unitId\n          isFilterable\n          isComparable\n          isKeySpec\n          isSearchable\n          isMultiValued\n          isRequired\n          position\n          isActive\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').SpecAttributesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query SpecAttribute($id: ID!) {\n    specAttribute(id: $id) {\n      id\n      code\n      name\n      dataTypeCode\n      groupId\n      unitId\n      helpText\n      placeholder\n      isFilterable\n      isComparable\n      isKeySpec\n      isSearchable\n      isMultiValued\n      isRequired\n      position\n      isActive\n      deletedAt\n    }\n  }\n'
): typeof import('./graphql').SpecAttributeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateSpecAttribute($input: CreateSpecAttributeInput!) {\n    createSpecAttribute(input: $input) {\n      id\n      code\n      name\n    }\n  }\n'
): typeof import('./graphql').CreateSpecAttributeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateSpecAttribute($id: ID!, $input: UpdateSpecAttributeInput!) {\n    updateSpecAttribute(id: $id, input: $input) {\n      id\n      name\n      helpText\n      isFilterable\n      isComparable\n      isKeySpec\n      isSearchable\n      isActive\n    }\n  }\n'
): typeof import('./graphql').UpdateSpecAttributeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteSpecAttribute($id: ID!) {\n    deleteSpecAttribute(id: $id)\n  }\n'
): typeof import('./graphql').DeleteSpecAttributeDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query SpecGroups {\n    specGroups {\n      id\n      code\n      name\n      parentId\n      depth\n      path\n      position\n      isActive\n    }\n  }\n'
): typeof import('./graphql').SpecGroupsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Assets($first: Int, $after: String, $filter: AssetFilterInput) {\n    assets(first: $first, after: $after, filter: $filter) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          id\n          originalFilename\n          mimeType\n          byteSize\n          width\n          height\n          title\n          altText\n          uploadStatus\n          createdAt\n          deletedAt\n        }\n      }\n    }\n  }\n'
): typeof import('./graphql').AssetsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateAsset($id: ID!, $input: UpdateAssetInput!) {\n    updateAsset(id: $id, input: $input) {\n      id\n      title\n      altText\n    }\n  }\n'
): typeof import('./graphql').UpdateAssetDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteAsset($id: ID!) {\n    deleteAsset(id: $id)\n  }\n'
): typeof import('./graphql').DeleteAssetDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query RecordNotes($objectKey: String!, $entityId: ID!) {\n    recordNotes(objectKey: $objectKey, entityId: $entityId) {\n      id\n      body\n      isPinned\n      createdAt\n      authorId\n      authorName\n    }\n  }\n'
): typeof import('./graphql').RecordNotesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation AddRecordNote($objectKey: String!, $entityId: ID!, $body: String!) {\n    addRecordNote(objectKey: $objectKey, entityId: $entityId, body: $body) {\n      id\n      body\n      createdAt\n      authorName\n    }\n  }\n'
): typeof import('./graphql').AddRecordNoteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteRecordNote($id: ID!) {\n    deleteRecordNote(id: $id)\n  }\n'
): typeof import('./graphql').DeleteRecordNoteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query AuditTrail($filter: AuditFilterInput) {\n    auditTrail(filter: $filter) {\n      id\n      occurredAt\n      actorId\n      actorLabel\n      action\n      entityTable\n      changedFields\n      requestId\n    }\n  }\n'
): typeof import('./graphql').AuditTrailDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Revisions($objectKey: String!, $entityId: ID!, $limit: Int) {\n    revisions(objectKey: $objectKey, entityId: $entityId, limit: $limit) {\n      id\n      revisionNo\n      changeNote\n      createdAt\n      createdBy\n    }\n  }\n'
): typeof import('./graphql').RevisionsDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query RevisionDiff($objectKey: String!, $fromRevisionId: ID!, $toRevisionId: ID!) {\n    revisionDiff(\n      objectKey: $objectKey\n      fromRevisionId: $fromRevisionId\n      toRevisionId: $toRevisionId\n    ) {\n      field\n      before\n      after\n    }\n  }\n'
): typeof import('./graphql').RevisionDiffDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RestoreRevision($objectKey: String!, $revisionId: ID!) {\n    restoreRevision(objectKey: $objectKey, revisionId: $revisionId) {\n      objectKey\n      entityId\n    }\n  }\n'
): typeof import('./graphql').RestoreRevisionDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query Favourites {\n    favourites {\n      id\n      objectKey\n      entityId\n      viewId\n      label\n      position\n      folderId\n      folderName\n    }\n  }\n'
): typeof import('./graphql').FavouritesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation AddFavourite($input: AddFavouriteInput!) {\n    addFavourite(input: $input) {\n      id\n      objectKey\n      entityId\n      label\n    }\n  }\n'
): typeof import('./graphql').AddFavouriteDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation RemoveFavourite($id: ID!) {\n    removeFavourite(id: $id)\n  }\n'
): typeof import('./graphql').RemoveFavouriteDocument;

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

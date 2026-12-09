/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = {
  [_ in K]?: never;
};
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: string; output: string };
  /** A field whose value conforms to the standard internet email address format as specified in HTML Spec: https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address. */
  EmailAddress: { input: string; output: string };
  /** The `JSONObject` scalar type represents JSON objects as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSONObject: { input: Record<string, unknown>; output: Record<string, unknown> };
};

export type AddExternalMediaInput = {
  /** video, spin360, virtual_tour, document, other */
  kind: Scalars['String']['input'];
  ownerId: Scalars['ID']['input'];
  ownerType: AssetOwnerType;
  position?: InputMaybe<Scalars['Float']['input']>;
  posterAssetId?: InputMaybe<Scalars['ID']['input']>;
  /** youtube, vimeo, sirv, … */
  provider: Scalars['String']['input'];
  siteId?: InputMaybe<Scalars['ID']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  url: Scalars['String']['input'];
};

export type AddFavouriteInput = {
  entityId?: InputMaybe<Scalars['ID']['input']>;
  folderId?: InputMaybe<Scalars['ID']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  objectKey?: InputMaybe<Scalars['String']['input']>;
  /** Favourite a view instead of a record. */
  viewId?: InputMaybe<Scalars['ID']['input']>;
};

export type AddSiteDomainInput = {
  domain: Scalars['String']['input'];
  isCanonical?: InputMaybe<Scalars['Boolean']['input']>;
  redirectsToCanonical?: InputMaybe<Scalars['Boolean']['input']>;
  siteId: Scalars['ID']['input'];
};

export type AddSpinFrameInput = {
  assetId: Scalars['ID']['input'];
  rowIndex?: InputMaybe<Scalars['Int']['input']>;
  seq: Scalars['Int']['input'];
  spinSetId: Scalars['ID']['input'];
};

/** Build and runtime information for the admin API. */
export type AdminApiInfo = {
  environment: Scalars['String']['output'];
  name: Scalars['String']['output'];
  serverTime: Scalars['DateTime']['output'];
  version: Scalars['String']['output'];
};

/** A live or expired login. Revoking one is what makes logout real, since a JWT cannot be recalled. */
export type AdminSessionDto = {
  createdAt: Scalars['DateTime']['output'];
  expiresAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  ip: Maybe<Scalars['String']['output']>;
  lastSeenAt: Maybe<Scalars['DateTime']['output']>;
  revokedAt: Maybe<Scalars['DateTime']['output']>;
  userAgent: Maybe<Scalars['String']['output']>;
};

export type AdminUserConnection = {
  edges: Array<AdminUserDtoEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

/** An admin panel account. */
export type AdminUserDto = {
  avatarAssetId: Maybe<Scalars['ID']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['EmailAddress']['output'];
  fullName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  /** Bypasses every permission check. Granted by holding super_admin, never set directly. */
  isSuperadmin: Scalars['Boolean']['output'];
  jobTitle: Maybe<Scalars['String']['output']>;
  lastLoginAt: Maybe<Scalars['DateTime']['output']>;
  phone: Maybe<Scalars['String']['output']>;
  roles: Array<RoleDto>;
  /** Empty means every site, which is the convention SiteAccessGuard implements. */
  siteAccess: Array<SiteAccessDto>;
  timezone: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type AdminUserDtoEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: AdminUserDto;
};

export type AdminUserFilterInput = {
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  roleCode?: InputMaybe<Scalars['String']['input']>;
  /** Matches name or email. */
  search?: InputMaybe<Scalars['String']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

/** A file in object storage, deduplicated by SHA-256. */
export type Asset = {
  altText: Maybe<Scalars['String']['output']>;
  blurhash: Maybe<Scalars['String']['output']>;
  bucketId: Scalars['ID']['output'];
  byteSize: Scalars['Int']['output'];
  caption: Maybe<Scalars['String']['output']>;
  /** Hex SHA-256. Unique - the same file is never stored twice. */
  checksum: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  durationMs: Maybe<Scalars['Int']['output']>;
  height: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  metadata: Scalars['JSONObject']['output'];
  mimeType: Scalars['String']['output'];
  objectKey: Scalars['String']['output'];
  originalFilename: Scalars['String']['output'];
  pageCount: Maybe<Scalars['Int']['output']>;
  title: Maybe<Scalars['String']['output']>;
  uploadStatus: Scalars['String']['output'];
  width: Maybe<Scalars['Int']['output']>;
};

/** An asset attached to an entity in a particular role. */
export type AssetAttachment = {
  altText: Maybe<Scalars['String']['output']>;
  assetId: Scalars['ID']['output'];
  byteSize: Scalars['Int']['output'];
  caption: Maybe<Scalars['String']['output']>;
  isPrimary: Scalars['Boolean']['output'];
  mediaKind: Scalars['String']['output'];
  mimeType: Scalars['String']['output'];
  originalFilename: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  roleCode: Scalars['String']['output'];
  roleName: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type AssetConnection = {
  edges: Array<AssetEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type AssetEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Asset;
};

export type AssetFilterInput = {
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  /** Matches filename, title or alt text. */
  search?: InputMaybe<Scalars['String']['input']>;
  uploadStatus?: InputMaybe<Scalars['String']['input']>;
};

/** A folder in the media library. */
export type AssetFolderDto = {
  depth: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  parentId: Maybe<Scalars['ID']['output']>;
  /** Materialised ltree path, maintained by trigger. */
  path: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
};

export type AssetOwnerType = 'brand' | 'category' | 'model' | 'variant';

/** A derived file - thumbnail, WebP conversion, poster frame. Registered by whatever produced it, not generated here. */
export type AssetRenditionDto = {
  assetId: Scalars['ID']['output'];
  bucketId: Scalars['ID']['output'];
  byteSize: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  height: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  /** thumb, medium, webp, poster … */
  kind: Scalars['String']['output'];
  mimeType: Scalars['String']['output'];
  objectKey: Scalars['String']['output'];
  width: Maybe<Scalars['Int']['output']>;
};

/** What a file is used for: gallery, brochure, spin frame, … */
export type AssetRole = {
  allowsMany: Scalars['Boolean']['output'];
  code: Scalars['String']['output'];
  mediaKind: Scalars['String']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
};

/** An asset with its public URL resolved from the bucket. */
export type AssetWithUrl = {
  altText: Maybe<Scalars['String']['output']>;
  assetId: Scalars['ID']['output'];
  blurhash: Maybe<Scalars['String']['output']>;
  byteSize: Scalars['Int']['output'];
  durationMs: Maybe<Scalars['Int']['output']>;
  height: Maybe<Scalars['Int']['output']>;
  mimeType: Scalars['String']['output'];
  /** CDN URL when configured, origin otherwise. */
  url: Scalars['String']['output'];
  width: Maybe<Scalars['Int']['output']>;
};

export type AssignColourInput = {
  colorId: Scalars['ID']['input'];
  hexOverride?: InputMaybe<Scalars['String']['input']>;
  imageAssetId?: InputMaybe<Scalars['ID']['input']>;
  marketingName?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  variantId: Scalars['ID']['input'];
};

export type AttachAssetInput = {
  assetId: Scalars['ID']['input'];
  caption?: InputMaybe<Scalars['String']['input']>;
  /** For a variant image: which colourway it shows. */
  colorId?: InputMaybe<Scalars['ID']['input']>;
  /** At most one primary per owner and role. */
  isPrimary?: InputMaybe<Scalars['Boolean']['input']>;
  ownerId: Scalars['ID']['input'];
  ownerType: AssetOwnerType;
  position?: InputMaybe<Scalars['Float']['input']>;
  /** gallery, brochure, catalog, spec_sheet, video, … */
  roleCode: Scalars['String']['input'];
  /** Restricts the file to one site. */
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

/** Attaches a specification to a category. */
export type AttachSpecToCategoryInput = {
  attributeId: Scalars['ID']['input'];
  categoryId: Scalars['ID']['input'];
  isFilterableOverride?: InputMaybe<Scalars['Boolean']['input']>;
  /** Descendant categories inherit this attachment. */
  isInheritedByChildren?: InputMaybe<Scalars['Boolean']['input']>;
  isKeySpecOverride?: InputMaybe<Scalars['Boolean']['input']>;
  isRequired?: InputMaybe<Scalars['Boolean']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
};

/** Before/after payloads for one audit entry. */
export type AuditEntryDetail = {
  action: Scalars['String']['output'];
  changedFields: Maybe<Array<Scalars['String']['output']>>;
  entityId: Maybe<Scalars['ID']['output']>;
  entityTable: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  newData: Maybe<Scalars['JSONObject']['output']>;
  occurredAt: Scalars['DateTime']['output'];
  oldData: Maybe<Scalars['JSONObject']['output']>;
};

/** One row of the audit trail. Written by trigger, so it records what actually happened to the table rather than what a service intended. */
export type AuditEntryDto = {
  action: Scalars['String']['output'];
  actorId: Maybe<Scalars['ID']['output']>;
  /** Actor name captured at the time. */
  actorLabel: Maybe<Scalars['String']['output']>;
  changedFields: Maybe<Array<Scalars['String']['output']>>;
  entityId: Maybe<Scalars['ID']['output']>;
  entityTable: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  objectKey: Maybe<Scalars['String']['output']>;
  occurredAt: Scalars['DateTime']['output'];
  /** Ties the change back to a request log line. */
  requestId: Maybe<Scalars['String']['output']>;
};

export type AuditFilterInput = {
  /** insert, update, delete. */
  action?: InputMaybe<Scalars['String']['input']>;
  actorId?: InputMaybe<Scalars['ID']['input']>;
  after?: InputMaybe<Scalars['DateTime']['input']>;
  before?: InputMaybe<Scalars['DateTime']['input']>;
  entityId?: InputMaybe<Scalars['ID']['input']>;
  /** Capped at 200. */
  limit?: InputMaybe<Scalars['Int']['input']>;
  objectKey?: InputMaybe<Scalars['String']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

/** Result of a successful sign-in or token refresh. */
export type AuthPayload = {
  /** Short-lived JWT for the Authorization header. */
  accessToken: Scalars['String']['output'];
  /** Access token lifetime, in seconds. */
  expiresIn: Scalars['Float']['output'];
  user: AuthUser;
};

/** The signed-in administrator. */
export type AuthUser = {
  email: Scalars['EmailAddress']['output'];
  fullName: Scalars['String']['output'];
  id: Scalars['String']['output'];
  isSuperadmin: Scalars['Boolean']['output'];
  /** Permission codes, as <resource>.<action>. */
  permissions: Array<Scalars['String']['output']>;
  /** Role codes held by this user. */
  roles: Array<Scalars['String']['output']>;
  /** Sites this user may access. An empty list means every site. */
  siteIds: Array<Scalars['String']['output']>;
};

/** A manufacturer. Global: KUBOTA exists exactly once and is linked into every category it is offered in. */
export type Brand = {
  bannerAssetId: Maybe<Scalars['ID']['output']>;
  categories: Array<Category>;
  /** Globally unique. Enforces no-duplicate-brands. */
  code: Scalars['String']['output'];
  /** ISO 3166-1 alpha-2. */
  countryCode: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  description: Maybe<Scalars['String']['output']>;
  foundedYear: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  legalName: Maybe<Scalars['String']['output']>;
  logoAssetId: Maybe<Scalars['ID']['output']>;
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
  shortDescription: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  websiteUrl: Maybe<Scalars['String']['output']>;
};

export type BrandConnection = {
  edges: Array<BrandEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type BrandEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Brand;
};

export type BrandFilterInput = {
  /** Brands offered in this category. */
  categoryId?: InputMaybe<Scalars['ID']['input']>;
  countryCode?: InputMaybe<Scalars['String']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Full-text search over name and description. */
  search?: InputMaybe<Scalars['String']['input']>;
  /** Brands published on this site. */
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

/** A brand offered in a category, with its model count. */
export type BrandInCategory = {
  brandId: Scalars['ID']['output'];
  brandName: Scalars['String']['output'];
  brandSlug: Scalars['String']['output'];
  categoryId: Scalars['ID']['output'];
  isFeatured: Scalars['Boolean']['output'];
  /** Active models this brand has in this category. */
  modelCount: Scalars['Int']['output'];
  position: Scalars['Float']['output'];
};

/** Per-site publication settings for a brand. */
export type BrandSitePublication = {
  brandId: Scalars['ID']['output'];
  isFeatured: Scalars['Boolean']['output'];
  isPublished: Scalars['Boolean']['output'];
  metaDescription: Maybe<Scalars['String']['output']>;
  metaTitle: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  publishedAt: Maybe<Scalars['DateTime']['output']>;
  siteId: Scalars['ID']['output'];
  slugOverride: Maybe<Scalars['String']['output']>;
};

/** One row that could not be processed. */
export type BulkFailure = {
  /** Stable error code, if classified. */
  code: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  /** Client-safe reason this row failed. */
  reason: Scalars['String']['output'];
};

/** Outcome of a bulk operation. */
export type BulkResult = {
  failed: Scalars['Int']['output'];
  failures: Array<BulkFailure>;
  requested: Scalars['Int']['output'];
  succeeded: Scalars['Int']['output'];
  /** Ids that were processed successfully. */
  succeededIds: Array<Scalars['ID']['output']>;
};

/** A registered entity type. The admin UI builds its navigation from this. */
export type CatalogObjectMetaDto = {
  icon: Maybe<Scalars['String']['output']>;
  isHidden: Scalars['Boolean']['output'];
  /** Stable key used everywhere in this module, e.g. "model". */
  key: Scalars['String']['output'];
  label: Scalars['String']['output'];
  labelPlural: Scalars['String']['output'];
  position: Scalars['Int']['output'];
  tableName: Scalars['String']['output'];
};

/** A node in the n-level category tree. */
export type Category = {
  bannerAssetId: Maybe<Scalars['ID']['output']>;
  children: Array<Category>;
  /** Globally unique stable identifier. */
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  /** 0 for a root category. */
  depth: Scalars['Int']['output'];
  description: Maybe<Scalars['String']['output']>;
  displayConfig: Scalars['JSONObject']['output'];
  iconAssetId: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  /** True when this node has no children. */
  isLeaf: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  parent: Maybe<Category>;
  parentId: Maybe<Scalars['ID']['output']>;
  /** Materialized ltree path, e.g. "agriculture.tractor". Maintained by trigger. */
  path: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  shortDescription: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type CategoryConnection = {
  edges: Array<CategoryEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type CategoryEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Category;
};

export type CategoryFilterInput = {
  depth?: InputMaybe<Scalars['Int']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isLeaf?: InputMaybe<Scalars['Boolean']['input']>;
  /** Direct children of this node only. */
  parentId?: InputMaybe<Scalars['ID']['input']>;
  /** Full-text search over name and description. */
  search?: InputMaybe<Scalars['String']['input']>;
  /** Published on this site. */
  siteId?: InputMaybe<Scalars['ID']['input']>;
  /** Whole branch under this ltree path, e.g. "agriculture". */
  underPath?: InputMaybe<Scalars['String']['input']>;
};

/** Per-site publication settings for a category. */
export type CategorySitePublication = {
  categoryId: Scalars['ID']['output'];
  isFeatured: Scalars['Boolean']['output'];
  isPublished: Scalars['Boolean']['output'];
  metaDescription: Maybe<Scalars['String']['output']>;
  metaTitle: Maybe<Scalars['String']['output']>;
  ogImageAssetId: Maybe<Scalars['ID']['output']>;
  position: Scalars['Float']['output'];
  publishedAt: Maybe<Scalars['DateTime']['output']>;
  showInFooter: Scalars['Boolean']['output'];
  showInMenu: Scalars['Boolean']['output'];
  siteId: Scalars['ID']['output'];
  /** Overrides the base slug on this site. */
  slugOverride: Maybe<Scalars['String']['output']>;
};

/** A category with its ancestry and counts resolved. */
export type CategoryTreeNode = {
  /** Models anywhere in this branch. */
  branchModelCount: Scalars['Int']['output'];
  /** Names from the root down to this node. */
  breadcrumb: Array<Scalars['String']['output']>;
  /** Direct children, ordered by position. */
  children: Array<CategoryTreeNode>;
  code: Scalars['String']['output'];
  depth: Scalars['Int']['output'];
  /** Models whose primary category is this node. */
  directModelCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  isLeaf: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  parentId: Maybe<Scalars['ID']['output']>;
  path: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  slug: Scalars['String']['output'];
  /** URL path built from the slug trail. */
  urlPath: Scalars['String']['output'];
};

/** A colour, defined once globally and shared by every variant that offers it. */
export type Colour = {
  code: Scalars['String']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  /** solid, metallic, matte, pearl, gloss, dual_tone */
  finish: Scalars['String']['output'];
  hex: Maybe<Scalars['String']['output']>;
  /** Second colour of a dual-tone finish. */
  hexSecondary: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
};

export type ColourConnection = {
  edges: Array<ColourEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type ColourEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Colour;
};

export type ColourFilterInput = {
  finish?: InputMaybe<Scalars['String']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
};

/** A variant that offers a given colour. */
export type ColourUsage = {
  marketingName: Maybe<Scalars['String']['output']>;
  modelName: Scalars['String']['output'];
  variantId: Scalars['ID']['output'];
  variantName: Scalars['String']['output'];
};

/** Side-by-side comparison of up to four variants. */
export type CompareResult = {
  differingCount: Scalars['Int']['output'];
  rows: Array<CompareRow>;
  variantIds: Array<Scalars['ID']['output']>;
  variantNames: Array<Scalars['String']['output']>;
};

/** One row of a comparison table, aligned across variants. */
export type CompareRow = {
  attributeCode: Scalars['String']['output'];
  attributeId: Scalars['ID']['output'];
  attributeName: Scalars['String']['output'];
  /** True when the variants do not all agree on this row. */
  differs: Scalars['Boolean']['output'];
  groupName: Scalars['String']['output'];
  groupPath: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  /** Display value per variant, in the order the ids were supplied. Empty when absent. */
  values: Array<Scalars['String']['output']>;
};

export type CreateAdminUserInput = {
  email: Scalars['EmailAddress']['input'];
  fullName: Scalars['String']['input'];
  jobTitle?: InputMaybe<Scalars['String']['input']>;
  /** At least 12 characters. Hashed with argon2id, never stored. */
  password: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  roleCodes?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Empty or omitted means every site - see SiteAccessGuard. */
  siteIds?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type CreateBrandInput = {
  bannerAssetId?: InputMaybe<Scalars['ID']['input']>;
  code: Scalars['String']['input'];
  countryCode?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  foundedYear?: InputMaybe<Scalars['Int']['input']>;
  legalName?: InputMaybe<Scalars['String']['input']>;
  logoAssetId?: InputMaybe<Scalars['ID']['input']>;
  name: Scalars['String']['input'];
  position?: InputMaybe<Scalars['Float']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  websiteUrl?: InputMaybe<Scalars['String']['input']>;
};

export type CreateCategoryInput = {
  bannerAssetId?: InputMaybe<Scalars['ID']['input']>;
  code: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  displayConfig?: InputMaybe<Scalars['JSONObject']['input']>;
  iconAssetId?: InputMaybe<Scalars['ID']['input']>;
  name: Scalars['String']['input'];
  /** Omit for a root category. */
  parentId?: InputMaybe<Scalars['ID']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  /** Derived from the name when omitted. */
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type CreateColourInput = {
  code: Scalars['String']['input'];
  finish?: InputMaybe<Scalars['String']['input']>;
  hex?: InputMaybe<Scalars['String']['input']>;
  hexSecondary?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  position?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateLocaleInput = {
  code: Scalars['String']['input'];
  name: Scalars['String']['input'];
  nativeName?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  textDirection?: InputMaybe<Scalars['String']['input']>;
};

export type CreateModelInput = {
  brandId: Scalars['ID']['input'];
  /** Primary category. The brand must already be linked to it. */
  categoryId: Scalars['ID']['input'];
  code: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  highlights?: InputMaybe<Array<Scalars['String']['input']>>;
  launchYear?: InputMaybe<Scalars['Int']['input']>;
  modelNumber?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  position?: InputMaybe<Scalars['Float']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
};

export type CreateRedirectInput = {
  fromPath: Scalars['String']['input'];
  isRegex?: InputMaybe<Scalars['Boolean']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  siteId: Scalars['ID']['input'];
  statusCode?: InputMaybe<Scalars['Int']['input']>;
  toPath: Scalars['String']['input'];
};

export type CreateRoleInput = {
  code: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  permissionCodes?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type CreateSavedViewInput = {
  columns?: InputMaybe<Array<SavedViewColumnInput>>;
  filters?: InputMaybe<Array<SavedViewFilterInput>>;
  groupByField?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  /** Shared views have no owner and are visible to everyone. */
  isShared?: InputMaybe<Scalars['Boolean']['input']>;
  kind?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  objectKey: Scalars['String']['input'];
  pageSize?: InputMaybe<Scalars['Int']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
  sorts?: InputMaybe<Array<SavedViewSortInput>>;
};

export type CreateSiteInput = {
  analyticsConfig?: InputMaybe<Scalars['JSONObject']['input']>;
  /** Stable identifier, e.g. "shiva". Immutable in practice. */
  code: Scalars['String']['input'];
  contactConfig?: InputMaybe<Scalars['JSONObject']['input']>;
  /** Locale used when a request specifies none. */
  defaultLocaleId: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  position?: InputMaybe<Scalars['Float']['input']>;
  primaryDomain: Scalars['String']['input'];
  tagline?: InputMaybe<Scalars['String']['input']>;
  themeConfig?: InputMaybe<Scalars['JSONObject']['input']>;
};

export type CreateSpecAttributeInput = {
  code: Scalars['String']['input'];
  dataTypeCode: SpecDataType;
  groupId: Scalars['ID']['input'];
  helpText?: InputMaybe<Scalars['String']['input']>;
  isComparable?: InputMaybe<Scalars['Boolean']['input']>;
  isFilterable?: InputMaybe<Scalars['Boolean']['input']>;
  isKeySpec?: InputMaybe<Scalars['Boolean']['input']>;
  isMultiValued?: InputMaybe<Scalars['Boolean']['input']>;
  isRequired?: InputMaybe<Scalars['Boolean']['input']>;
  isSearchable?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  placeholder?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  unitId?: InputMaybe<Scalars['ID']['input']>;
};

export type CreateSpecGroupInput = {
  code: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  parentId?: InputMaybe<Scalars['ID']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateSpecOptionInput = {
  attributeId: Scalars['ID']['input'];
  code: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  iconAssetId?: InputMaybe<Scalars['ID']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  value: Scalars['String']['input'];
};

export type CreateSpinSetInput = {
  autoplay?: InputMaybe<Scalars['Boolean']['input']>;
  colorId?: InputMaybe<Scalars['ID']['input']>;
  direction?: InputMaybe<Scalars['String']['input']>;
  modelId?: InputMaybe<Scalars['ID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  rowCount?: InputMaybe<Scalars['Int']['input']>;
  variantId?: InputMaybe<Scalars['ID']['input']>;
  viewKind?: InputMaybe<Scalars['String']['input']>;
};

export type CreateUnitInput = {
  baseUnitId?: InputMaybe<Scalars['ID']['input']>;
  code: Scalars['String']['input'];
  name: Scalars['String']['input'];
  position?: InputMaybe<Scalars['Float']['input']>;
  quantityKind: Scalars['String']['input'];
  symbol: Scalars['String']['input'];
  toBaseFactor?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateVariantInput = {
  code: Scalars['String']['input'];
  /** Setting this demotes the current default - only one is allowed per model. */
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  modelId: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  position?: InputMaybe<Scalars['Float']['input']>;
  sku?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
};

/** A specification attached to a category, including ones inherited from an ancestor category. */
export type EffectiveSpecAttribute = {
  attributeCode: Scalars['String']['output'];
  attributeId: Scalars['ID']['output'];
  attributeName: Scalars['String']['output'];
  dataTypeCode: SpecDataType;
  definedOnCategoryId: Scalars['ID']['output'];
  groupId: Scalars['ID']['output'];
  groupName: Scalars['String']['output'];
  groupPath: Maybe<Scalars['String']['output']>;
  groupPosition: Scalars['Float']['output'];
  isFilterable: Scalars['Boolean']['output'];
  /** True when attached to an ancestor rather than this node. */
  isInherited: Scalars['Boolean']['output'];
  isKeySpec: Scalars['Boolean']['output'];
  isRequired: Scalars['Boolean']['output'];
  position: Scalars['Float']['output'];
};

/** A sales enquiry from a public site. */
export type Enquiry = {
  assignedTo: Maybe<Scalars['ID']['output']>;
  categoryId: Maybe<Scalars['ID']['output']>;
  city: Maybe<Scalars['String']['output']>;
  closedAt: Maybe<Scalars['DateTime']['output']>;
  company: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  email: Maybe<Scalars['EmailAddress']['output']>;
  id: Scalars['ID']['output'];
  message: Maybe<Scalars['String']['output']>;
  modelId: Maybe<Scalars['ID']['output']>;
  name: Scalars['String']['output'];
  phone: Maybe<Scalars['String']['output']>;
  referrer: Maybe<Scalars['String']['output']>;
  /** Stamped by trigger on the first status change. */
  respondedAt: Maybe<Scalars['DateTime']['output']>;
  siteId: Scalars['ID']['output'];
  source: Scalars['String']['output'];
  statusCode: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  utm: Scalars['JSONObject']['output'];
  variantId: Maybe<Scalars['ID']['output']>;
};

export type EnquiryConnection = {
  edges: Array<EnquiryEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type EnquiryEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Enquiry;
};

export type EnquiryFilterInput = {
  assignedTo?: InputMaybe<Scalars['ID']['input']>;
  createdAfter?: InputMaybe<Scalars['DateTime']['input']>;
  createdBefore?: InputMaybe<Scalars['DateTime']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  modelId?: InputMaybe<Scalars['ID']['input']>;
  /** Searches name, email, phone and message. */
  search?: InputMaybe<Scalars['String']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  statusCode?: InputMaybe<Scalars['String']['input']>;
  unassigned?: InputMaybe<Scalars['Boolean']['input']>;
};

/** One step of the pipeline timeline. */
export type EnquiryHistoryEntry = {
  actorId: Maybe<Scalars['ID']['output']>;
  actorName: Maybe<Scalars['String']['output']>;
  fromStatus: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  note: Maybe<Scalars['String']['output']>;
  occurredAt: Scalars['DateTime']['output'];
  toStatus: Scalars['String']['output'];
};

/** A staff note on an enquiry. */
export type EnquiryNote = {
  authorId: Maybe<Scalars['ID']['output']>;
  authorName: Maybe<Scalars['String']['output']>;
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  isInternal: Scalars['Boolean']['output'];
};

/** Pipeline counts and response time for one status. */
export type EnquiryStat = {
  /** Mean hours from arrival to first response. */
  avgResponseHours: Maybe<Scalars['Float']['output']>;
  colour: Maybe<Scalars['String']['output']>;
  statusCode: Scalars['String']['output'];
  statusName: Scalars['String']['output'];
  total: Scalars['Int']['output'];
};

/** A pipeline state. A table, so new states need no migration. */
export type EnquiryStatus = {
  code: Scalars['String']['output'];
  colour: Maybe<Scalars['String']['output']>;
  description: Maybe<Scalars['String']['output']>;
  isDefault: Scalars['Boolean']['output'];
  /** Closes the enquiry and stamps closedAt. */
  isTerminal: Scalars['Boolean']['output'];
  isWon: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
};

/** Media hosted elsewhere: YouTube, Vimeo, a hosted spin viewer. */
export type ExternalMedia = {
  durationMs: Maybe<Scalars['Int']['output']>;
  embedHtml: Maybe<Scalars['String']['output']>;
  externalId: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  kind: Scalars['String']['output'];
  position: Scalars['Float']['output'];
  posterAssetId: Maybe<Scalars['ID']['output']>;
  provider: Scalars['String']['output'];
  title: Maybe<Scalars['String']['output']>;
  url: Scalars['String']['output'];
};

/** A filter control, generated from the specification dictionary rather than hard-coded. */
export type Facet = {
  attributeCode: Scalars['String']['output'];
  attributeId: Scalars['ID']['output'];
  attributeName: Scalars['String']['output'];
  groupName: Scalars['String']['output'];
  kind: FacetKind;
  /** Highest value present, for a range facet. */
  max: Maybe<Scalars['Float']['output']>;
  /** Lowest value present, for a range facet. */
  min: Maybe<Scalars['Float']['output']>;
  /** Available choices, for an option facet. */
  options: Array<FacetOption>;
  position: Scalars['Float']['output'];
  unitSymbol: Maybe<Scalars['String']['output']>;
};

export type FacetKind = 'boolean' | 'option' | 'range';

/** One selectable value in an option facet, with its result count. */
export type FacetOption = {
  count: Scalars['Int']['output'];
  optionId: Maybe<Scalars['ID']['output']>;
  value: Scalars['String']['output'];
};

/** A pinned record or view in the sidebar. */
export type FavouriteDto = {
  entityId: Maybe<Scalars['ID']['output']>;
  folderId: Maybe<Scalars['ID']['output']>;
  folderName: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label: Maybe<Scalars['String']['output']>;
  objectKey: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  viewId: Maybe<Scalars['ID']['output']>;
};

export type FavouriteFolderDto = {
  icon: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
};

/** An asset as it appears inside a folder. */
export type FolderAsset = {
  byteSize: Scalars['Int']['output'];
  height: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  mimeType: Scalars['String']['output'];
  originalFilename: Scalars['String']['output'];
  position: Scalars['Float']['output'];
  width: Maybe<Scalars['Int']['output']>;
};

/** Offers a brand in a category. The brand row itself is never duplicated. */
export type LinkBrandCategoryInput = {
  brandId: Scalars['ID']['input'];
  categoryId: Scalars['ID']['input'];
  isFeatured?: InputMaybe<Scalars['Boolean']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
};

/** A content language available to the platform. */
export type Locale = {
  /** BCP-47 code, e.g. "en", "hi", "gu". */
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  isDefault: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  /** Endonym, e.g. "ગુજરાતી". */
  nativeName: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  textDirection: Scalars['String']['output'];
};

/** Credentials for an admin sign-in. */
export type LoginInput = {
  email: Scalars['EmailAddress']['input'];
  password: Scalars['String']['input'];
};

/** A product as advertised, e.g. "Kubota MU4501". */
export type Model = {
  brand: Brand;
  brandId: Scalars['ID']['output'];
  category: Category;
  /** Primary category - drives breadcrumb and canonical URL. */
  categoryId: Scalars['ID']['output'];
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  description: Maybe<Scalars['String']['output']>;
  /** Card bullets, e.g. ["45 HP","4WD"]. */
  highlights: Scalars['JSONObject']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  isDiscontinued: Scalars['Boolean']['output'];
  isNewArrival: Scalars['Boolean']['output'];
  launchYear: Maybe<Scalars['Int']['output']>;
  modelNumber: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
  slug: Scalars['String']['output'];
  /** Denormalized {attributeCode: value} map, maintained by trigger. */
  specSnapshot: Scalars['JSONObject']['output'];
  summary: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  variants: Array<Variant>;
};

export type ModelConnection = {
  edges: Array<ModelEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type ModelEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Model;
};

/** A downloadable document attached to a model. */
export type ModelFile = {
  assetId: Scalars['ID']['output'];
  byteSize: Scalars['Int']['output'];
  caption: Maybe<Scalars['String']['output']>;
  mediaKind: Scalars['String']['output'];
  mimeType: Scalars['String']['output'];
  originalFilename: Scalars['String']['output'];
  pageCount: Maybe<Scalars['Int']['output']>;
  position: Scalars['Float']['output'];
  roleCode: Scalars['String']['output'];
  roleName: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type ModelFilterInput = {
  brandId?: InputMaybe<Scalars['ID']['input']>;
  brandIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  /** Primary or secondary category. */
  categoryId?: InputMaybe<Scalars['ID']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  /** Include models in descendant categories too. */
  includeSubcategories?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isDiscontinued?: InputMaybe<Scalars['Boolean']['input']>;
  isNewArrival?: InputMaybe<Scalars['Boolean']['input']>;
  publishStatus?: InputMaybe<PublishStatus>;
  /** Full-text search. */
  search?: InputMaybe<Scalars['String']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
  /** Specification filters, e.g. HP between 40 and 50. */
  specs?: InputMaybe<Array<SpecFilterInput>>;
};

/** Per-site publication settings for a model. */
export type ModelSitePublication = {
  canonicalUrl: Maybe<Scalars['String']['output']>;
  isFeatured: Scalars['Boolean']['output'];
  isPublished: Maybe<Scalars['Boolean']['output']>;
  metaDescription: Maybe<Scalars['String']['output']>;
  metaTitle: Maybe<Scalars['String']['output']>;
  modelId: Scalars['ID']['output'];
  ogImageAssetId: Maybe<Scalars['ID']['output']>;
  position: Scalars['Float']['output'];
  publishStatus: PublishStatus;
  publishedAt: Maybe<Scalars['DateTime']['output']>;
  scheduledAt: Maybe<Scalars['DateTime']['output']>;
  siteId: Scalars['ID']['output'];
  slugOverride: Maybe<Scalars['String']['output']>;
};

/** Re-parents a category. The ltree path cascades to all descendants. */
export type MoveCategoryInput = {
  categoryId: Scalars['ID']['input'];
  /** Null promotes the node to a root. */
  newParentId?: InputMaybe<Scalars['ID']['input']>;
  /** New sort position among its siblings. */
  position?: InputMaybe<Scalars['Float']['input']>;
};

export type Mutation = {
  /** Returns how many assets were filed. */
  addAssetsToFolder: Scalars['Int']['output'];
  addEnquiryNote: EnquiryNote;
  /** Adds a YouTube/Vimeo embed. The provider URL is validated, not trusted. */
  addExternalMedia: ExternalMedia;
  /** Null when the record was already a favourite - re-pinning is not an error. */
  addFavourite: Maybe<FavouriteDto>;
  /** Lists a model under an additional category. */
  addModelSecondaryCategory: Scalars['Boolean']['output'];
  addRecordNote: RecordNoteDto;
  addSiteDomain: SiteDomain;
  /** frameCount is maintained by a trigger. */
  addSpinFrame: Scalars['Boolean']['output'];
  assignEnquiry: Enquiry;
  /** Offers a colour on a variant. The colour master is shared - marketingName carries the per-variant label. */
  assignVariantColour: Scalars['Boolean']['output'];
  /** Attaches a file in a role. Only one primary per owner and role. */
  attachAsset: Scalars['Boolean']['output'];
  /** Attaches a specification to a category. Descendants inherit it unless isInheritedByChildren is false. */
  attachSpecToCategory: Scalars['Boolean']['output'];
  bulkAssignEnquiries: BulkResult;
  bulkChangeEnquiryStatus: BulkResult;
  bulkDeleteBrands: BulkResult;
  bulkDeleteCategories: BulkResult;
  bulkDeleteModels: BulkResult;
  bulkDeleteRedirects: BulkResult;
  bulkPublishBrands: BulkResult;
  bulkPublishCategories: BulkResult;
  bulkPublishModels: BulkResult;
  changeEnquiryStatus: Enquiry;
  /** Moves a model to a different primary category. */
  changeModelCategory: Model;
  /** Confirms the bytes landed. Verified with a HEAD request, not trusted. */
  confirmUpload: Scalars['Boolean']['output'];
  createAdminUser: AdminUserDto;
  createAssetFolder: AssetFolderDto;
  createBrand: Brand;
  createCategory: Category;
  /** Colours are a shared master - a near-duplicate name is refused. */
  createColour: Colour;
  createFavouriteFolder: FavouriteFolderDto;
  createLocale: Locale;
  /** Creates a model. The brand must already be linked to the category - enforced by a composite foreign key. */
  createModel: Model;
  createRedirect: Redirect;
  createRole: RoleDto;
  createSavedView: SavedViewDto;
  createSite: Site;
  createSpecAttribute: SpecAttribute;
  createSpecGroup: SpecGroup;
  createSpecOption: SpecOption;
  createSpinSet: SpinSet;
  createUnit: Unit;
  /** Creating a default variant demotes the previous one - only one is allowed. */
  createVariant: Variant;
  /** Deactivates a locale. Never deletes it - *_i18n rows cascade, so deleting would destroy every translation written in that language. */
  deactivateLocale: Scalars['Boolean']['output'];
  deleteAdminUser: Scalars['Boolean']['output'];
  deleteAsset: Scalars['Boolean']['output'];
  /** Refuses while the folder still holds files or sub-folders. */
  deleteAssetFolder: Scalars['Boolean']['output'];
  deleteBrand: Scalars['Boolean']['output'];
  /** Soft delete. Frees the slug for reuse. */
  deleteCategory: Scalars['Boolean']['output'];
  deleteColour: Scalars['Boolean']['output'];
  deleteEnquiry: Scalars['Boolean']['output'];
  deleteModel: Scalars['Boolean']['output'];
  deleteRecordNote: Scalars['Boolean']['output'];
  deleteRedirect: Scalars['Boolean']['output'];
  deleteSavedView: Scalars['Boolean']['output'];
  /** Soft-deletes a site. Published content stays in the database. */
  deleteSite: Scalars['Boolean']['output'];
  deleteSpecAttribute: Scalars['Boolean']['output'];
  /** Refuses while specifications still belong to it. */
  deleteSpecGroup: Scalars['Boolean']['output'];
  /** Deactivates an option. Never deletes it - existing values reference it through a RESTRICT foreign key. */
  deleteSpecOption: Scalars['Boolean']['output'];
  deleteSpinSet: Scalars['Boolean']['output'];
  /** Refuses to delete the only variant of a model, and promotes a new default. */
  deleteVariant: Scalars['Boolean']['output'];
  detachAsset: Scalars['Boolean']['output'];
  detachSpecFromCategory: Scalars['Boolean']['output'];
  disableLocaleForSite: Scalars['Boolean']['output'];
  enableLocaleForSite: Scalars['Boolean']['output'];
  /** Bulk import, for loading the WordPress sitemap. Existing rules are skipped, not overwritten, so a re-run keeps its hit counters. */
  importRedirects: RedirectImportResult;
  /** Offers an existing brand in a category. Never duplicates the brand - this is the fix for the WordPress catalog. */
  linkBrandToCategory: Scalars['Boolean']['output'];
  /** Sign in and start a session. */
  login: AuthPayload;
  /** Revoke the current session. */
  logout: Scalars['Boolean']['output'];
  /** Revoke every session for the current user. Returns the number revoked. */
  logoutAll: Scalars['Float']['output'];
  /** Re-parents a category. The ltree path and depth cascade to every descendant automatically. */
  moveCategory: Category;
  /** Re-parents a group; paths cascade to descendants. */
  moveSpecGroup: SpecGroup;
  /** Publishes every model whose scheduled time has passed. Without this, scheduled rows never go live. */
  promoteScheduledModels: Scalars['Float']['output'];
  /** Housekeeping: deletes sessions that have already expired. Returns the row count. */
  pruneSessions: Scalars['Int']['output'];
  publishBrand: BrandSitePublication;
  /** Publishes a category onto one site, with per-site slug, order and SEO. */
  publishCategory: CategorySitePublication;
  publishModel: ModelSitePublication;
  /** Rotate the refresh token and re-issue access. */
  refreshToken: AuthPayload;
  /** Records a derived file produced elsewhere - an image pipeline or a CDN transform. */
  registerAssetRendition: AssetRenditionDto;
  removeAssetFromFolder: Scalars['Boolean']['output'];
  removeAssetRendition: Scalars['Boolean']['output'];
  removeExternalMedia: Scalars['Boolean']['output'];
  removeFavourite: Scalars['Boolean']['output'];
  removeModelSecondaryCategory: Scalars['Boolean']['output'];
  removeModelSpecValue: Scalars['Boolean']['output'];
  removeSiteDomain: Scalars['Boolean']['output'];
  removeSpinFrame: Scalars['Boolean']['output'];
  /** Removes a translation; reads fall back to the base. */
  removeTranslation: Scalars['Boolean']['output'];
  removeVariantColour: Scalars['Boolean']['output'];
  /** Removes an override so the model default applies again. */
  removeVariantSpecValue: Scalars['Boolean']['output'];
  renameAssetFolder: AssetFolderDto;
  reorderBrands: BulkResult;
  /** Applies new sort positions. Fractional values are expected. */
  reorderCategories: BulkResult;
  reorderColours: BulkResult;
  reorderModels: BulkResult;
  reorderSpecAttributes: BulkResult;
  reorderVariants: BulkResult;
  requestUpload: PresignedUpload;
  /** Signs the user out of every device. */
  resetUserPassword: Scalars['Boolean']['output'];
  restoreBrand: Brand;
  restoreCategory: Category;
  restoreColour: Colour;
  restoreModel: Model;
  restoreRedirect: Redirect;
  /** Rolls a record back to a snapshot. Non-destructive: the restore itself writes a new revision, so the state being replaced stays recoverable. */
  restoreRevision: RestoreResult;
  restoreSite: Site;
  restoreVariant: Variant;
  /** Returns how many sessions were revoked. */
  revokeUserSessions: Scalars['Int']['output'];
  /** Promotes a variant to default for its model. */
  setDefaultVariant: Variant;
  /** Sets a model-level default specification value. */
  setModelSpecValue: Scalars['Boolean']['output'];
  /** Parses an authored string into typed columns. "1015, 1105 (mm)" becomes a filterable range with the text preserved. */
  setModelSpecValueFromText: Scalars['Boolean']['output'];
  /** Replaces the grant set. The super admin role cannot be edited. */
  setRolePermissions: Scalars['Boolean']['output'];
  /** Writes a translation. Unknown field names are rejected, never interpolated. */
  setTranslation: Scalars['Boolean']['output'];
  /** Disabling revokes every live session, so it takes effect immediately. */
  setUserActive: AdminUserDto;
  /** Replaces the role set. Refuses to demote the last super admin, or to remove your own. */
  setUserRoles: AdminUserDto;
  /** Replaces site access. An empty list GRANTS every site rather than removing access - that is the schema convention. */
  setUserSiteAccess: Scalars['Boolean']['output'];
  /** Sets a variant override. Wins over the model default for this attribute. */
  setVariantSpecValue: Scalars['Boolean']['output'];
  setVariantSpecValueFromText: Scalars['Boolean']['output'];
  /** Refuses while models still use this brand in this category. */
  unlinkBrandFromCategory: Scalars['Boolean']['output'];
  updateAdminUser: AdminUserDto;
  updateAsset: Asset;
  updateBrand: Brand;
  updateCategory: Category;
  updateColour: Colour;
  updateModel: Model;
  updateRedirect: Redirect;
  updateSite: Site;
  updateSpecAttribute: SpecAttribute;
  updateSpecGroup: SpecGroup;
  updateVariant: Variant;
};

export type MutationAddAssetsToFolderArgs = {
  assetIds: Array<Scalars['ID']['input']>;
  folderId: Scalars['ID']['input'];
};

export type MutationAddEnquiryNoteArgs = {
  body: Scalars['String']['input'];
  enquiryId: Scalars['ID']['input'];
  isInternal?: InputMaybe<Scalars['Boolean']['input']>;
};

export type MutationAddExternalMediaArgs = {
  input: AddExternalMediaInput;
};

export type MutationAddFavouriteArgs = {
  input: AddFavouriteInput;
};

export type MutationAddModelSecondaryCategoryArgs = {
  categoryId: Scalars['ID']['input'];
  modelId: Scalars['ID']['input'];
  position?: InputMaybe<Scalars['Float']['input']>;
};

export type MutationAddRecordNoteArgs = {
  body: Scalars['String']['input'];
  entityId: Scalars['ID']['input'];
  objectKey: Scalars['String']['input'];
  parentId?: InputMaybe<Scalars['ID']['input']>;
};

export type MutationAddSiteDomainArgs = {
  input: AddSiteDomainInput;
};

export type MutationAddSpinFrameArgs = {
  input: AddSpinFrameInput;
};

export type MutationAssignEnquiryArgs = {
  enquiryId: Scalars['ID']['input'];
  userId?: InputMaybe<Scalars['ID']['input']>;
};

export type MutationAssignVariantColourArgs = {
  input: AssignColourInput;
};

export type MutationAttachAssetArgs = {
  input: AttachAssetInput;
};

export type MutationAttachSpecToCategoryArgs = {
  input: AttachSpecToCategoryInput;
};

export type MutationBulkAssignEnquiriesArgs = {
  enquiryIds: Array<Scalars['ID']['input']>;
  userId?: InputMaybe<Scalars['ID']['input']>;
};

export type MutationBulkChangeEnquiryStatusArgs = {
  enquiryIds: Array<Scalars['ID']['input']>;
  statusCode: Scalars['String']['input'];
};

export type MutationBulkDeleteBrandsArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type MutationBulkDeleteCategoriesArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type MutationBulkDeleteModelsArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type MutationBulkDeleteRedirectsArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type MutationBulkPublishBrandsArgs = {
  brandIds: Array<Scalars['ID']['input']>;
  isPublished?: Scalars['Boolean']['input'];
  siteId: Scalars['ID']['input'];
};

export type MutationBulkPublishCategoriesArgs = {
  categoryIds: Array<Scalars['ID']['input']>;
  isPublished?: Scalars['Boolean']['input'];
  siteId: Scalars['ID']['input'];
};

export type MutationBulkPublishModelsArgs = {
  modelIds: Array<Scalars['ID']['input']>;
  publishStatus?: Scalars['String']['input'];
  siteId: Scalars['ID']['input'];
};

export type MutationChangeEnquiryStatusArgs = {
  enquiryId: Scalars['ID']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  statusCode: Scalars['String']['input'];
};

export type MutationChangeModelCategoryArgs = {
  categoryId: Scalars['ID']['input'];
  modelId: Scalars['ID']['input'];
};

export type MutationConfirmUploadArgs = {
  assetId: Scalars['ID']['input'];
};

export type MutationCreateAdminUserArgs = {
  input: CreateAdminUserInput;
};

export type MutationCreateAssetFolderArgs = {
  name: Scalars['String']['input'];
  parentId?: InputMaybe<Scalars['ID']['input']>;
};

export type MutationCreateBrandArgs = {
  input: CreateBrandInput;
};

export type MutationCreateCategoryArgs = {
  input: CreateCategoryInput;
};

export type MutationCreateColourArgs = {
  input: CreateColourInput;
};

export type MutationCreateFavouriteFolderArgs = {
  icon?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};

export type MutationCreateLocaleArgs = {
  input: CreateLocaleInput;
};

export type MutationCreateModelArgs = {
  input: CreateModelInput;
};

export type MutationCreateRedirectArgs = {
  input: CreateRedirectInput;
};

export type MutationCreateRoleArgs = {
  input: CreateRoleInput;
};

export type MutationCreateSavedViewArgs = {
  input: CreateSavedViewInput;
};

export type MutationCreateSiteArgs = {
  input: CreateSiteInput;
};

export type MutationCreateSpecAttributeArgs = {
  input: CreateSpecAttributeInput;
};

export type MutationCreateSpecGroupArgs = {
  input: CreateSpecGroupInput;
};

export type MutationCreateSpecOptionArgs = {
  input: CreateSpecOptionInput;
};

export type MutationCreateSpinSetArgs = {
  input: CreateSpinSetInput;
};

export type MutationCreateUnitArgs = {
  input: CreateUnitInput;
};

export type MutationCreateVariantArgs = {
  input: CreateVariantInput;
};

export type MutationDeactivateLocaleArgs = {
  localeId: Scalars['ID']['input'];
};

export type MutationDeleteAdminUserArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteAssetArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteAssetFolderArgs = {
  folderId: Scalars['ID']['input'];
};

export type MutationDeleteBrandArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteCategoryArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteColourArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteEnquiryArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteModelArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteRecordNoteArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteRedirectArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteSavedViewArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteSiteArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteSpecAttributeArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteSpecGroupArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDeleteSpecOptionArgs = {
  optionId: Scalars['ID']['input'];
};

export type MutationDeleteSpinSetArgs = {
  spinSetId: Scalars['ID']['input'];
};

export type MutationDeleteVariantArgs = {
  id: Scalars['ID']['input'];
};

export type MutationDetachAssetArgs = {
  assetId: Scalars['ID']['input'];
  ownerId: Scalars['ID']['input'];
  ownerType: AssetOwnerType;
  roleCode: Scalars['String']['input'];
};

export type MutationDetachSpecFromCategoryArgs = {
  attributeId: Scalars['ID']['input'];
  categoryId: Scalars['ID']['input'];
};

export type MutationDisableLocaleForSiteArgs = {
  localeId: Scalars['ID']['input'];
  siteId: Scalars['ID']['input'];
};

export type MutationEnableLocaleForSiteArgs = {
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  localeId: Scalars['ID']['input'];
  siteId: Scalars['ID']['input'];
};

export type MutationImportRedirectsArgs = {
  entries: Array<RedirectEntryInput>;
  siteId: Scalars['ID']['input'];
};

export type MutationLinkBrandToCategoryArgs = {
  input: LinkBrandCategoryInput;
};

export type MutationLoginArgs = {
  input: LoginInput;
};

export type MutationMoveCategoryArgs = {
  input: MoveCategoryInput;
};

export type MutationMoveSpecGroupArgs = {
  groupId: Scalars['ID']['input'];
  newParentId?: InputMaybe<Scalars['ID']['input']>;
};

export type MutationPublishBrandArgs = {
  input: PublishBrandInput;
};

export type MutationPublishCategoryArgs = {
  input: PublishCategoryInput;
};

export type MutationPublishModelArgs = {
  input: PublishModelInput;
};

export type MutationRegisterAssetRenditionArgs = {
  input: RegisterRenditionInput;
};

export type MutationRemoveAssetFromFolderArgs = {
  assetId: Scalars['ID']['input'];
  folderId: Scalars['ID']['input'];
};

export type MutationRemoveAssetRenditionArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRemoveExternalMediaArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRemoveFavouriteArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRemoveModelSecondaryCategoryArgs = {
  categoryId: Scalars['ID']['input'];
  modelId: Scalars['ID']['input'];
};

export type MutationRemoveModelSpecValueArgs = {
  attributeId: Scalars['ID']['input'];
  modelId: Scalars['ID']['input'];
  valueIndex?: InputMaybe<Scalars['Int']['input']>;
};

export type MutationRemoveSiteDomainArgs = {
  domainId: Scalars['ID']['input'];
};

export type MutationRemoveSpinFrameArgs = {
  rowIndex?: InputMaybe<Scalars['Int']['input']>;
  seq: Scalars['Int']['input'];
  spinSetId: Scalars['ID']['input'];
};

export type MutationRemoveTranslationArgs = {
  entityId: Scalars['ID']['input'];
  localeId: Scalars['ID']['input'];
  objectKey: Scalars['String']['input'];
};

export type MutationRemoveVariantColourArgs = {
  colorId: Scalars['ID']['input'];
  variantId: Scalars['ID']['input'];
};

export type MutationRemoveVariantSpecValueArgs = {
  attributeId: Scalars['ID']['input'];
  valueIndex?: InputMaybe<Scalars['Int']['input']>;
  variantId: Scalars['ID']['input'];
};

export type MutationRenameAssetFolderArgs = {
  folderId: Scalars['ID']['input'];
  name: Scalars['String']['input'];
};

export type MutationReorderBrandsArgs = {
  items: Array<ReorderItemInput>;
};

export type MutationReorderCategoriesArgs = {
  items: Array<ReorderItemInput>;
};

export type MutationReorderColoursArgs = {
  items: Array<ReorderItemInput>;
};

export type MutationReorderModelsArgs = {
  items: Array<ReorderItemInput>;
};

export type MutationReorderSpecAttributesArgs = {
  items: Array<ReorderItemInput>;
};

export type MutationReorderVariantsArgs = {
  items: Array<ReorderItemInput>;
};

export type MutationRequestUploadArgs = {
  input: RequestUploadInput;
};

export type MutationResetUserPasswordArgs = {
  newPassword: Scalars['String']['input'];
  userId: Scalars['ID']['input'];
};

export type MutationRestoreBrandArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRestoreCategoryArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRestoreColourArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRestoreModelArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRestoreRedirectArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRestoreRevisionArgs = {
  objectKey: Scalars['String']['input'];
  revisionId: Scalars['ID']['input'];
};

export type MutationRestoreSiteArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRestoreVariantArgs = {
  id: Scalars['ID']['input'];
};

export type MutationRevokeUserSessionsArgs = {
  userId: Scalars['ID']['input'];
};

export type MutationSetDefaultVariantArgs = {
  id: Scalars['ID']['input'];
};

export type MutationSetModelSpecValueArgs = {
  input: SetSpecValueInput;
  modelId: Scalars['ID']['input'];
};

export type MutationSetModelSpecValueFromTextArgs = {
  input: ParseSpecValueInput;
  modelId: Scalars['ID']['input'];
};

export type MutationSetRolePermissionsArgs = {
  permissionCodes: Array<Scalars['String']['input']>;
  roleId: Scalars['ID']['input'];
};

export type MutationSetTranslationArgs = {
  input: SetTranslationInput;
};

export type MutationSetUserActiveArgs = {
  isActive: Scalars['Boolean']['input'];
  userId: Scalars['ID']['input'];
};

export type MutationSetUserRolesArgs = {
  roleCodes: Array<Scalars['String']['input']>;
  userId: Scalars['ID']['input'];
};

export type MutationSetUserSiteAccessArgs = {
  accessLevel?: InputMaybe<Scalars['String']['input']>;
  siteIds: Array<Scalars['ID']['input']>;
  userId: Scalars['ID']['input'];
};

export type MutationSetVariantSpecValueArgs = {
  input: SetSpecValueInput;
  variantId: Scalars['ID']['input'];
};

export type MutationSetVariantSpecValueFromTextArgs = {
  input: ParseSpecValueInput;
  variantId: Scalars['ID']['input'];
};

export type MutationUnlinkBrandFromCategoryArgs = {
  brandId: Scalars['ID']['input'];
  categoryId: Scalars['ID']['input'];
};

export type MutationUpdateAdminUserArgs = {
  id: Scalars['ID']['input'];
  input: UpdateAdminUserInput;
};

export type MutationUpdateAssetArgs = {
  id: Scalars['ID']['input'];
  input: UpdateAssetInput;
};

export type MutationUpdateBrandArgs = {
  id: Scalars['ID']['input'];
  input: UpdateBrandInput;
};

export type MutationUpdateCategoryArgs = {
  id: Scalars['ID']['input'];
  input: UpdateCategoryInput;
};

export type MutationUpdateColourArgs = {
  id: Scalars['ID']['input'];
  input: UpdateColourInput;
};

export type MutationUpdateModelArgs = {
  id: Scalars['ID']['input'];
  input: UpdateModelInput;
};

export type MutationUpdateRedirectArgs = {
  id: Scalars['ID']['input'];
  input: UpdateRedirectInput;
};

export type MutationUpdateSiteArgs = {
  id: Scalars['ID']['input'];
  input: UpdateSiteInput;
};

export type MutationUpdateSpecAttributeArgs = {
  id: Scalars['ID']['input'];
  input: UpdateSpecAttributeInput;
};

export type MutationUpdateSpecGroupArgs = {
  id: Scalars['ID']['input'];
  input: UpdateSpecGroupInput;
};

export type MutationUpdateVariantArgs = {
  id: Scalars['ID']['input'];
  input: UpdateVariantInput;
};

export type PageInfo = {
  endCursor: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor: Maybe<Scalars['String']['output']>;
};

export type ParseSpecValueInput = {
  attributeId: Scalars['ID']['input'];
  /** The raw string as authored. */
  raw: Scalars['String']['input'];
  valueIndex?: InputMaybe<Scalars['Int']['input']>;
};

/** One `<resource>.<action>` grant. */
export type PermissionDto = {
  action: Scalars['String']['output'];
  code: Scalars['String']['output'];
  description: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  resource: Scalars['String']['output'];
};

/** A presigned upload, or a pointer to the existing identical file. */
export type PresignedUpload = {
  assetId: Scalars['ID']['output'];
  /** True when an identical file was already stored. */
  deduplicated: Scalars['Boolean']['output'];
  expiresInSeconds: Scalars['Int']['output'];
  objectKey: Scalars['String']['output'];
  /** Null when the file already exists. */
  uploadUrl: Maybe<Scalars['String']['output']>;
};

/** A model as the public site sees it, already site-scoped. */
export type PublicModel = {
  brandId: Scalars['ID']['output'];
  brandLogoAssetId: Maybe<Scalars['ID']['output']>;
  brandName: Scalars['String']['output'];
  brandSlug: Scalars['String']['output'];
  categoryId: Scalars['ID']['output'];
  categoryName: Scalars['String']['output'];
  categorySlug: Scalars['String']['output'];
  description: Maybe<Scalars['String']['output']>;
  highlights: Scalars['JSONObject']['output'];
  isDiscontinued: Scalars['Boolean']['output'];
  isFeatured: Scalars['Boolean']['output'];
  isNewArrival: Scalars['Boolean']['output'];
  metaDescription: Maybe<Scalars['String']['output']>;
  metaTitle: Maybe<Scalars['String']['output']>;
  modelCode: Scalars['String']['output'];
  modelId: Scalars['ID']['output'];
  modelName: Scalars['String']['output'];
  primaryImageAssetId: Maybe<Scalars['ID']['output']>;
  publishedAt: Maybe<Scalars['DateTime']['output']>;
  /** Per-site slug, falling back to the base slug. */
  slug: Scalars['String']['output'];
  specSnapshot: Scalars['JSONObject']['output'];
  summary: Maybe<Scalars['String']['output']>;
};

export type PublicModelEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: PublicModel;
};

export type PublishBrandInput = {
  brandId: Scalars['ID']['input'];
  isFeatured?: InputMaybe<Scalars['Boolean']['input']>;
  isPublished?: Scalars['Boolean']['input'];
  metaDescription?: InputMaybe<Scalars['String']['input']>;
  metaTitle?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  siteId: Scalars['ID']['input'];
  slugOverride?: InputMaybe<Scalars['String']['input']>;
};

/** Publishes a category onto one site, with per-site overrides. */
export type PublishCategoryInput = {
  categoryId: Scalars['ID']['input'];
  isFeatured?: InputMaybe<Scalars['Boolean']['input']>;
  isPublished?: Scalars['Boolean']['input'];
  metaDescription?: InputMaybe<Scalars['String']['input']>;
  metaTitle?: InputMaybe<Scalars['String']['input']>;
  ogImageAssetId?: InputMaybe<Scalars['ID']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  showInFooter?: InputMaybe<Scalars['Boolean']['input']>;
  showInMenu?: InputMaybe<Scalars['Boolean']['input']>;
  siteId: Scalars['ID']['input'];
  slugOverride?: InputMaybe<Scalars['String']['input']>;
};

/** Publishes a model onto one site. */
export type PublishModelInput = {
  canonicalUrl?: InputMaybe<Scalars['String']['input']>;
  isFeatured?: InputMaybe<Scalars['Boolean']['input']>;
  metaDescription?: InputMaybe<Scalars['String']['input']>;
  metaTitle?: InputMaybe<Scalars['String']['input']>;
  modelId: Scalars['ID']['input'];
  ogImageAssetId?: InputMaybe<Scalars['ID']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  publishStatus?: PublishStatus;
  /** Required when status is scheduled. */
  scheduledAt?: InputMaybe<Scalars['DateTime']['input']>;
  siteId: Scalars['ID']['input'];
  slugOverride?: InputMaybe<Scalars['String']['input']>;
};

/** Publication state of a model on one site. */
export type PublishStatus = 'archived' | 'draft' | 'published' | 'scheduled';

export type Query = {
  /** Liveness and build information. Requires no authentication. */
  adminApiInfo: AdminApiInfo;
  adminUser: Maybe<AdminUserDto>;
  adminUsers: AdminUserConnection;
  assetAttachments: Array<AssetAttachment>;
  /** The whole media-library tree, ordered for direct rendering. */
  assetFolders: Array<AssetFolderDto>;
  assetRenditions: Array<AssetRenditionDto>;
  assetRoles: Array<AssetRole>;
  assetUrl: AssetWithUrl;
  assets: AssetConnection;
  assetsInFolder: Array<FolderAsset>;
  /** Before and after payloads for one change, for a diff view. */
  auditEntry: AuditEntryDetail;
  /** Change history, filterable by object, actor and date. BRIN-indexed on occurredAt, so a date range stays cheap. */
  auditTrail: Array<AuditEntryDto>;
  brand: Maybe<Brand>;
  brandByCode: Maybe<Brand>;
  brandPublications: Array<BrandSitePublication>;
  brands: BrandConnection;
  /** Brands offered in a category, with model counts - the facet chips. */
  brandsInCategory: Array<BrandInCategory>;
  /** Every registered entity type. The admin UI builds its navigation from this. */
  catalogObjects: Array<CatalogObjectMetaDto>;
  categories: CategoryConnection;
  category: Maybe<Category>;
  categoryAncestors: Array<Category>;
  categoryByCode: Maybe<Category>;
  categoryDescendants: Array<Category>;
  /** Filter controls generated from the specification dictionary, with live counts. */
  categoryFacets: Array<Facet>;
  categoryPublications: Array<CategorySitePublication>;
  /** The whole tree, nested, with breadcrumbs and model counts. */
  categoryTree: Array<CategoryTreeNode>;
  colour: Maybe<Colour>;
  colourUsage: Array<ColourUsage>;
  /** How many variants offer this colour. Deleting one that is in use is refused. */
  colourUsageCount: Scalars['Int']['output'];
  colours: ColourConnection;
  compareVariants: CompareResult;
  /** Converts a value between two units of the same quantity kind. */
  convertUnit: Scalars['Float']['output'];
  /** Specifications effective for a category, including ones inherited from an ancestor. */
  effectiveSpecAttributes: Array<EffectiveSpecAttribute>;
  enquiries: EnquiryConnection;
  enquiry: Maybe<Enquiry>;
  /** The status timeline, written by trigger so no code path can bypass it. */
  enquiryHistory: Array<EnquiryHistoryEntry>;
  enquiryNotes: Array<EnquiryNote>;
  /** Pipeline counts and mean response time per status. */
  enquiryStats: Array<EnquiryStat>;
  enquiryStatuses: Array<EnquiryStatus>;
  externalMedia: Array<ExternalMedia>;
  favourites: Array<FavouriteDto>;
  locales: Array<Locale>;
  /** The currently signed-in administrator. */
  me: AuthUser;
  model: Maybe<Model>;
  modelByCode: Maybe<Model>;
  /** Brochures, catalogs and spec sheets attached to a model. */
  modelFiles: Array<ModelFile>;
  modelPublications: Array<ModelSitePublication>;
  /** Extra categories this model is listed under, beyond its primary one. */
  modelSecondaryCategories: Array<Category>;
  modelVariants: Array<Variant>;
  models: ModelConnection;
  /** The whole catalogue. Rows, not an enum - a new object type adds rows. */
  permissions: Array<PermissionDto>;
  recordNotes: Array<RecordNoteDto>;
  redirect: Maybe<Redirect>;
  redirects: RedirectConnection;
  /** Fields that differ between two snapshots of the same record. */
  revisionDiff: Array<RevisionDiffEntry>;
  revisions: Array<RevisionDto>;
  rolePermissions: Array<PermissionDto>;
  roles: Array<RoleDto>;
  /** A view with its columns, filters and sorts, in one round trip. */
  savedView: SavedViewDetail;
  /** Views visible to the caller: their own, plus every shared view. */
  savedViews: Array<SavedViewDto>;
  site: Maybe<Site>;
  siteByCode: Maybe<Site>;
  siteDomains: Array<SiteDomain>;
  /** Languages enabled on a site. */
  siteLocales: Array<Locale>;
  /** Every active site. */
  sites: Array<Site>;
  specAttribute: Maybe<SpecAttribute>;
  specAttributeByCode: Maybe<SpecAttribute>;
  specAttributes: SpecAttributeConnection;
  specGroup: SpecGroup;
  specGroups: Array<SpecGroup>;
  specOptions: Array<SpecOption>;
  spinFrames: Array<SpinFrame>;
  spinSets: Array<SpinSet>;
  storageBuckets: Array<StorageBucket>;
  /** Which models generate the most interest - guides stocking. */
  topEnquiredModels: Array<TopModel>;
  /** Entity types that can be translated, and which fields each accepts. */
  translatableObjects: Array<TranslatableObject>;
  /** How much of the catalog is translated - answers "can we switch Gujarati on yet?" */
  translationCoverage: Array<TranslationCoverage>;
  /** Every locale for one record. A missing locale returns null fields. */
  translations: Array<Translation>;
  unassignedEnquiryCount: Scalars['Int']['output'];
  units: Array<Unit>;
  /** Records still awaiting translation - the admin’s work queue. */
  untranslatedRecords: Array<UntranslatedRecord>;
  /** Rules nothing has ever hit - usually a typo in the source path. */
  unusedRedirects: Array<Redirect>;
  userSessions: Array<AdminSessionDto>;
  variant: Maybe<Variant>;
  variantColours: Array<VariantColour>;
  /** The same values grouped by spec group - renders the DETAILS panel directly. */
  variantSpecGroups: Array<SpecGroupValues>;
  /** Model defaults merged with variant overrides. */
  variantSpecs: Array<ResolvedSpecValue>;
  variants: VariantConnection;
};

export type QueryAdminUserArgs = {
  id: Scalars['ID']['input'];
};

export type QueryAdminUsersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AdminUserFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

export type QueryAssetAttachmentsArgs = {
  ownerId: Scalars['ID']['input'];
  ownerType: AssetOwnerType;
  roleCode?: InputMaybe<Scalars['String']['input']>;
};

export type QueryAssetRenditionsArgs = {
  assetId: Scalars['ID']['input'];
};

export type QueryAssetUrlArgs = {
  assetId: Scalars['ID']['input'];
};

export type QueryAssetsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AssetFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type QueryAssetsInFolderArgs = {
  folderId: Scalars['ID']['input'];
};

export type QueryAuditEntryArgs = {
  id: Scalars['ID']['input'];
};

export type QueryAuditTrailArgs = {
  filter?: InputMaybe<AuditFilterInput>;
};

export type QueryBrandArgs = {
  id: Scalars['ID']['input'];
};

export type QueryBrandByCodeArgs = {
  code: Scalars['String']['input'];
};

export type QueryBrandPublicationsArgs = {
  brandId: Scalars['ID']['input'];
};

export type QueryBrandsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BrandFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

export type QueryBrandsInCategoryArgs = {
  categoryId: Scalars['ID']['input'];
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

export type QueryCatalogObjectsArgs = {
  includeHidden?: InputMaybe<Scalars['Boolean']['input']>;
};

export type QueryCategoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CategoryFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

export type QueryCategoryArgs = {
  id: Scalars['ID']['input'];
};

export type QueryCategoryAncestorsArgs = {
  id: Scalars['ID']['input'];
};

export type QueryCategoryByCodeArgs = {
  code: Scalars['String']['input'];
};

export type QueryCategoryDescendantsArgs = {
  id: Scalars['ID']['input'];
  includeSelf?: InputMaybe<Scalars['Boolean']['input']>;
};

export type QueryCategoryFacetsArgs = {
  categoryId: Scalars['ID']['input'];
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

export type QueryCategoryPublicationsArgs = {
  categoryId: Scalars['ID']['input'];
};

export type QueryCategoryTreeArgs = {
  rootId?: InputMaybe<Scalars['ID']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

export type QueryColourArgs = {
  id: Scalars['ID']['input'];
};

export type QueryColourUsageArgs = {
  id: Scalars['ID']['input'];
};

export type QueryColourUsageCountArgs = {
  id: Scalars['ID']['input'];
};

export type QueryColoursArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ColourFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type QueryCompareVariantsArgs = {
  variantIds: Array<Scalars['ID']['input']>;
};

export type QueryConvertUnitArgs = {
  fromUnitId: Scalars['ID']['input'];
  toUnitId: Scalars['ID']['input'];
  value: Scalars['Float']['input'];
};

export type QueryEffectiveSpecAttributesArgs = {
  categoryId: Scalars['ID']['input'];
};

export type QueryEnquiriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EnquiryFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

export type QueryEnquiryArgs = {
  id: Scalars['ID']['input'];
};

export type QueryEnquiryHistoryArgs = {
  enquiryId: Scalars['ID']['input'];
};

export type QueryEnquiryNotesArgs = {
  enquiryId: Scalars['ID']['input'];
};

export type QueryEnquiryStatsArgs = {
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

export type QueryExternalMediaArgs = {
  ownerId: Scalars['ID']['input'];
  ownerType: AssetOwnerType;
};

export type QueryLocalesArgs = {
  includeInactive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type QueryModelArgs = {
  id: Scalars['ID']['input'];
};

export type QueryModelByCodeArgs = {
  code: Scalars['String']['input'];
};

export type QueryModelFilesArgs = {
  modelId: Scalars['ID']['input'];
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

export type QueryModelPublicationsArgs = {
  modelId: Scalars['ID']['input'];
};

export type QueryModelSecondaryCategoriesArgs = {
  modelId: Scalars['ID']['input'];
};

export type QueryModelVariantsArgs = {
  includeInactive?: InputMaybe<Scalars['Boolean']['input']>;
  modelId: Scalars['ID']['input'];
};

export type QueryModelsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ModelFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

export type QueryRecordNotesArgs = {
  entityId: Scalars['ID']['input'];
  objectKey: Scalars['String']['input'];
};

export type QueryRedirectArgs = {
  id: Scalars['ID']['input'];
};

export type QueryRedirectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RedirectFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

export type QueryRevisionDiffArgs = {
  fromRevisionId: Scalars['ID']['input'];
  objectKey: Scalars['String']['input'];
  toRevisionId: Scalars['ID']['input'];
};

export type QueryRevisionsArgs = {
  entityId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  objectKey: Scalars['String']['input'];
};

export type QueryRolePermissionsArgs = {
  roleId: Scalars['ID']['input'];
};

export type QuerySavedViewArgs = {
  id: Scalars['ID']['input'];
};

export type QuerySavedViewsArgs = {
  objectKey: Scalars['String']['input'];
};

export type QuerySiteArgs = {
  id: Scalars['ID']['input'];
};

export type QuerySiteByCodeArgs = {
  code: Scalars['String']['input'];
};

export type QuerySiteDomainsArgs = {
  siteId: Scalars['ID']['input'];
};

export type QuerySiteLocalesArgs = {
  siteId: Scalars['ID']['input'];
};

export type QuerySpecAttributeArgs = {
  id: Scalars['ID']['input'];
};

export type QuerySpecAttributeByCodeArgs = {
  code: Scalars['String']['input'];
};

export type QuerySpecAttributesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SpecAttributeFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

export type QuerySpecGroupArgs = {
  id: Scalars['ID']['input'];
};

export type QuerySpecGroupsArgs = {
  includeInactive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type QuerySpecOptionsArgs = {
  attributeId: Scalars['ID']['input'];
};

export type QuerySpinFramesArgs = {
  spinSetId: Scalars['ID']['input'];
};

export type QuerySpinSetsArgs = {
  ownerId: Scalars['ID']['input'];
  ownerType: Scalars['String']['input'];
};

export type QueryTopEnquiredModelsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

export type QueryTranslationCoverageArgs = {
  localeCode?: InputMaybe<Scalars['String']['input']>;
};

export type QueryTranslationsArgs = {
  entityId: Scalars['ID']['input'];
  objectKey: Scalars['String']['input'];
};

export type QueryUnassignedEnquiryCountArgs = {
  siteId?: InputMaybe<Scalars['ID']['input']>;
};

export type QueryUntranslatedRecordsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  localeCode: Scalars['String']['input'];
  objectKey: Scalars['String']['input'];
};

export type QueryUnusedRedirectsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  siteId: Scalars['ID']['input'];
};

export type QueryUserSessionsArgs = {
  userId: Scalars['ID']['input'];
};

export type QueryVariantArgs = {
  id: Scalars['ID']['input'];
};

export type QueryVariantColoursArgs = {
  variantId: Scalars['ID']['input'];
};

export type QueryVariantSpecGroupsArgs = {
  variantId: Scalars['ID']['input'];
};

export type QueryVariantSpecsArgs = {
  variantId: Scalars['ID']['input'];
};

export type QueryVariantsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VariantFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<SortInput>>;
};

/** A comment on any record. */
export type RecordNoteDto = {
  authorId: Maybe<Scalars['ID']['output']>;
  authorName: Maybe<Scalars['String']['output']>;
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  isPinned: Scalars['Boolean']['output'];
  /** Set on a reply. */
  parentId: Maybe<Scalars['ID']['output']>;
};

/** A URL redirect. The WordPress migration lives or dies on these - every indexed legacy URL needs one. */
export type Redirect = {
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  /** Incoming path, always leading-slashed. */
  fromPath: Scalars['String']['output'];
  /** How many times this rule has fired. Zero usually means a typo. */
  hitCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  /** When true, fromPath is a POSIX regex and toPath may contain $1..$9 captures. */
  isRegex: Scalars['Boolean']['output'];
  lastHitAt: Maybe<Scalars['DateTime']['output']>;
  note: Maybe<Scalars['String']['output']>;
  siteId: Scalars['ID']['output'];
  /** 301 permanent by default; 302 for a temporary move. */
  statusCode: Scalars['Int']['output'];
  toPath: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type RedirectConnection = {
  edges: Array<RedirectEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type RedirectEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Redirect;
};

/** One row of a sitemap import. */
export type RedirectEntryInput = {
  fromPath: Scalars['String']['input'];
  statusCode?: InputMaybe<Scalars['Int']['input']>;
  toPath: Scalars['String']['input'];
};

export type RedirectFilterInput = {
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Matches either path. */
  search?: InputMaybe<Scalars['String']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
  /** Only rules that have never fired - the ones worth auditing before launch. */
  unusedOnly?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Outcome of a bulk redirect import. */
export type RedirectImportResult = {
  imported: Scalars['Int']['output'];
  /** Rules that already existed and were left untouched. */
  skipped: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export type RegisterRenditionInput = {
  assetId: Scalars['ID']['input'];
  bucketId: Scalars['ID']['input'];
  byteSize: Scalars['Int']['input'];
  height?: InputMaybe<Scalars['Int']['input']>;
  kind: Scalars['String']['input'];
  mimeType: Scalars['String']['input'];
  objectKey: Scalars['String']['input'];
  width?: InputMaybe<Scalars['Int']['input']>;
};

/** New position for one record in a reordered list. */
export type ReorderItemInput = {
  id: Scalars['ID']['input'];
  /** New sort position. Fractional values are expected and correct - dropping between two neighbours yields their midpoint, so siblings never need renumbering. */
  position: Scalars['Float']['input'];
};

export type RequestUploadInput = {
  bucketCode?: InputMaybe<Scalars['String']['input']>;
  byteSize: Scalars['Int']['input'];
  /** Hex SHA-256 computed by the client. Checked before a URL is issued, so a duplicate costs no transfer. */
  checksumSha256: Scalars['String']['input'];
  filename: Scalars['String']['input'];
  /** Folder segment, e.g. "brochures". */
  folder?: InputMaybe<Scalars['String']['input']>;
  mimeType: Scalars['String']['input'];
};

/** One resolved specification value on a variant. */
export type ResolvedSpecValue = {
  attributeCode: Scalars['String']['output'];
  attributeId: Scalars['ID']['output'];
  attributeName: Scalars['String']['output'];
  dataTypeCode: SpecDataType;
  /** What the page prints. Preserves the source string exactly as authored, e.g. "1015, 1105 (mm)". */
  displayValue: Scalars['String']['output'];
  groupId: Scalars['ID']['output'];
  groupName: Scalars['String']['output'];
  groupPath: Maybe<Scalars['String']['output']>;
  isComparable: Scalars['Boolean']['output'];
  isKeySpec: Scalars['Boolean']['output'];
  /** True when the variant overrides the model default for this attribute. */
  isOverridden: Scalars['Boolean']['output'];
  optionValue: Maybe<Scalars['String']['output']>;
  unitSymbol: Maybe<Scalars['String']['output']>;
  valueBool: Maybe<Scalars['Boolean']['output']>;
  valueIndex: Scalars['Int']['output'];
  valueNumeric: Maybe<Scalars['Float']['output']>;
  /** Upper bound for a range value. */
  valueNumericMax: Maybe<Scalars['Float']['output']>;
  valueText: Maybe<Scalars['String']['output']>;
};

/** What a restore touched. Restoring writes a NEW revision; history is never destroyed. */
export type RestoreResult = {
  entityId: Scalars['ID']['output'];
  objectKey: Scalars['String']['output'];
};

/** One field that differs between two revisions. */
export type RevisionDiffEntry = {
  after: Maybe<Scalars['JSONObject']['output']>;
  before: Maybe<Scalars['JSONObject']['output']>;
  field: Scalars['String']['output'];
};

/** A point-in-time snapshot of a record. */
export type RevisionDto = {
  changeNote: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  createdBy: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  /** Monotonic per record, computed in-statement. */
  revisionNo: Scalars['Int']['output'];
};

/** A named bundle of permissions. */
export type RoleDto = {
  code: Scalars['String']['output'];
  description: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  /** System roles cannot be renamed or removed. */
  isSystem: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
};

export type SavedViewColumnDto = {
  fieldKey: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isVisible: Scalars['Boolean']['output'];
  label: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
  width: Maybe<Scalars['Int']['output']>;
};

export type SavedViewColumnInput = {
  fieldKey: Scalars['String']['input'];
  isVisible?: InputMaybe<Scalars['Boolean']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
  width?: InputMaybe<Scalars['Int']['input']>;
};

/** A saved view with everything needed to render it in one round trip. */
export type SavedViewDetail = {
  columns: Array<SavedViewColumnDto>;
  filters: Array<SavedViewFilterDto>;
  sorts: Array<SavedViewSortDto>;
  view: SavedViewDto;
};

/** A saved table/kanban configuration. Personal unless ownerId is null. */
export type SavedViewDto = {
  createdAt: Scalars['DateTime']['output'];
  groupByField: Maybe<Scalars['String']['output']>;
  icon: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isDefault: Scalars['Boolean']['output'];
  /** System views cannot be deleted. */
  isSystem: Scalars['Boolean']['output'];
  kind: Scalars['String']['output'];
  name: Scalars['String']['output'];
  objectKey: Scalars['String']['output'];
  /** Null means shared with the whole workspace. */
  ownerId: Maybe<Scalars['ID']['output']>;
  pageSize: Scalars['Int']['output'];
  position: Scalars['Float']['output'];
  siteId: Maybe<Scalars['ID']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type SavedViewFilterDto = {
  /** How this joins the previous filter: and / or. */
  conjunction: Scalars['String']['output'];
  fieldKey: Scalars['String']['output'];
  /** Filters sharing a group index are bracketed together. */
  groupIndex: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  /** eq, neq, gt, lt, in, contains, is_null, between. */
  operator: Scalars['String']['output'];
  position: Scalars['Int']['output'];
  /** Operand; shape depends on the operator. */
  value: Maybe<Scalars['JSONObject']['output']>;
};

export type SavedViewFilterInput = {
  conjunction?: InputMaybe<Scalars['String']['input']>;
  fieldKey: Scalars['String']['input'];
  groupIndex?: InputMaybe<Scalars['Int']['input']>;
  operator: Scalars['String']['input'];
  value?: InputMaybe<Scalars['JSONObject']['input']>;
};

export type SavedViewSortDto = {
  direction: Scalars['String']['output'];
  fieldKey: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  nullsLast: Scalars['Boolean']['output'];
  position: Scalars['Int']['output'];
};

export type SavedViewSortInput = {
  direction?: InputMaybe<Scalars['String']['input']>;
  fieldKey: Scalars['String']['input'];
  nullsLast?: InputMaybe<Scalars['Boolean']['input']>;
  position?: InputMaybe<Scalars['Int']['input']>;
};

export type SetSpecValueInput = {
  attributeId: Scalars['ID']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  /** Verbatim source string for display. */
  rawText?: InputMaybe<Scalars['String']['input']>;
  unitId?: InputMaybe<Scalars['ID']['input']>;
  valueBool?: InputMaybe<Scalars['Boolean']['input']>;
  valueDate?: InputMaybe<Scalars['DateTime']['input']>;
  valueIndex?: InputMaybe<Scalars['Int']['input']>;
  valueNumeric?: InputMaybe<Scalars['Float']['input']>;
  valueNumericMax?: InputMaybe<Scalars['Float']['input']>;
  valueOptionId?: InputMaybe<Scalars['ID']['input']>;
  valueText?: InputMaybe<Scalars['String']['input']>;
};

export type SetTranslationInput = {
  entityId: Scalars['ID']['input'];
  /** Field name to translated value. */
  fields: Scalars['JSONObject']['input'];
  localeId: Scalars['ID']['input'];
  /** category, brand, model, variant, color, unit, spec_* */
  objectKey: Scalars['String']['input'];
};

/** A public website. The catalog is global; a site publishes parts of it through the *_site tables. */
export type Site = {
  /** GA / GTM / Pixel identifiers. */
  analyticsConfig: Scalars['JSONObject']['output'];
  code: Scalars['String']['output'];
  /** Phones, emails, addresses, socials. */
  contactConfig: Scalars['JSONObject']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
  primaryDomain: Scalars['String']['output'];
  tagline: Maybe<Scalars['String']['output']>;
  /** Colours, fonts, layout switches. */
  themeConfig: Scalars['JSONObject']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

/** Which sites a user may reach, and at what level. */
export type SiteAccessDto = {
  /** read, write, publish or admin. */
  accessLevel: Scalars['String']['output'];
  siteCode: Scalars['String']['output'];
  siteId: Scalars['ID']['output'];
  siteName: Scalars['String']['output'];
};

/** An additional domain pointing at a site. */
export type SiteDomain = {
  domain: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isCanonical: Scalars['Boolean']['output'];
  redirectsToCanonical: Scalars['Boolean']['output'];
  siteId: Scalars['ID']['output'];
};

export type SiteEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Site;
};

/** Ascending or descending order. */
export type SortDirection = 'ASC' | 'DESC';

/** One sort key. Apply several for a compound sort. */
export type SortInput = {
  direction?: SortDirection;
  /** Column to sort by. Only columns the resolver allow-lists are accepted - an arbitrary string is rejected rather than interpolated into SQL. */
  field: Scalars['String']['input'];
  /** Place NULLs last. Matters for optional columns such as launchYear. */
  nullsLast?: Scalars['Boolean']['input'];
};

/** A specification, defined once globally. "Lifting Capacity" exists exactly once and is linked into every category that shows it. */
export type SpecAttribute = {
  /** Globally unique, e.g. "hydraulics.lifting_capacity". */
  code: Scalars['String']['output'];
  dataTypeCode: SpecDataType;
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  groupId: Scalars['ID']['output'];
  helpText: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  /** Appears in the compare table. */
  isComparable: Scalars['Boolean']['output'];
  /** Appears as a filter facet. */
  isFilterable: Scalars['Boolean']['output'];
  /** Shown on listing cards, e.g. "45 HP". */
  isKeySpec: Scalars['Boolean']['output'];
  /** Allows more than one value. */
  isMultiValued: Scalars['Boolean']['output'];
  isRequired: Scalars['Boolean']['output'];
  isSearchable: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  placeholder: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  unitId: Maybe<Scalars['ID']['output']>;
};

export type SpecAttributeConnection = {
  edges: Array<SpecAttributeEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type SpecAttributeEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: SpecAttribute;
};

export type SpecAttributeFilterInput = {
  /** Attributes effective for this category. */
  categoryId?: InputMaybe<Scalars['ID']['input']>;
  dataTypeCode?: InputMaybe<SpecDataType>;
  groupId?: InputMaybe<Scalars['ID']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  isFilterable?: InputMaybe<Scalars['Boolean']['input']>;
  isKeySpec?: InputMaybe<Scalars['Boolean']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
};

/** How a specification value is stored and validated. */
export type SpecDataType =
  | 'boolean'
  | 'date'
  | 'decimal'
  | 'integer'
  | 'multi_option'
  | 'option'
  | 'range'
  | 'text';

export type SpecFilterInput = {
  /** Attribute code, e.g. "engine.hp_category". */
  attributeCode: Scalars['String']['input'];
  boolValue?: InputMaybe<Scalars['Boolean']['input']>;
  max?: InputMaybe<Scalars['Float']['input']>;
  min?: InputMaybe<Scalars['Float']['input']>;
  /** Option codes or values to match. */
  values?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** A heading in the n-level specification tree (ENGINE, TRANSMISSION…). */
export type SpecGroup = {
  code: Scalars['String']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  depth: Scalars['Int']['output'];
  description: Maybe<Scalars['String']['output']>;
  icon: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  parentId: Maybe<Scalars['ID']['output']>;
  path: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
};

/** A group of resolved values, for rendering the DETAILS panel. */
export type SpecGroupValues = {
  groupId: Scalars['ID']['output'];
  groupName: Scalars['String']['output'];
  groupPath: Maybe<Scalars['String']['output']>;
  groupPosition: Scalars['Float']['output'];
  values: Array<ResolvedSpecValue>;
};

/** An allowed value for an option-typed attribute (2WD, MU Series…). */
export type SpecOption = {
  attributeId: Scalars['ID']['output'];
  code: Scalars['String']['output'];
  description: Maybe<Scalars['String']['output']>;
  iconAssetId: Maybe<Scalars['ID']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  position: Scalars['Float']['output'];
  value: Scalars['String']['output'];
};

/** One frame of a spin set, with its URL resolved. */
export type SpinFrame = {
  assetId: Scalars['ID']['output'];
  rowIndex: Scalars['Int']['output'];
  seq: Scalars['Int']['output'];
  url: Scalars['String']['output'];
};

/** A 360-degree spin: an ordered set of frames. */
export type SpinSet = {
  autoplay: Scalars['Boolean']['output'];
  colorId: Maybe<Scalars['ID']['output']>;
  direction: Scalars['String']['output'];
  /** Maintained by trigger as frames are added or removed. */
  frameCount: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  modelId: Maybe<Scalars['ID']['output']>;
  name: Scalars['String']['output'];
  rowCount: Scalars['Int']['output'];
  variantId: Maybe<Scalars['ID']['output']>;
  viewKind: Scalars['String']['output'];
};

/** A storage bucket. Configured as data so it can change without a deploy. */
export type StorageBucket = {
  bucketName: Scalars['String']['output'];
  cdnUrl: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  isDefault: Scalars['Boolean']['output'];
  keyPrefix: Scalars['String']['output'];
  provider: Scalars['String']['output'];
  region: Maybe<Scalars['String']['output']>;
};

/** Models generating the most interest. */
export type TopModel = {
  brandName: Scalars['String']['output'];
  enquiryCount: Scalars['Int']['output'];
  modelId: Scalars['ID']['output'];
  modelName: Scalars['String']['output'];
};

/** An entity type that can be translated, and its translatable fields. */
export type TranslatableObject = {
  fields: Array<Scalars['String']['output']>;
  label: Scalars['String']['output'];
  objectKey: Scalars['String']['output'];
};

/** One record’s translation in one locale. */
export type Translation = {
  /** Translated values. A null field falls back to the base language on read. */
  fields: Scalars['JSONObject']['output'];
  localeCode: Scalars['String']['output'];
  localeId: Scalars['ID']['output'];
  localeName: Scalars['String']['output'];
};

/** How much of an entity type is translated into a locale. */
export type TranslationCoverage = {
  label: Scalars['String']['output'];
  localeCode: Scalars['String']['output'];
  objectKey: Scalars['String']['output'];
  percent: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
  translated: Scalars['Int']['output'];
};

/** A unit of measure, with optional conversion to a base unit. */
export type Unit = {
  baseUnitId: Maybe<Scalars['ID']['output']>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
  /** power, length, mass, volume, … */
  quantityKind: Scalars['String']['output'];
  symbol: Scalars['String']['output'];
  /** value * factor = value in the base unit. */
  toBaseFactor: Maybe<Scalars['Float']['output']>;
};

/** A record still awaiting translation. */
export type UntranslatedRecord = {
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};

export type UpdateAdminUserInput = {
  avatarAssetId?: InputMaybe<Scalars['ID']['input']>;
  fullName?: InputMaybe<Scalars['String']['input']>;
  jobTitle?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAssetInput = {
  /** Accessibility text and image SEO. */
  altText?: InputMaybe<Scalars['String']['input']>;
  caption?: InputMaybe<Scalars['String']['input']>;
  credit?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateBrandInput = {
  bannerAssetId?: InputMaybe<Scalars['ID']['input']>;
  countryCode?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  foundedYear?: InputMaybe<Scalars['Int']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  legalName?: InputMaybe<Scalars['String']['input']>;
  logoAssetId?: InputMaybe<Scalars['ID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  websiteUrl?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateCategoryInput = {
  bannerAssetId?: InputMaybe<Scalars['ID']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  displayConfig?: InputMaybe<Scalars['JSONObject']['input']>;
  iconAssetId?: InputMaybe<Scalars['ID']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateColourInput = {
  finish?: InputMaybe<Scalars['String']['input']>;
  hex?: InputMaybe<Scalars['String']['input']>;
  hexSecondary?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateModelInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  highlights?: InputMaybe<Array<Scalars['String']['input']>>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isDiscontinued?: InputMaybe<Scalars['Boolean']['input']>;
  isNewArrival?: InputMaybe<Scalars['Boolean']['input']>;
  launchYear?: InputMaybe<Scalars['Int']['input']>;
  modelNumber?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateRedirectInput = {
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isRegex?: InputMaybe<Scalars['Boolean']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  statusCode?: InputMaybe<Scalars['Int']['input']>;
  toPath?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateSiteInput = {
  analyticsConfig?: InputMaybe<Scalars['JSONObject']['input']>;
  contactConfig?: InputMaybe<Scalars['JSONObject']['input']>;
  defaultLocaleId?: InputMaybe<Scalars['ID']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  primaryDomain?: InputMaybe<Scalars['String']['input']>;
  tagline?: InputMaybe<Scalars['String']['input']>;
  themeConfig?: InputMaybe<Scalars['JSONObject']['input']>;
};

export type UpdateSpecAttributeInput = {
  helpText?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isComparable?: InputMaybe<Scalars['Boolean']['input']>;
  isFilterable?: InputMaybe<Scalars['Boolean']['input']>;
  isKeySpec?: InputMaybe<Scalars['Boolean']['input']>;
  isRequired?: InputMaybe<Scalars['Boolean']['input']>;
  isSearchable?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  placeholder?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  unitId?: InputMaybe<Scalars['ID']['input']>;
};

export type UpdateSpecGroupInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateVariantInput = {
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  position?: InputMaybe<Scalars['Float']['input']>;
  sku?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
  summary?: InputMaybe<Scalars['String']['input']>;
};

/** A purchasable configuration of a model: "2WD" / "4WD", "Standard" / "Deluxe", "With Quick Shifter". */
export type Variant = {
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  /** The variant shown first on the model page. */
  isDefault: Scalars['Boolean']['output'];
  model: Model;
  modelId: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  position: Scalars['Float']['output'];
  sku: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
  /** Resolved specs: model defaults overlaid with this variant’s overrides. */
  specSnapshot: Scalars['JSONObject']['output'];
  summary: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

/** A colour offered on a variant. */
export type VariantColour = {
  colorId: Scalars['ID']['output'];
  colourName: Scalars['String']['output'];
  finish: Maybe<Scalars['String']['output']>;
  hex: Maybe<Scalars['String']['output']>;
  imageAssetId: Maybe<Scalars['ID']['output']>;
  isActive: Scalars['Boolean']['output'];
  /** Per-variant marketing name, e.g. "Metallic Black DLX". */
  marketingName: Maybe<Scalars['String']['output']>;
  position: Scalars['Float']['output'];
  variantId: Scalars['ID']['output'];
};

export type VariantConnection = {
  edges: Array<VariantEdge>;
  pageInfo: PageInfo;
  /** Total rows matching the filter, ignoring pagination. Counted with a window function in the same query, so it costs no extra round trip. */
  totalCount: Scalars['Int']['output'];
};

export type VariantEdge = {
  /** Opaque cursor for this row. */
  cursor: Scalars['String']['output'];
  node: Variant;
};

export type VariantFilterInput = {
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isDefault?: InputMaybe<Scalars['Boolean']['input']>;
  modelId?: InputMaybe<Scalars['ID']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
};

export type LoginMutationVariables = Exact<{
  input: LoginInput;
}>;

export type LoginMutation = {
  login: {
    accessToken: string;
    expiresIn: number;
    user: {
      id: string;
      email: string;
      fullName: string;
      isSuperadmin: boolean;
      roles: Array<string>;
      permissions: Array<string>;
      siteIds: Array<string>;
    };
  };
};

export type RefreshTokenMutationVariables = Exact<{ [key: string]: never }>;

export type RefreshTokenMutation = {
  refreshToken: {
    accessToken: string;
    expiresIn: number;
    user: {
      id: string;
      email: string;
      fullName: string;
      isSuperadmin: boolean;
      roles: Array<string>;
      permissions: Array<string>;
      siteIds: Array<string>;
    };
  };
};

export type LogoutMutationVariables = Exact<{ [key: string]: never }>;

export type LogoutMutation = { logout: boolean };

export type LogoutAllMutationVariables = Exact<{ [key: string]: never }>;

export type LogoutAllMutation = { logoutAll: number };

export type MeQueryVariables = Exact<{ [key: string]: never }>;

export type MeQuery = {
  me: {
    id: string;
    email: string;
    fullName: string;
    isSuperadmin: boolean;
    roles: Array<string>;
    permissions: Array<string>;
    siteIds: Array<string>;
  };
};

export type SessionUserFragment = {
  id: string;
  email: string;
  fullName: string;
  isSuperadmin: boolean;
  roles: Array<string>;
  permissions: Array<string>;
  siteIds: Array<string>;
};

export type EnquiriesQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EnquiryFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type EnquiriesQuery = {
  enquiries: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        name: string;
        phone: string | null;
        email: string | null;
        company: string | null;
        city: string | null;
        message: string | null;
        statusCode: string;
        source: string;
        assignedTo: string | null;
        modelId: string | null;
        respondedAt: string | null;
        createdAt: string;
        deletedAt: string | null;
      };
    }>;
  };
};

export type EnquiryQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type EnquiryQuery = {
  enquiry: {
    id: string;
    name: string;
    phone: string | null;
    email: string | null;
    company: string | null;
    city: string | null;
    message: string | null;
    statusCode: string;
    source: string;
    referrer: string | null;
    utm: Record<string, unknown>;
    assignedTo: string | null;
    modelId: string | null;
    variantId: string | null;
    respondedAt: string | null;
    closedAt: string | null;
    createdAt: string;
    deletedAt: string | null;
  } | null;
};

export type DeleteEnquiryMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteEnquiryMutation = { deleteEnquiry: boolean };

export type EnquiryStatusesQueryVariables = Exact<{ [key: string]: never }>;

export type EnquiryStatusesQuery = {
  enquiryStatuses: Array<{
    code: string;
    name: string;
    description: string | null;
    colour: string | null;
    isDefault: boolean;
    isTerminal: boolean;
    isWon: boolean;
    position: number;
  }>;
};

export type ChangeEnquiryStatusMutationVariables = Exact<{
  enquiryId: Scalars['ID']['input'];
  statusCode: Scalars['String']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
}>;

export type ChangeEnquiryStatusMutation = {
  changeEnquiryStatus: { id: string; statusCode: string; respondedAt: string | null };
};

export type RedirectsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RedirectFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type RedirectsQuery = {
  redirects: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        fromPath: string;
        toPath: string;
        statusCode: number;
        isRegex: boolean;
        isActive: boolean;
        hitCount: number;
        lastHitAt: string | null;
        note: string | null;
        siteId: string;
        updatedAt: string;
        deletedAt: string | null;
      };
    }>;
  };
};

export type RedirectQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RedirectQuery = {
  redirect: {
    id: string;
    fromPath: string;
    toPath: string;
    statusCode: number;
    isRegex: boolean;
    isActive: boolean;
    hitCount: number;
    lastHitAt: string | null;
    note: string | null;
    siteId: string;
    updatedAt: string;
    deletedAt: string | null;
  } | null;
};

export type CreateRedirectMutationVariables = Exact<{
  input: CreateRedirectInput;
}>;

export type CreateRedirectMutation = {
  createRedirect: { id: string; fromPath: string; toPath: string };
};

export type UpdateRedirectMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateRedirectInput;
}>;

export type UpdateRedirectMutation = {
  updateRedirect: {
    id: string;
    toPath: string;
    statusCode: number;
    isRegex: boolean;
    isActive: boolean;
    note: string | null;
    updatedAt: string;
  };
};

export type DeleteRedirectMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteRedirectMutation = { deleteRedirect: boolean };

export type RestoreRedirectMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RestoreRedirectMutation = { restoreRedirect: { id: string; deletedAt: string | null } };

export type BulkDeleteRedirectsMutationVariables = Exact<{
  ids: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;

export type BulkDeleteRedirectsMutation = {
  bulkDeleteRedirects: {
    requested: number;
    succeeded: number;
    failed: number;
    failures: Array<{ id: string; reason: string }>;
  };
};

export type AdminUsersQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AdminUserFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type AdminUsersQuery = {
  adminUsers: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        email: string;
        fullName: string;
        phone: string | null;
        jobTitle: string | null;
        timezone: string;
        isActive: boolean;
        isSuperadmin: boolean;
        lastLoginAt: string | null;
        createdAt: string;
        deletedAt: string | null;
      };
    }>;
  };
};

export type AdminUserQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type AdminUserQuery = {
  adminUser: {
    id: string;
    email: string;
    fullName: string;
    phone: string | null;
    jobTitle: string | null;
    timezone: string;
    isActive: boolean;
    isSuperadmin: boolean;
    lastLoginAt: string | null;
    createdAt: string;
    deletedAt: string | null;
  } | null;
};

export type CreateAdminUserMutationVariables = Exact<{
  input: CreateAdminUserInput;
}>;

export type CreateAdminUserMutation = {
  createAdminUser: { id: string; email: string; fullName: string };
};

export type UpdateAdminUserMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateAdminUserInput;
}>;

export type UpdateAdminUserMutation = {
  updateAdminUser: {
    id: string;
    fullName: string;
    phone: string | null;
    jobTitle: string | null;
    timezone: string;
  };
};

export type DeleteAdminUserMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteAdminUserMutation = { deleteAdminUser: boolean };

export type UnitsQueryVariables = Exact<{ [key: string]: never }>;

export type UnitsQuery = {
  units: Array<{
    id: string;
    code: string;
    name: string;
    symbol: string;
    quantityKind: string;
    baseUnitId: string | null;
    toBaseFactor: number | null;
    position: number;
    isActive: boolean;
  }>;
};

export type CreateUnitMutationVariables = Exact<{
  input: CreateUnitInput;
}>;

export type CreateUnitMutation = { createUnit: { id: string; code: string; name: string } };

export type SitesQueryVariables = Exact<{ [key: string]: never }>;

export type SitesQuery = {
  sites: Array<{
    id: string;
    code: string;
    name: string;
    primaryDomain: string;
    tagline: string | null;
    position: number;
    isActive: boolean;
    updatedAt: string;
    deletedAt: string | null;
  }>;
};

export type SiteQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type SiteQuery = {
  site: {
    id: string;
    code: string;
    name: string;
    primaryDomain: string;
    tagline: string | null;
    position: number;
    isActive: boolean;
    updatedAt: string;
    deletedAt: string | null;
  } | null;
};

export type CreateSiteMutationVariables = Exact<{
  input: CreateSiteInput;
}>;

export type CreateSiteMutation = { createSite: { id: string; code: string; name: string } };

export type UpdateSiteMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateSiteInput;
}>;

export type UpdateSiteMutation = {
  updateSite: {
    id: string;
    name: string;
    primaryDomain: string;
    tagline: string | null;
    isActive: boolean;
    updatedAt: string;
  };
};

export type DeleteSiteMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteSiteMutation = { deleteSite: boolean };

export type RestoreSiteMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RestoreSiteMutation = { restoreSite: { id: string; deletedAt: string | null } };

export type RolesQueryVariables = Exact<{ [key: string]: never }>;

export type RolesQuery = {
  roles: Array<{
    id: string;
    code: string;
    name: string;
    description: string | null;
    isSystem: boolean;
    position: number;
  }>;
};

export type CreateRoleMutationVariables = Exact<{
  input: CreateRoleInput;
}>;

export type CreateRoleMutation = { createRole: { id: string; code: string; name: string } };

export type BrandsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BrandFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type BrandsQuery = {
  brands: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        code: string;
        name: string;
        slug: string;
        legalName: string | null;
        countryCode: string | null;
        websiteUrl: string | null;
        shortDescription: string | null;
        foundedYear: number | null;
        position: number;
        isActive: boolean;
        createdAt: string;
        updatedAt: string;
        deletedAt: string | null;
      };
    }>;
  };
};

export type BrandQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type BrandQuery = {
  brand: {
    id: string;
    code: string;
    name: string;
    slug: string;
    legalName: string | null;
    countryCode: string | null;
    websiteUrl: string | null;
    shortDescription: string | null;
    description: string | null;
    foundedYear: number | null;
    position: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
  } | null;
};

export type CreateBrandMutationVariables = Exact<{
  input: CreateBrandInput;
}>;

export type CreateBrandMutation = { createBrand: { id: string; code: string; name: string } };

export type UpdateBrandMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateBrandInput;
}>;

export type UpdateBrandMutation = {
  updateBrand: {
    id: string;
    code: string;
    name: string;
    slug: string;
    legalName: string | null;
    countryCode: string | null;
    websiteUrl: string | null;
    shortDescription: string | null;
    foundedYear: number | null;
    position: number;
    isActive: boolean;
    updatedAt: string;
  };
};

export type DeleteBrandMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteBrandMutation = { deleteBrand: boolean };

export type RestoreBrandMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RestoreBrandMutation = { restoreBrand: { id: string; deletedAt: string | null } };

export type ReorderBrandsMutationVariables = Exact<{
  items: Array<ReorderItemInput> | ReorderItemInput;
}>;

export type ReorderBrandsMutation = { reorderBrands: { succeeded: number; failed: number } };

export type BulkDeleteBrandsMutationVariables = Exact<{
  ids: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;

export type BulkDeleteBrandsMutation = {
  bulkDeleteBrands: {
    requested: number;
    succeeded: number;
    failed: number;
    failures: Array<{ id: string; reason: string }>;
  };
};

export type ModelsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ModelFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type ModelsQuery = {
  models: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        code: string;
        name: string;
        slug: string;
        modelNumber: string | null;
        launchYear: number | null;
        summary: string | null;
        position: number;
        isActive: boolean;
        isDiscontinued: boolean;
        isNewArrival: boolean;
        brandId: string;
        categoryId: string;
        updatedAt: string;
        deletedAt: string | null;
        brand: { id: string; name: string };
        category: { id: string; name: string };
      };
    }>;
  };
};

export type ModelQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type ModelQuery = {
  model: {
    id: string;
    code: string;
    name: string;
    slug: string;
    modelNumber: string | null;
    launchYear: number | null;
    summary: string | null;
    description: string | null;
    position: number;
    isActive: boolean;
    isDiscontinued: boolean;
    isNewArrival: boolean;
    brandId: string;
    categoryId: string;
    specSnapshot: Record<string, unknown>;
    updatedAt: string;
    deletedAt: string | null;
  } | null;
};

export type CreateModelMutationVariables = Exact<{
  input: CreateModelInput;
}>;

export type CreateModelMutation = { createModel: { id: string; code: string; name: string } };

export type UpdateModelMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateModelInput;
}>;

export type UpdateModelMutation = {
  updateModel: {
    id: string;
    name: string;
    modelNumber: string | null;
    launchYear: number | null;
    summary: string | null;
    isActive: boolean;
    isDiscontinued: boolean;
    isNewArrival: boolean;
    updatedAt: string;
  };
};

export type DeleteModelMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteModelMutation = { deleteModel: boolean };

export type RestoreModelMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RestoreModelMutation = { restoreModel: { id: string; deletedAt: string | null } };

export type BulkDeleteModelsMutationVariables = Exact<{
  ids: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;

export type BulkDeleteModelsMutation = {
  bulkDeleteModels: {
    requested: number;
    succeeded: number;
    failed: number;
    failures: Array<{ id: string; reason: string }>;
  };
};

export type VariantsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VariantFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type VariantsQuery = {
  variants: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        code: string;
        name: string;
        slug: string;
        sku: string | null;
        summary: string | null;
        position: number;
        isDefault: boolean;
        isActive: boolean;
        modelId: string;
        updatedAt: string;
        deletedAt: string | null;
        model: { id: string; name: string };
      };
    }>;
  };
};

export type VariantQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type VariantQuery = {
  variant: {
    id: string;
    code: string;
    name: string;
    slug: string;
    sku: string | null;
    summary: string | null;
    position: number;
    isDefault: boolean;
    isActive: boolean;
    modelId: string;
    specSnapshot: Record<string, unknown>;
    updatedAt: string;
    deletedAt: string | null;
  } | null;
};

export type CreateVariantMutationVariables = Exact<{
  input: CreateVariantInput;
}>;

export type CreateVariantMutation = { createVariant: { id: string; code: string; name: string } };

export type UpdateVariantMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateVariantInput;
}>;

export type UpdateVariantMutation = {
  updateVariant: {
    id: string;
    name: string;
    sku: string | null;
    summary: string | null;
    isActive: boolean;
    updatedAt: string;
  };
};

export type DeleteVariantMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteVariantMutation = { deleteVariant: boolean };

export type RestoreVariantMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RestoreVariantMutation = { restoreVariant: { id: string; deletedAt: string | null } };

export type ColoursQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ColourFilterInput>;
}>;

export type ColoursQuery = {
  colours: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        code: string;
        name: string;
        hex: string | null;
        hexSecondary: string | null;
        finish: string;
        position: number;
        isActive: boolean;
        deletedAt: string | null;
      };
    }>;
  };
};

export type ColourQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type ColourQuery = {
  colour: {
    id: string;
    code: string;
    name: string;
    hex: string | null;
    hexSecondary: string | null;
    finish: string;
    position: number;
    isActive: boolean;
    deletedAt: string | null;
  } | null;
};

export type CreateColourMutationVariables = Exact<{
  input: CreateColourInput;
}>;

export type CreateColourMutation = { createColour: { id: string; code: string; name: string } };

export type UpdateColourMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateColourInput;
}>;

export type UpdateColourMutation = {
  updateColour: {
    id: string;
    name: string;
    hex: string | null;
    hexSecondary: string | null;
    finish: string;
    isActive: boolean;
  };
};

export type DeleteColourMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteColourMutation = { deleteColour: boolean };

export type RestoreColourMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RestoreColourMutation = { restoreColour: { id: string; deletedAt: string | null } };

export type CatalogObjectsQueryVariables = Exact<{ [key: string]: never }>;

export type CatalogObjectsQuery = {
  catalogObjects: Array<{
    key: string;
    tableName: string;
    label: string;
    labelPlural: string;
    icon: string | null;
    isHidden: boolean;
    position: number;
  }>;
};

export type CategoriesQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CategoryFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type CategoriesQuery = {
  categories: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        code: string;
        name: string;
        slug: string;
        parentId: string | null;
        depth: number;
        isLeaf: boolean;
        shortDescription: string | null;
        position: number;
        isActive: boolean;
        updatedAt: string;
        deletedAt: string | null;
      };
    }>;
  };
};

export type CategoryQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type CategoryQuery = {
  category: {
    id: string;
    code: string;
    name: string;
    slug: string;
    parentId: string | null;
    depth: number;
    isLeaf: boolean;
    shortDescription: string | null;
    description: string | null;
    position: number;
    isActive: boolean;
    updatedAt: string;
    deletedAt: string | null;
  } | null;
};

export type CreateCategoryMutationVariables = Exact<{
  input: CreateCategoryInput;
}>;

export type CreateCategoryMutation = { createCategory: { id: string; code: string; name: string } };

export type UpdateCategoryMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateCategoryInput;
}>;

export type UpdateCategoryMutation = {
  updateCategory: {
    id: string;
    name: string;
    shortDescription: string | null;
    isActive: boolean;
    updatedAt: string;
  };
};

export type DeleteCategoryMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteCategoryMutation = { deleteCategory: boolean };

export type RestoreCategoryMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RestoreCategoryMutation = { restoreCategory: { id: string; deletedAt: string | null } };

export type BulkDeleteCategoriesMutationVariables = Exact<{
  ids: Array<Scalars['ID']['input']> | Scalars['ID']['input'];
}>;

export type BulkDeleteCategoriesMutation = {
  bulkDeleteCategories: {
    requested: number;
    succeeded: number;
    failed: number;
    failures: Array<{ id: string; reason: string }>;
  };
};

export type CategoryTreeQueryVariables = Exact<{
  rootId?: InputMaybe<Scalars['ID']['input']>;
  siteId?: InputMaybe<Scalars['ID']['input']>;
}>;

export type CategoryTreeQuery = {
  categoryTree: Array<{
    id: string;
    code: string;
    name: string;
    slug: string;
    parentId: string | null;
    depth: number;
    path: string | null;
    urlPath: string;
    breadcrumb: Array<string>;
    position: number;
    isLeaf: boolean;
    directModelCount: number;
    branchModelCount: number;
  }>;
};

export type SpecAttributesQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SpecAttributeFilterInput>;
  sort?: InputMaybe<Array<SortInput> | SortInput>;
}>;

export type SpecAttributesQuery = {
  specAttributes: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        code: string;
        name: string;
        dataTypeCode: SpecDataType;
        groupId: string;
        unitId: string | null;
        isFilterable: boolean;
        isComparable: boolean;
        isKeySpec: boolean;
        isSearchable: boolean;
        isMultiValued: boolean;
        isRequired: boolean;
        position: number;
        isActive: boolean;
        deletedAt: string | null;
      };
    }>;
  };
};

export type SpecAttributeQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type SpecAttributeQuery = {
  specAttribute: {
    id: string;
    code: string;
    name: string;
    dataTypeCode: SpecDataType;
    groupId: string;
    unitId: string | null;
    helpText: string | null;
    placeholder: string | null;
    isFilterable: boolean;
    isComparable: boolean;
    isKeySpec: boolean;
    isSearchable: boolean;
    isMultiValued: boolean;
    isRequired: boolean;
    position: number;
    isActive: boolean;
    deletedAt: string | null;
  } | null;
};

export type CreateSpecAttributeMutationVariables = Exact<{
  input: CreateSpecAttributeInput;
}>;

export type CreateSpecAttributeMutation = {
  createSpecAttribute: { id: string; code: string; name: string };
};

export type UpdateSpecAttributeMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateSpecAttributeInput;
}>;

export type UpdateSpecAttributeMutation = {
  updateSpecAttribute: {
    id: string;
    name: string;
    helpText: string | null;
    isFilterable: boolean;
    isComparable: boolean;
    isKeySpec: boolean;
    isSearchable: boolean;
    isActive: boolean;
  };
};

export type DeleteSpecAttributeMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteSpecAttributeMutation = { deleteSpecAttribute: boolean };

export type SpecGroupsQueryVariables = Exact<{ [key: string]: never }>;

export type SpecGroupsQuery = {
  specGroups: Array<{
    id: string;
    code: string;
    name: string;
    parentId: string | null;
    depth: number;
    path: string | null;
    position: number;
    isActive: boolean;
  }>;
};

export type AssetsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AssetFilterInput>;
}>;

export type AssetsQuery = {
  assets: {
    totalCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        originalFilename: string;
        mimeType: string;
        byteSize: number;
        width: number | null;
        height: number | null;
        title: string | null;
        altText: string | null;
        uploadStatus: string;
        createdAt: string;
        deletedAt: string | null;
      };
    }>;
  };
};

export type UpdateAssetMutationVariables = Exact<{
  id: Scalars['ID']['input'];
  input: UpdateAssetInput;
}>;

export type UpdateAssetMutation = {
  updateAsset: { id: string; title: string | null; altText: string | null };
};

export type DeleteAssetMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteAssetMutation = { deleteAsset: boolean };

export type RecordNotesQueryVariables = Exact<{
  objectKey: Scalars['String']['input'];
  entityId: Scalars['ID']['input'];
}>;

export type RecordNotesQuery = {
  recordNotes: Array<{
    id: string;
    body: string;
    isPinned: boolean;
    createdAt: string;
    authorId: string | null;
    authorName: string | null;
  }>;
};

export type AddRecordNoteMutationVariables = Exact<{
  objectKey: Scalars['String']['input'];
  entityId: Scalars['ID']['input'];
  body: Scalars['String']['input'];
}>;

export type AddRecordNoteMutation = {
  addRecordNote: { id: string; body: string; createdAt: string; authorName: string | null };
};

export type DeleteRecordNoteMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type DeleteRecordNoteMutation = { deleteRecordNote: boolean };

export type AuditTrailQueryVariables = Exact<{
  filter?: InputMaybe<AuditFilterInput>;
}>;

export type AuditTrailQuery = {
  auditTrail: Array<{
    id: string;
    occurredAt: string;
    actorId: string | null;
    actorLabel: string | null;
    action: string;
    entityTable: string;
    changedFields: Array<string> | null;
    requestId: string | null;
  }>;
};

export type RevisionsQueryVariables = Exact<{
  objectKey: Scalars['String']['input'];
  entityId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;

export type RevisionsQuery = {
  revisions: Array<{
    id: string;
    revisionNo: number;
    changeNote: string | null;
    createdAt: string;
    createdBy: string | null;
  }>;
};

export type RevisionDiffQueryVariables = Exact<{
  objectKey: Scalars['String']['input'];
  fromRevisionId: Scalars['ID']['input'];
  toRevisionId: Scalars['ID']['input'];
}>;

export type RevisionDiffQuery = {
  revisionDiff: Array<{
    field: string;
    before: Record<string, unknown> | null;
    after: Record<string, unknown> | null;
  }>;
};

export type RestoreRevisionMutationVariables = Exact<{
  objectKey: Scalars['String']['input'];
  revisionId: Scalars['ID']['input'];
}>;

export type RestoreRevisionMutation = { restoreRevision: { objectKey: string; entityId: string } };

export type FavouritesQueryVariables = Exact<{ [key: string]: never }>;

export type FavouritesQuery = {
  favourites: Array<{
    id: string;
    objectKey: string | null;
    entityId: string | null;
    viewId: string | null;
    label: string | null;
    position: number;
    folderId: string | null;
    folderName: string | null;
  }>;
};

export type AddFavouriteMutationVariables = Exact<{
  input: AddFavouriteInput;
}>;

export type AddFavouriteMutation = {
  addFavourite: {
    id: string;
    objectKey: string | null;
    entityId: string | null;
    label: string | null;
  } | null;
};

export type RemoveFavouriteMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;

export type RemoveFavouriteMutation = { removeFavourite: boolean };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const SessionUserFragmentDoc = new TypedDocumentString(
  `
    fragment SessionUser on AuthUser {
  id
  email
  fullName
  isSuperadmin
  roles
  permissions
  siteIds
}
    `,
  { fragmentName: 'SessionUser' }
) as unknown as TypedDocumentString<SessionUserFragment, unknown>;
export const LoginDocument = new TypedDocumentString(`
    mutation Login($input: LoginInput!) {
  login(input: $input) {
    accessToken
    expiresIn
    user {
      ...SessionUser
    }
  }
}
    fragment SessionUser on AuthUser {
  id
  email
  fullName
  isSuperadmin
  roles
  permissions
  siteIds
}`) as unknown as TypedDocumentString<LoginMutation, LoginMutationVariables>;
export const RefreshTokenDocument = new TypedDocumentString(`
    mutation RefreshToken {
  refreshToken {
    accessToken
    expiresIn
    user {
      ...SessionUser
    }
  }
}
    fragment SessionUser on AuthUser {
  id
  email
  fullName
  isSuperadmin
  roles
  permissions
  siteIds
}`) as unknown as TypedDocumentString<RefreshTokenMutation, RefreshTokenMutationVariables>;
export const LogoutDocument = new TypedDocumentString(`
    mutation Logout {
  logout
}
    `) as unknown as TypedDocumentString<LogoutMutation, LogoutMutationVariables>;
export const LogoutAllDocument = new TypedDocumentString(`
    mutation LogoutAll {
  logoutAll
}
    `) as unknown as TypedDocumentString<LogoutAllMutation, LogoutAllMutationVariables>;
export const MeDocument = new TypedDocumentString(`
    query Me {
  me {
    ...SessionUser
  }
}
    fragment SessionUser on AuthUser {
  id
  email
  fullName
  isSuperadmin
  roles
  permissions
  siteIds
}`) as unknown as TypedDocumentString<MeQuery, MeQueryVariables>;
export const EnquiriesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<EnquiriesQuery, EnquiriesQueryVariables>;
export const EnquiryDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<EnquiryQuery, EnquiryQueryVariables>;
export const DeleteEnquiryDocument = new TypedDocumentString(`
    mutation DeleteEnquiry($id: ID!) {
  deleteEnquiry(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteEnquiryMutation, DeleteEnquiryMutationVariables>;
export const EnquiryStatusesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<EnquiryStatusesQuery, EnquiryStatusesQueryVariables>;
export const ChangeEnquiryStatusDocument = new TypedDocumentString(`
    mutation ChangeEnquiryStatus($enquiryId: ID!, $statusCode: String!, $note: String) {
  changeEnquiryStatus(enquiryId: $enquiryId, statusCode: $statusCode, note: $note) {
    id
    statusCode
    respondedAt
  }
}
    `) as unknown as TypedDocumentString<
  ChangeEnquiryStatusMutation,
  ChangeEnquiryStatusMutationVariables
>;
export const RedirectsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<RedirectsQuery, RedirectsQueryVariables>;
export const RedirectDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<RedirectQuery, RedirectQueryVariables>;
export const CreateRedirectDocument = new TypedDocumentString(`
    mutation CreateRedirect($input: CreateRedirectInput!) {
  createRedirect(input: $input) {
    id
    fromPath
    toPath
  }
}
    `) as unknown as TypedDocumentString<CreateRedirectMutation, CreateRedirectMutationVariables>;
export const UpdateRedirectDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<UpdateRedirectMutation, UpdateRedirectMutationVariables>;
export const DeleteRedirectDocument = new TypedDocumentString(`
    mutation DeleteRedirect($id: ID!) {
  deleteRedirect(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteRedirectMutation, DeleteRedirectMutationVariables>;
export const RestoreRedirectDocument = new TypedDocumentString(`
    mutation RestoreRedirect($id: ID!) {
  restoreRedirect(id: $id) {
    id
    deletedAt
  }
}
    `) as unknown as TypedDocumentString<RestoreRedirectMutation, RestoreRedirectMutationVariables>;
export const BulkDeleteRedirectsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<
  BulkDeleteRedirectsMutation,
  BulkDeleteRedirectsMutationVariables
>;
export const AdminUsersDocument = new TypedDocumentString(`
    query AdminUsers($first: Int, $after: String, $filter: AdminUserFilterInput, $sort: [SortInput!]) {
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
    `) as unknown as TypedDocumentString<AdminUsersQuery, AdminUsersQueryVariables>;
export const AdminUserDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<AdminUserQuery, AdminUserQueryVariables>;
export const CreateAdminUserDocument = new TypedDocumentString(`
    mutation CreateAdminUser($input: CreateAdminUserInput!) {
  createAdminUser(input: $input) {
    id
    email
    fullName
  }
}
    `) as unknown as TypedDocumentString<CreateAdminUserMutation, CreateAdminUserMutationVariables>;
export const UpdateAdminUserDocument = new TypedDocumentString(`
    mutation UpdateAdminUser($id: ID!, $input: UpdateAdminUserInput!) {
  updateAdminUser(id: $id, input: $input) {
    id
    fullName
    phone
    jobTitle
    timezone
  }
}
    `) as unknown as TypedDocumentString<UpdateAdminUserMutation, UpdateAdminUserMutationVariables>;
export const DeleteAdminUserDocument = new TypedDocumentString(`
    mutation DeleteAdminUser($id: ID!) {
  deleteAdminUser(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteAdminUserMutation, DeleteAdminUserMutationVariables>;
export const UnitsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<UnitsQuery, UnitsQueryVariables>;
export const CreateUnitDocument = new TypedDocumentString(`
    mutation CreateUnit($input: CreateUnitInput!) {
  createUnit(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateUnitMutation, CreateUnitMutationVariables>;
export const SitesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<SitesQuery, SitesQueryVariables>;
export const SiteDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<SiteQuery, SiteQueryVariables>;
export const CreateSiteDocument = new TypedDocumentString(`
    mutation CreateSite($input: CreateSiteInput!) {
  createSite(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateSiteMutation, CreateSiteMutationVariables>;
export const UpdateSiteDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<UpdateSiteMutation, UpdateSiteMutationVariables>;
export const DeleteSiteDocument = new TypedDocumentString(`
    mutation DeleteSite($id: ID!) {
  deleteSite(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteSiteMutation, DeleteSiteMutationVariables>;
export const RestoreSiteDocument = new TypedDocumentString(`
    mutation RestoreSite($id: ID!) {
  restoreSite(id: $id) {
    id
    deletedAt
  }
}
    `) as unknown as TypedDocumentString<RestoreSiteMutation, RestoreSiteMutationVariables>;
export const RolesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<RolesQuery, RolesQueryVariables>;
export const CreateRoleDocument = new TypedDocumentString(`
    mutation CreateRole($input: CreateRoleInput!) {
  createRole(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateRoleMutation, CreateRoleMutationVariables>;
export const BrandsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<BrandsQuery, BrandsQueryVariables>;
export const BrandDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<BrandQuery, BrandQueryVariables>;
export const CreateBrandDocument = new TypedDocumentString(`
    mutation CreateBrand($input: CreateBrandInput!) {
  createBrand(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateBrandMutation, CreateBrandMutationVariables>;
export const UpdateBrandDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<UpdateBrandMutation, UpdateBrandMutationVariables>;
export const DeleteBrandDocument = new TypedDocumentString(`
    mutation DeleteBrand($id: ID!) {
  deleteBrand(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteBrandMutation, DeleteBrandMutationVariables>;
export const RestoreBrandDocument = new TypedDocumentString(`
    mutation RestoreBrand($id: ID!) {
  restoreBrand(id: $id) {
    id
    deletedAt
  }
}
    `) as unknown as TypedDocumentString<RestoreBrandMutation, RestoreBrandMutationVariables>;
export const ReorderBrandsDocument = new TypedDocumentString(`
    mutation ReorderBrands($items: [ReorderItemInput!]!) {
  reorderBrands(items: $items) {
    succeeded
    failed
  }
}
    `) as unknown as TypedDocumentString<ReorderBrandsMutation, ReorderBrandsMutationVariables>;
export const BulkDeleteBrandsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<
  BulkDeleteBrandsMutation,
  BulkDeleteBrandsMutationVariables
>;
export const ModelsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<ModelsQuery, ModelsQueryVariables>;
export const ModelDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<ModelQuery, ModelQueryVariables>;
export const CreateModelDocument = new TypedDocumentString(`
    mutation CreateModel($input: CreateModelInput!) {
  createModel(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateModelMutation, CreateModelMutationVariables>;
export const UpdateModelDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<UpdateModelMutation, UpdateModelMutationVariables>;
export const DeleteModelDocument = new TypedDocumentString(`
    mutation DeleteModel($id: ID!) {
  deleteModel(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteModelMutation, DeleteModelMutationVariables>;
export const RestoreModelDocument = new TypedDocumentString(`
    mutation RestoreModel($id: ID!) {
  restoreModel(id: $id) {
    id
    deletedAt
  }
}
    `) as unknown as TypedDocumentString<RestoreModelMutation, RestoreModelMutationVariables>;
export const BulkDeleteModelsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<
  BulkDeleteModelsMutation,
  BulkDeleteModelsMutationVariables
>;
export const VariantsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<VariantsQuery, VariantsQueryVariables>;
export const VariantDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<VariantQuery, VariantQueryVariables>;
export const CreateVariantDocument = new TypedDocumentString(`
    mutation CreateVariant($input: CreateVariantInput!) {
  createVariant(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateVariantMutation, CreateVariantMutationVariables>;
export const UpdateVariantDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<UpdateVariantMutation, UpdateVariantMutationVariables>;
export const DeleteVariantDocument = new TypedDocumentString(`
    mutation DeleteVariant($id: ID!) {
  deleteVariant(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteVariantMutation, DeleteVariantMutationVariables>;
export const RestoreVariantDocument = new TypedDocumentString(`
    mutation RestoreVariant($id: ID!) {
  restoreVariant(id: $id) {
    id
    deletedAt
  }
}
    `) as unknown as TypedDocumentString<RestoreVariantMutation, RestoreVariantMutationVariables>;
export const ColoursDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<ColoursQuery, ColoursQueryVariables>;
export const ColourDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<ColourQuery, ColourQueryVariables>;
export const CreateColourDocument = new TypedDocumentString(`
    mutation CreateColour($input: CreateColourInput!) {
  createColour(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateColourMutation, CreateColourMutationVariables>;
export const UpdateColourDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<UpdateColourMutation, UpdateColourMutationVariables>;
export const DeleteColourDocument = new TypedDocumentString(`
    mutation DeleteColour($id: ID!) {
  deleteColour(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteColourMutation, DeleteColourMutationVariables>;
export const RestoreColourDocument = new TypedDocumentString(`
    mutation RestoreColour($id: ID!) {
  restoreColour(id: $id) {
    id
    deletedAt
  }
}
    `) as unknown as TypedDocumentString<RestoreColourMutation, RestoreColourMutationVariables>;
export const CatalogObjectsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<CatalogObjectsQuery, CatalogObjectsQueryVariables>;
export const CategoriesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<CategoriesQuery, CategoriesQueryVariables>;
export const CategoryDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<CategoryQuery, CategoryQueryVariables>;
export const CreateCategoryDocument = new TypedDocumentString(`
    mutation CreateCategory($input: CreateCategoryInput!) {
  createCategory(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<CreateCategoryMutation, CreateCategoryMutationVariables>;
export const UpdateCategoryDocument = new TypedDocumentString(`
    mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {
  updateCategory(id: $id, input: $input) {
    id
    name
    shortDescription
    isActive
    updatedAt
  }
}
    `) as unknown as TypedDocumentString<UpdateCategoryMutation, UpdateCategoryMutationVariables>;
export const DeleteCategoryDocument = new TypedDocumentString(`
    mutation DeleteCategory($id: ID!) {
  deleteCategory(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteCategoryMutation, DeleteCategoryMutationVariables>;
export const RestoreCategoryDocument = new TypedDocumentString(`
    mutation RestoreCategory($id: ID!) {
  restoreCategory(id: $id) {
    id
    deletedAt
  }
}
    `) as unknown as TypedDocumentString<RestoreCategoryMutation, RestoreCategoryMutationVariables>;
export const BulkDeleteCategoriesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<
  BulkDeleteCategoriesMutation,
  BulkDeleteCategoriesMutationVariables
>;
export const CategoryTreeDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<CategoryTreeQuery, CategoryTreeQueryVariables>;
export const SpecAttributesDocument = new TypedDocumentString(`
    query SpecAttributes($first: Int, $after: String, $filter: SpecAttributeFilterInput, $sort: [SortInput!]) {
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
    `) as unknown as TypedDocumentString<SpecAttributesQuery, SpecAttributesQueryVariables>;
export const SpecAttributeDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<SpecAttributeQuery, SpecAttributeQueryVariables>;
export const CreateSpecAttributeDocument = new TypedDocumentString(`
    mutation CreateSpecAttribute($input: CreateSpecAttributeInput!) {
  createSpecAttribute(input: $input) {
    id
    code
    name
  }
}
    `) as unknown as TypedDocumentString<
  CreateSpecAttributeMutation,
  CreateSpecAttributeMutationVariables
>;
export const UpdateSpecAttributeDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<
  UpdateSpecAttributeMutation,
  UpdateSpecAttributeMutationVariables
>;
export const DeleteSpecAttributeDocument = new TypedDocumentString(`
    mutation DeleteSpecAttribute($id: ID!) {
  deleteSpecAttribute(id: $id)
}
    `) as unknown as TypedDocumentString<
  DeleteSpecAttributeMutation,
  DeleteSpecAttributeMutationVariables
>;
export const SpecGroupsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<SpecGroupsQuery, SpecGroupsQueryVariables>;
export const AssetsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<AssetsQuery, AssetsQueryVariables>;
export const UpdateAssetDocument = new TypedDocumentString(`
    mutation UpdateAsset($id: ID!, $input: UpdateAssetInput!) {
  updateAsset(id: $id, input: $input) {
    id
    title
    altText
  }
}
    `) as unknown as TypedDocumentString<UpdateAssetMutation, UpdateAssetMutationVariables>;
export const DeleteAssetDocument = new TypedDocumentString(`
    mutation DeleteAsset($id: ID!) {
  deleteAsset(id: $id)
}
    `) as unknown as TypedDocumentString<DeleteAssetMutation, DeleteAssetMutationVariables>;
export const RecordNotesDocument = new TypedDocumentString(`
    query RecordNotes($objectKey: String!, $entityId: ID!) {
  recordNotes(objectKey: $objectKey, entityId: $entityId) {
    id
    body
    isPinned
    createdAt
    authorId
    authorName
  }
}
    `) as unknown as TypedDocumentString<RecordNotesQuery, RecordNotesQueryVariables>;
export const AddRecordNoteDocument = new TypedDocumentString(`
    mutation AddRecordNote($objectKey: String!, $entityId: ID!, $body: String!) {
  addRecordNote(objectKey: $objectKey, entityId: $entityId, body: $body) {
    id
    body
    createdAt
    authorName
  }
}
    `) as unknown as TypedDocumentString<AddRecordNoteMutation, AddRecordNoteMutationVariables>;
export const DeleteRecordNoteDocument = new TypedDocumentString(`
    mutation DeleteRecordNote($id: ID!) {
  deleteRecordNote(id: $id)
}
    `) as unknown as TypedDocumentString<
  DeleteRecordNoteMutation,
  DeleteRecordNoteMutationVariables
>;
export const AuditTrailDocument = new TypedDocumentString(`
    query AuditTrail($filter: AuditFilterInput) {
  auditTrail(filter: $filter) {
    id
    occurredAt
    actorId
    actorLabel
    action
    entityTable
    changedFields
    requestId
  }
}
    `) as unknown as TypedDocumentString<AuditTrailQuery, AuditTrailQueryVariables>;
export const RevisionsDocument = new TypedDocumentString(`
    query Revisions($objectKey: String!, $entityId: ID!, $limit: Int) {
  revisions(objectKey: $objectKey, entityId: $entityId, limit: $limit) {
    id
    revisionNo
    changeNote
    createdAt
    createdBy
  }
}
    `) as unknown as TypedDocumentString<RevisionsQuery, RevisionsQueryVariables>;
export const RevisionDiffDocument = new TypedDocumentString(`
    query RevisionDiff($objectKey: String!, $fromRevisionId: ID!, $toRevisionId: ID!) {
  revisionDiff(
    objectKey: $objectKey
    fromRevisionId: $fromRevisionId
    toRevisionId: $toRevisionId
  ) {
    field
    before
    after
  }
}
    `) as unknown as TypedDocumentString<RevisionDiffQuery, RevisionDiffQueryVariables>;
export const RestoreRevisionDocument = new TypedDocumentString(`
    mutation RestoreRevision($objectKey: String!, $revisionId: ID!) {
  restoreRevision(objectKey: $objectKey, revisionId: $revisionId) {
    objectKey
    entityId
  }
}
    `) as unknown as TypedDocumentString<RestoreRevisionMutation, RestoreRevisionMutationVariables>;
export const FavouritesDocument = new TypedDocumentString(`
    query Favourites {
  favourites {
    id
    objectKey
    entityId
    viewId
    label
    position
    folderId
    folderName
  }
}
    `) as unknown as TypedDocumentString<FavouritesQuery, FavouritesQueryVariables>;
export const AddFavouriteDocument = new TypedDocumentString(`
    mutation AddFavourite($input: AddFavouriteInput!) {
  addFavourite(input: $input) {
    id
    objectKey
    entityId
    label
  }
}
    `) as unknown as TypedDocumentString<AddFavouriteMutation, AddFavouriteMutationVariables>;
export const RemoveFavouriteDocument = new TypedDocumentString(`
    mutation RemoveFavourite($id: ID!) {
  removeFavourite(id: $id)
}
    `) as unknown as TypedDocumentString<RemoveFavouriteMutation, RemoveFavouriteMutationVariables>;

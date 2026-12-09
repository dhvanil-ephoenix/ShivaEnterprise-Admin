import type { ObjectDescriptor } from '@/features/objects/descriptor';
import {
  AssetsDocument,
  BulkDeleteCategoriesDocument,
  CategoriesDocument,
  CategoryDocument,
  CreateCategoryDocument,
  CreateSpecAttributeDocument,
  DeleteAssetDocument,
  DeleteCategoryDocument,
  DeleteSpecAttributeDocument,
  RestoreCategoryDocument,
  SpecAttributeDocument,
  SpecAttributesDocument,
  UpdateAssetDocument,
  UpdateCategoryDocument,
  UpdateSpecAttributeDocument
} from '@/features/objects/queries/structure.queries';

/**
 * Category, spec attribute and asset.
 *
 * These back the interim grids at `/taxonomy`, `/specs` and `/media` so nothing
 * is a dead link. Each is getting a bespoke screen - the n-level tree, the
 * dictionary with inheritance, the folder tree and uploader - and these
 * descriptors keep working underneath them: the record page and the search stay
 * the same however the list is drawn.
 */

export const categoryDescriptor: ObjectDescriptor = {
  key: 'category',
  mode: 'cursor',
  list: CategoriesDocument,
  detail: CategoryDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', editable: true, width: 220 },
    { key: 'code', label: 'Code', type: 'code', width: 180 },
    /**
     * Both maintained by `tree_path_maintain()` when a node is re-parented, so
     * neither is editable here. Moving a category is the `moveCategory`
     * mutation, which cascades to every descendant.
     */
    { key: 'depth', label: 'Depth', type: 'number', width: 70 },
    { key: 'isLeaf', label: 'Leaf', type: 'boolean', width: 70 },
    { key: 'shortDescription', label: 'Description', type: 'text', editable: true, width: 280 },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 },
    { key: 'position', label: 'Order', type: 'position', width: 70, visible: false },
    { key: 'updatedAt', label: 'Updated', type: 'date', width: 120 }
  ],

  sortable: ['name', 'code', 'position', 'depth', 'createdAt'],
  defaultSort: { field: 'position', direction: 'ASC' },

  filters: {
    search: { type: 'text' },
    isActive: { type: 'boolean' },
    isLeaf: { type: 'boolean' },
    parentId: { type: 'ref', object: 'category' }
  },

  mutations: {
    create: CreateCategoryDocument,
    update: UpdateCategoryDocument,
    remove: DeleteCategoryDocument,
    restore: RestoreCategoryDocument,
    bulkDelete: BulkDeleteCategoriesDocument
  },

  softDelete: true
};

export const specAttributeDescriptor: ObjectDescriptor = {
  key: 'spec_attribute',
  mode: 'cursor',
  list: SpecAttributesDocument,
  detail: SpecAttributeDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', editable: true, width: 200 },
    { key: 'code', label: 'Code', type: 'code', width: 260 },
    /**
     * Read-only: the data type decides which value column a spec uses and is
     * validated by `spec_value_validate()`. Changing it under existing values
     * would invalidate them, so it is a deliberate migration, not a cell edit.
     */
    { key: 'dataTypeCode', label: 'Type', type: 'text', width: 100 },
    { key: 'isFilterable', label: 'Filter', type: 'boolean', editable: true, width: 80 },
    { key: 'isKeySpec', label: 'Key spec', type: 'boolean', editable: true, width: 90 },
    { key: 'isComparable', label: 'Compare', type: 'boolean', editable: true, width: 90 },
    { key: 'isSearchable', label: 'Search', type: 'boolean', editable: true, width: 80 },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 },
    { key: 'position', label: 'Order', type: 'position', width: 70, visible: false }
  ],

  sortable: ['name', 'code', 'position'],
  defaultSort: { field: 'name', direction: 'ASC' },

  filters: {
    search: { type: 'text' },
    isFilterable: { type: 'boolean' },
    isKeySpec: { type: 'boolean' },
    categoryId: { type: 'ref', object: 'category' }
  },

  /** No restore: `spec_attribute` has delete but the API exposes no restore. */
  mutations: {
    create: CreateSpecAttributeDocument,
    update: UpdateSpecAttributeDocument,
    remove: DeleteSpecAttributeDocument
  }
};

export const assetDescriptor: ObjectDescriptor = {
  key: 'asset',
  mode: 'cursor',
  list: AssetsDocument,
  /** No `detail`: the API has no single-`asset` query, only `assets`. */
  titleField: 'originalFilename',

  fields: [
    { key: 'originalFilename', label: 'File', type: 'text', width: 260 },
    { key: 'title', label: 'Title', type: 'text', editable: true, width: 200 },
    { key: 'altText', label: 'Alt text', type: 'text', editable: true, width: 240 },
    { key: 'mimeType', label: 'Type', type: 'code', width: 140 },
    { key: 'byteSize', label: 'Size', type: 'number', width: 100 },
    { key: 'width', label: 'W', type: 'number', width: 70 },
    { key: 'height', label: 'H', type: 'number', width: 70 },
    { key: 'uploadStatus', label: 'Status', type: 'text', width: 100 },
    { key: 'createdAt', label: 'Uploaded', type: 'date', width: 120 }
  ],

  /** `assets` takes no `sort` argument, so no header is offered as sortable. */
  sortable: [],

  filters: {
    search: { type: 'text' },
    mimeType: { type: 'text' },
    uploadStatus: { type: 'text' }
  },

  /** No create: an asset comes from `requestUpload` → PUT → `confirmUpload`. */
  mutations: {
    update: UpdateAssetDocument,
    remove: DeleteAssetDocument
  }
};

import type { ObjectDescriptor } from '@/features/objects/descriptor';
import {
  ColourDocument,
  ColoursDocument,
  CreateColourDocument,
  CreateModelDocument,
  CreateVariantDocument,
  DeleteColourDocument,
  DeleteModelDocument,
  DeleteVariantDocument,
  ModelDocument,
  ModelsDocument,
  RestoreColourDocument,
  RestoreModelDocument,
  RestoreVariantDocument,
  UpdateColourDocument,
  UpdateModelDocument,
  UpdateVariantDocument,
  VariantDocument,
  VariantsDocument,
  BulkDeleteModelsDocument
} from '@/features/objects/queries/catalog-objects.queries';

/**
 * The catalog proper.
 *
 * Every `sortable` list below mirrors the `sortableColumns` map in the matching
 * backend service. The API rejects an unknown sort field outright, so an entry
 * that is wrong here is a runtime error rather than a quiet fallback.
 */

export const modelDescriptor: ObjectDescriptor = {
  key: 'model',
  mode: 'cursor',
  list: ModelsDocument,
  detail: ModelDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', editable: true, width: 220 },
    { key: 'code', label: 'Code', type: 'code', width: 200 },
    /**
     * Brand and category are read-only here. Moving a model to another brand is
     * constrained by `model_brand_in_category_fk` - the brand must already be
     * linked to the category - so it belongs in a dialog that can explain the
     * rule, not in a cell that would just fail.
     */
    { key: 'brand', label: 'Brand', type: 'ref', refObject: 'brand', width: 140 },
    { key: 'category', label: 'Category', type: 'ref', refObject: 'category', width: 140 },
    { key: 'modelNumber', label: 'Model no.', type: 'text', editable: true, width: 120 },
    { key: 'launchYear', label: 'Launch', type: 'number', editable: true, width: 80 },
    { key: 'summary', label: 'Summary', type: 'text', editable: true, visible: false },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 },
    { key: 'isDiscontinued', label: 'Discontinued', type: 'boolean', editable: true, width: 110 },
    { key: 'isNewArrival', label: 'New', type: 'boolean', editable: true, width: 70 },
    { key: 'position', label: 'Order', type: 'position', width: 70, visible: false },
    { key: 'updatedAt', label: 'Updated', type: 'date', width: 120 }
  ],

  sortable: ['name', 'code', 'position', 'launchYear', 'createdAt'],
  defaultSort: { field: 'name', direction: 'ASC' },

  filters: {
    search: { type: 'text' },
    isActive: { type: 'boolean' },
    isDiscontinued: { type: 'boolean' },
    brandId: { type: 'ref', object: 'brand' },
    categoryId: { type: 'ref', object: 'category' }
  },

  mutations: {
    create: CreateModelDocument,
    update: UpdateModelDocument,
    remove: DeleteModelDocument,
    restore: RestoreModelDocument,
    bulkDelete: BulkDeleteModelsDocument
  },

  softDelete: true
};

export const variantDescriptor: ObjectDescriptor = {
  key: 'variant',
  mode: 'cursor',
  list: VariantsDocument,
  detail: VariantDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', editable: true, width: 180 },
    { key: 'code', label: 'Code', type: 'code', width: 200 },
    { key: 'model', label: 'Model', type: 'ref', refObject: 'model', width: 180 },
    { key: 'sku', label: 'SKU', type: 'text', editable: true, width: 140 },
    /**
     * Read-only: exactly one variant per model may be the default, enforced by a
     * partial unique index. Ticking a second box in a grid would fail; the
     * `setDefaultVariant` mutation clears the previous holder properly.
     */
    { key: 'isDefault', label: 'Default', type: 'boolean', width: 80 },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 },
    { key: 'summary', label: 'Summary', type: 'text', editable: true, visible: false },
    { key: 'position', label: 'Order', type: 'position', width: 70, visible: false },
    { key: 'updatedAt', label: 'Updated', type: 'date', width: 120 }
  ],

  sortable: ['name', 'code', 'position', 'createdAt'],
  defaultSort: { field: 'name', direction: 'ASC' },

  filters: {
    search: { type: 'text' },
    isActive: { type: 'boolean' },
    isDefault: { type: 'boolean' },
    modelId: { type: 'ref', object: 'model' }
  },

  mutations: {
    create: CreateVariantDocument,
    update: UpdateVariantDocument,
    remove: DeleteVariantDocument,
    restore: RestoreVariantDocument
  },

  softDelete: true
};

export const colourDescriptor: ObjectDescriptor = {
  /** `color` in the database, "Colour" in the interface - the key is the former. */
  key: 'color',
  mode: 'cursor',
  list: ColoursDocument,
  detail: ColourDocument,

  fields: [
    { key: 'name', label: 'Name', type: 'text', editable: true, width: 200 },
    { key: 'code', label: 'Code', type: 'code', width: 200 },
    { key: 'hex', label: 'Colour', type: 'colour', editable: true, width: 130 },
    { key: 'hexSecondary', label: 'Second', type: 'colour', editable: true, width: 130 },
    {
      key: 'finish',
      label: 'Finish',
      type: 'select',
      editable: true,
      width: 110,
      options: [
        { value: 'solid', label: 'Solid' },
        { value: 'metallic', label: 'Metallic' },
        { value: 'matte', label: 'Matte' },
        { value: 'pearl', label: 'Pearl' },
        { value: 'gloss', label: 'Gloss' },
        { value: 'dual_tone', label: 'Dual tone' }
      ]
    },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 },
    { key: 'position', label: 'Order', type: 'position', width: 70, visible: false }
  ],

  /**
   * Empty on purpose: the `colours` query takes no `sort` argument, so no column
   * header is offered as sortable. Listing fields here that the API cannot sort
   * by would put clickable headers on the screen that do nothing.
   */
  sortable: [],

  filters: {
    search: { type: 'text' },
    isActive: { type: 'boolean' },
    finish: {
      type: 'select',
      options: [
        { value: 'solid', label: 'Solid' },
        { value: 'metallic', label: 'Metallic' },
        { value: 'matte', label: 'Matte' },
        { value: 'pearl', label: 'Pearl' }
      ]
    }
  },

  mutations: {
    create: CreateColourDocument,
    update: UpdateColourDocument,
    remove: DeleteColourDocument,
    restore: RestoreColourDocument
  },

  softDelete: true
};

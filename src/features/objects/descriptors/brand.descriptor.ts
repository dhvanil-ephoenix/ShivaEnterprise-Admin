import type { ObjectDescriptor } from '@/features/objects/descriptor';
import {
  BrandDocument,
  BrandsDocument,
  BulkDeleteBrandsDocument,
  CreateBrandDocument,
  DeleteBrandDocument,
  ReorderBrandsDocument,
  RestoreBrandDocument,
  UpdateBrandDocument
} from '@/features/objects/queries/brand.queries';

export const brandDescriptor: ObjectDescriptor = {
  key: 'brand',
  mode: 'cursor',
  list: BrandsDocument as never,
  detail: BrandDocument as never,
  titleField: 'name',

  fields: [
    { key: 'name', label: 'Name', type: 'text', editable: true, width: 220 },
    /**
     * Never editable. `code` is the key the XLSX importer matches on, so
     * changing it here would make the next import create a second record rather
     * than update this one.
     */
    { key: 'code', label: 'Code', type: 'code', width: 180 },
    { key: 'countryCode', label: 'Country', type: 'text', editable: true, width: 90 },
    { key: 'legalName', label: 'Legal name', type: 'text', editable: true, visible: false },
    { key: 'websiteUrl', label: 'Website', type: 'text', editable: true, visible: false },
    { key: 'foundedYear', label: 'Founded', type: 'number', editable: true, width: 90 },
    { key: 'shortDescription', label: 'Description', type: 'text', editable: true, width: 260 },
    { key: 'isActive', label: 'Active', type: 'boolean', editable: true, width: 80 },
    { key: 'position', label: 'Order', type: 'position', width: 70, visible: false },
    { key: 'updatedAt', label: 'Updated', type: 'date', width: 120 }
  ],

  /** Mirrors BrandService.sortableColumns exactly - anything else is rejected. */
  sortable: ['name', 'code', 'position', 'foundedYear', 'createdAt'],
  defaultSort: { field: 'name', direction: 'ASC' },

  /** Only what BrandFilterInput actually accepts. */
  filters: {
    search: { type: 'text' },
    isActive: { type: 'boolean' },
    categoryId: { type: 'ref', object: 'category' },
    siteId: { type: 'ref', object: 'site' }
  },

  mutations: {
    create: CreateBrandDocument as never,
    update: UpdateBrandDocument as never,
    remove: DeleteBrandDocument as never,
    restore: RestoreBrandDocument as never,
    reorder: ReorderBrandsDocument as never,
    bulkDelete: BulkDeleteBrandsDocument as never
  },

  softDelete: true
};

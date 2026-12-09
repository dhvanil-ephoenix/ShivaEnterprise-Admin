import type { ObjectDescriptor } from '@/features/objects/descriptor';
import { brandDescriptor } from './brand.descriptor';
import { colourDescriptor, modelDescriptor, variantDescriptor } from './catalog.descriptors';
import {
  assetDescriptor,
  categoryDescriptor,
  specAttributeDescriptor
} from './structure.descriptors';
import {
  adminUserDescriptor,
  enquiryDescriptor,
  redirectDescriptor,
  roleDescriptor,
  siteDescriptor,
  unitDescriptor
} from './admin.descriptors';

/**
 * Every object the generic workspace can render.
 *
 * An object registered in `catalog_object` but absent here still appears in the
 * sidebar - the registry drives that - and lands on a page saying the screen is
 * not built yet. That is deliberate: hiding it would hide the gap too, and
 * someone would eventually re-register the object wondering why it never showed.
 *
 * `category`, `spec_attribute` and `asset` are here too, backing the interim
 * grids at /taxonomy, /specs and /media. Each is getting a bespoke screen - a
 * tree, a dictionary, a folder view - and these keep working underneath: the
 * record page, search and permissions do not change with how the list is drawn.
 *
 * `spec_group` and `spec_option` are still absent; both are plain arrays edited
 * inside the spec dictionary rather than listed on their own.
 */
const DESCRIPTORS: ObjectDescriptor[] = [
  brandDescriptor,
  modelDescriptor,
  variantDescriptor,
  colourDescriptor,
  enquiryDescriptor,
  redirectDescriptor,
  adminUserDescriptor,
  siteDescriptor,
  unitDescriptor,
  roleDescriptor,
  categoryDescriptor,
  specAttributeDescriptor,
  assetDescriptor
];

export const descriptorsByKey = new Map(
  DESCRIPTORS.map((descriptor) => [descriptor.key, descriptor])
);

export function descriptorFor(key: string): ObjectDescriptor | undefined {
  return descriptorsByKey.get(key);
}

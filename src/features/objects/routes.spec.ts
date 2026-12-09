import { strict as assert } from 'node:assert';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { BESPOKE_ROUTES, SETTINGS_ROUTES } from './routes.ts';

/**
 * The sidebar must not link to pages that do not exist.
 *
 * This is here because it already happened: `routeForObject()` mapped
 * `category → /taxonomy`, `asset → /media` and so on, the sidebar rendered every
 * one of them, and none of those routes had been written. Nine dead links
 * shipped, and typecheck, lint and the build all passed — a route table is just
 * strings, and nothing was comparing them to the filesystem.
 *
 * So this compares them to the filesystem.
 *
 * It deliberately imports only `./routes.ts`, which has no imports of its own.
 * Pulling in the descriptors would drag the whole generated-GraphQL chain
 * through Node's type stripping, which does not resolve the `@/` alias — and a
 * guard that is awkward to run is a guard that stops being run.
 */

const APP = join(process.cwd(), 'src', 'app', '(workspace)');

/** `/settings/sites` -> src/app/(workspace)/settings/sites/page.tsx */
function pageExists(route: string): boolean {
  const segments = route.replace(/^\//, '').split('/').filter(Boolean);
  if (segments.length === 0) return existsSync(join(APP, 'page.tsx'));

  return existsSync(join(APP, ...segments, 'page.tsx'));
}

test('every bespoke route the sidebar links to has a page', () => {
  for (const [key, route] of Object.entries(BESPOKE_ROUTES)) {
    assert.ok(pageExists(route), `${key} links to ${route}, which has no page.tsx`);
  }
});

test('every settings route the sidebar links to has a page', () => {
  for (const [key, route] of Object.entries(SETTINGS_ROUTES)) {
    assert.ok(pageExists(route), `${key} links to ${route}, which has no page.tsx`);
  }
});

test('the generic /objects/[objectKey] route exists', () => {
  assert.ok(
    existsSync(join(APP, 'objects', '[objectKey]', 'page.tsx')),
    'every object not in the two tables above falls through to this route'
  );
  assert.ok(
    existsSync(join(APP, 'objects', '[objectKey]', '[id]', 'page.tsx')),
    'the record page every grid row links to'
  );
});

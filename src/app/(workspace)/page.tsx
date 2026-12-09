import Link from 'next/link';

import { CatalogIcon } from '@/components/catalog-icon';
import { CatalogObjectsDocument } from '@/features/objects/queries/catalog.queries';
import { routeForObject, isWorkspaceObject } from '@/features/objects/routes';
import { getCurrentUser } from '@/lib/auth/current-user';
import { getAccessToken } from '@/lib/auth/token';
import { executeAdmin } from '@/lib/gql/execute';
import { canDo } from '@/lib/permissions';

/**
 * The workspace home.
 *
 * Deliberately plain for now - a set of entry points into the catalog. Phase 6
 * replaces it with the real dashboard (`enquiryStats`, `topEnquiredModels`,
 * `unassignedEnquiryCount`, `translationCoverage`), once there are enquiries
 * worth charting.
 */
export default async function HomePage() {
  const [user, accessToken] = await Promise.all([getCurrentUser(), getAccessToken()]);

  const registry = await executeAdmin(CatalogObjectsDocument, undefined, {
    accessToken: accessToken ?? undefined
  });

  const objects = (registry.data?.catalogObjects ?? []).filter(
    (object) =>
      !object.isHidden &&
      isWorkspaceObject(object.key) &&
      (!user || canDo(user, object.key, 'read'))
  );

  return (
    <div className='flex flex-1 flex-col gap-6 p-6'>
      <div className='space-y-1'>
        <h1 className='text-xl font-semibold tracking-tight'>
          {greeting()}, {user?.fullName.split(' ')[0] ?? 'there'}
        </h1>
        <p className='text-muted-foreground text-sm'>Shiva Enterprise catalog administration.</p>
      </div>

      <div className='grid gap-2 sm:grid-cols-2 lg:grid-cols-3'>
        {objects.map((object) => (
          <Link
            key={object.key}
            href={routeForObject(object.key)}
            className='hover:bg-accent/50 flex items-center gap-3 rounded-md border p-3 transition-colors'
          >
            <div className='bg-muted flex size-8 shrink-0 items-center justify-center rounded-md'>
              <CatalogIcon name={object.icon} className='size-4' />
            </div>
            <div className='min-w-0'>
              <div className='truncate text-sm font-medium'>{object.labelPlural}</div>
              <div className='text-muted-foreground truncate text-xs'>{object.tableName}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

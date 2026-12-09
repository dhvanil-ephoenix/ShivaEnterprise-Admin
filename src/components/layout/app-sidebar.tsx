'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { CatalogIcon } from '@/components/catalog-icon';
import { Icons } from '@/components/icons';
import { SidebarUser } from '@/components/layout/sidebar-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from '@/components/ui/sidebar';
import { useSession } from '@/features/auth/session-context';
import { useCatalogObjects, type CatalogObject } from '@/features/objects/use-catalog-objects';
import { isWorkspaceObject, routeForObject } from '@/features/objects/routes';
import { canDo } from '@/lib/permissions';

/**
 * The sidebar is generated from `catalog_object`, not from a static config.
 *
 * That is what the registry is for - the backend documents it as "the admin UI
 * builds its navigation from this". Registering a new entity type makes it
 * appear here, in the right group, with its own icon and label, without anyone
 * editing this file.
 *
 * Objects the signed-in user cannot read are dropped. That is presentation only:
 * the server refuses the query regardless, so a hidden link is a courtesy rather
 * than a lock.
 */
export default function AppSidebar() {
  const pathname = usePathname();
  const user = useSession();
  const { objects } = useCatalogObjects();

  const readable = objects.filter((object) => !object.isHidden && canDo(user, object.key, 'read'));

  const workspace = readable.filter((object) => isWorkspaceObject(object.key));
  const settings = readable.filter((object) => !isWorkspaceObject(object.key));

  /**
   * Two objects share `/specs`, so matching on the resolved route rather than on
   * the key keeps exactly one item highlighted instead of two.
   */
  const isCurrent = (object: CatalogObject) => {
    const route = routeForObject(object.key);
    return pathname === route || pathname.startsWith(`${route}/`);
  };

  const seen = new Set<string>();

  return (
    <Sidebar collapsible='icon'>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size='lg'
              render={<Link href='/' aria-label='Shiva Enterprise home' />}
            >
              <div className='bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md text-xs font-semibold'>
                SE
              </div>
              <div className='grid flex-1 text-left leading-tight'>
                <span className='truncate text-sm font-semibold'>Shiva Enterprise</span>
                <span className='text-muted-foreground truncate text-xs'>Catalog admin</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className='overflow-x-hidden'>
        <SidebarGroup className='py-0'>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={pathname === '/'}
                render={<Link href='/' aria-label='Home' />}
              >
                <Icons.dashboard className='size-4' />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className='py-0'>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
            {workspace.map((object) => {
              // spec_group and spec_attribute both resolve to /specs; render once.
              const route = routeForObject(object.key);
              if (seen.has(route)) return null;
              seen.add(route);

              return (
                <SidebarMenuItem key={object.key}>
                  <SidebarMenuButton
                    isActive={isCurrent(object)}
                    tooltip={object.labelPlural}
                    render={<Link href={route} aria-label={object.labelPlural} />}
                  >
                    <CatalogIcon name={object.icon} className='size-4' />
                    <span>{object.labelPlural}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>

        {settings.length > 0 ? (
          <SidebarGroup className='py-0'>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarMenu>
              {settings.map((object) => (
                <SidebarMenuItem key={object.key}>
                  <SidebarMenuButton
                    isActive={isCurrent(object)}
                    tooltip={object.labelPlural}
                    render={
                      <Link href={routeForObject(object.key)} aria-label={object.labelPlural} />
                    }
                  >
                    <CatalogIcon name={object.icon} className='size-4' />
                    <span>{object.labelPlural}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ) : null}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarUser />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

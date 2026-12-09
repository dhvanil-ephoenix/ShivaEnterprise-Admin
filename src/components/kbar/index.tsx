'use client';
import { KBarAnimator, KBarPortal, KBarPositioner, KBarProvider, KBarSearch } from 'kbar';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';

import { Kbd } from '@/components/ui/kbd';
import { useSession } from '@/features/auth/session-context';
import { useCatalogObjects } from '@/features/objects/use-catalog-objects';
import { routeForObject } from '@/features/objects/routes';
import { canDo } from '@/lib/permissions';
import RenderResults from './render-result';
import useThemeSwitching from './use-theme-switching';

/**
 * The command menu, built from `catalog_object` like the sidebar.
 *
 * Same registry, same permission filter, so what Cmd+K offers and what the
 * sidebar shows can never disagree - which they would if this kept its own list.
 */
export default function KBar({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const user = useSession();
  const { objects } = useCatalogObjects();

  const actions = useMemo(() => {
    const navigable = objects.filter(
      (object) => !object.isHidden && canDo(user, object.key, 'read')
    );

    const seen = new Set<string>();

    const objectActions = navigable.flatMap((object) => {
      const url = routeForObject(object.key);

      // spec_group and spec_attribute share /specs; one entry, not two.
      if (seen.has(url)) return [];
      seen.add(url);

      return [
        {
          id: `object-${object.key}`,
          name: object.labelPlural,
          keywords: `${object.label} ${object.labelPlural} ${object.key} ${object.tableName}`,
          section: 'Go to',
          subtitle: url,
          perform: () => router.push(url)
        }
      ];
    });

    return [
      {
        id: 'home',
        name: 'Home',
        keywords: 'home dashboard overview start',
        section: 'Go to',
        perform: () => router.push('/')
      },
      ...objectActions
    ];
  }, [router, objects, user]);

  return (
    <KBarProvider actions={actions}>
      <KBarComponent>{children}</KBarComponent>
    </KBarProvider>
  );
}
const KBarComponent = ({ children }: { children: React.ReactNode }) => {
  useThemeSwitching();

  return (
    <>
      <KBarPortal>
        <KBarPositioner className='bg-black/10 supports-backdrop-filter:backdrop-blur-xs fixed inset-0 z-99999 flex items-start! justify-center p-4! pt-[14vh]!'>
          <KBarAnimator className='bg-popover text-popover-foreground ring-foreground/10 relative mx-auto w-full max-w-[600px] overflow-hidden rounded-xl shadow-lg ring-1'>
            <div className='bg-popover sticky top-0 z-10 border-b'>
              <KBarSearch className='placeholder:text-muted-foreground w-full border-none bg-transparent px-4 py-3.5 text-sm outline-hidden focus:ring-0 focus:outline-hidden' />
            </div>
            <div className='h-[400px]'>
              <RenderResults />
            </div>
            <div className='text-muted-foreground flex items-center gap-3 border-t px-3 py-2 text-xs'>
              <span className='flex items-center gap-1'>
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd> navigate
              </span>
              <span className='flex items-center gap-1'>
                <Kbd>↵</Kbd> open
              </span>
              <span className='flex items-center gap-1'>
                <Kbd>esc</Kbd> close
              </span>
            </div>
          </KBarAnimator>
        </KBarPositioner>
      </KBarPortal>
      {children}
    </>
  );
};

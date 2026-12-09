import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import KBar from '@/components/kbar';
import AppSidebar from '@/components/layout/app-sidebar';
import Header from '@/components/layout/header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { SessionProvider } from '@/features/auth/session-context';
import { CatalogProvider } from '@/features/objects/use-catalog-objects';
import { CatalogObjectsDocument } from '@/features/objects/queries/catalog.queries';
import { getCurrentUser } from '@/lib/auth/current-user';
import { getAccessToken } from '@/lib/auth/token';
import { executeAdmin } from '@/lib/gql/execute';

export const metadata: Metadata = {
  title: { default: 'Shiva Admin', template: '%s · Shiva Admin' },
  description: 'Catalog administration for Shiva Enterprise.',
  robots: { index: false, follow: false }
};

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  /**
   * Middleware has already turned away anyone without a session, so reaching
   * here normally means a user exists. It is still checked: `me` also fails when
   * the account has been disabled or its session revoked since the cookie was
   * issued, and rendering the shell for a user the API will refuse is worse than
   * sending them back to sign in.
   */
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  /**
   * The registry is loaded here, once, and handed to the whole tree. Fetching it
   * per component would show an empty sidebar on every navigation, and it only
   * changes when a migration registers a new object.
   */
  const accessToken = await getAccessToken();
  const registry = await executeAdmin(CatalogObjectsDocument, undefined, {
    accessToken: accessToken ?? undefined
  });

  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get('sidebar_state')?.value !== 'false';

  return (
    <SessionProvider user={user}>
      <CatalogProvider objects={registry.data?.catalogObjects ?? []}>
        <KBar>
          <SidebarProvider defaultOpen={defaultOpen}>
            <a
              href='#main-content'
              className='bg-background ring-ring sr-only rounded-md px-3 py-2 text-sm font-medium shadow focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-50 focus:ring-2'
            >
              Skip to content
            </a>
            <AppSidebar />
            <SidebarInset id='main-content' tabIndex={-1} className='min-w-0'>
              <Header />
              {children}
            </SidebarInset>
          </SidebarProvider>
        </KBar>
      </CatalogProvider>
    </SessionProvider>
  );
}

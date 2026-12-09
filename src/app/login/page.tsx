import { Suspense } from 'react';
import type { Metadata } from 'next';

import { LoginForm } from '@/features/auth/components/login-form';

export const metadata: Metadata = { title: 'Sign in' };

/**
 * Sign in.
 *
 * Middleware sends an unauthenticated visitor here, and sends an already
 * signed-in one away again - so this page never has to check for itself.
 */
export default function LoginPage() {
  return (
    <main className='flex min-h-svh items-center justify-center p-6'>
      <div className='w-full max-w-sm'>
        <div className='mb-8 space-y-1.5'>
          <h1 className='text-xl font-semibold tracking-tight'>Shiva Enterprise</h1>
          <p className='text-muted-foreground text-sm'>Sign in to the catalog admin panel.</p>
        </div>

        {/* useSearchParams needs a Suspense boundary to keep the page static. */}
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}

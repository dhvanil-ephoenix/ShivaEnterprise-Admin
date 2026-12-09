'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { z } from 'zod';

import { useAppForm } from '@/lib/form';
import { Alert, AlertDescription } from '@/components/ui/alert';

const schema = z.object({
  email: z.string().min(1, { error: 'Enter your email address.' }).email({
    error: 'That does not look like an email address.'
  }),
  password: z.string().min(1, { error: 'Enter your password.' })
});

/**
 * Sign in.
 *
 * Posts to `/api/auth/login` rather than calling GraphQL: the token has to be
 * sealed into an httpOnly cookie by the server, and a browser cannot do that.
 * The response carries a profile, never a credential.
 */
export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = React.useState<string | null>(null);

  const form = useAppForm({
    defaultValues: { email: '', password: '' },
    validators: { onSubmit: schema },
    onSubmit: async ({ value }) => {
      setError(null);

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });

      const body = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        /**
         * The backend's message is shown as written. It answers a wrong password
         * and an unknown address identically - which is the point, since a
         * distinct "no such user" would confirm which addresses are registered -
         * and it rate-limits this route, so "Too many requests" also arrives
         * here and needs to read correctly.
         */
        setError(body?.error ?? 'Could not sign you in.');
        return;
      }

      /**
       * `next` comes from middleware, so it is always a path on this app. It is
       * re-checked anyway: a full URL here would be an open redirect.
       */
      const next = searchParams.get('next');
      const destination = next?.startsWith('/') && !next.startsWith('//') ? next : '/';

      // refresh() so Server Components re-render with the new session before we
      // navigate; without it the destination can render as signed-out once.
      router.replace(destination);
      router.refresh();
    }
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
      className='flex flex-col gap-4'
      noValidate
    >
      {error ? (
        <Alert variant='destructive'>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <form.AppField
        name='email'
        children={(field) => (
          <field.TextField
            label='Email'
            type='email'
            autoComplete='username'
            placeholder='you@shivaenterprise.in'
            autoFocus
            required
          />
        )}
      />

      <form.AppField
        name='password'
        children={(field) => (
          <field.TextField
            label='Password'
            type='password'
            autoComplete='current-password'
            required
          />
        )}
      />

      <form.AppForm>
        <form.SubmitButton className='mt-2 w-full'>Sign in</form.SubmitButton>
      </form.AppForm>
    </form>
  );
}

'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useOptionalSession } from '@/features/auth/session-context';

/** "Dev Admin" -> "DA". Falls back to the email when there is no name. */
function initials(name: string, email: string): string {
  const source = name.trim() || email;
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) return (parts[0]![0]! + parts[1]![0]!).toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

export function UserNav() {
  const user = useOptionalSession();
  const router = useRouter();
  const [signingOut, setSigningOut] = React.useState(false);

  if (!user) return null;

  async function signOut(everywhere: boolean) {
    setSigningOut(true);

    await fetch(`/api/auth/logout${everywhere ? '?all=true' : ''}`, { method: 'POST' }).catch(
      () => {
        // The cookie is cleared server-side regardless; fall through to /login.
      }
    );

    // replace() so Back does not return to a page that is no longer authorised.
    router.replace('/login');
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant='ghost' className='relative size-8 rounded-full'>
            <Avatar className='size-8'>
              <AvatarFallback className='text-xs'>
                {initials(user.fullName, user.email)}
              </AvatarFallback>
            </Avatar>
          </Button>
        }
      />

      <DropdownMenuContent className='w-60' align='end'>
        <DropdownMenuLabel className='font-normal'>
          <div className='flex flex-col gap-0.5'>
            <span className='text-sm leading-none font-medium'>{user.fullName}</span>
            <span className='text-muted-foreground truncate text-xs leading-none'>
              {user.email}
            </span>
            <span className='text-muted-foreground mt-1.5 text-xs'>
              {user.isSuperadmin ? 'Super admin' : user.roles.join(', ') || 'No role'}
            </span>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem disabled={signingOut} onClick={() => void signOut(false)}>
          Sign out
        </DropdownMenuItem>

        <DropdownMenuItem
          disabled={signingOut}
          onClick={() => void signOut(true)}
          /* Revokes every admin_session row for this user - the right response
             to a device that has gone missing. */
        >
          Sign out of all devices
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

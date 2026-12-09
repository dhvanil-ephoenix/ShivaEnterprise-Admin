'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { SidebarMenuButton } from '@/components/ui/sidebar';
import { useOptionalSession } from '@/features/auth/session-context';

/**
 * Who is signed in, at the foot of the sidebar.
 *
 * Display only - the menu with Sign out lives in the header, so there is one
 * place to end a session rather than two that can drift apart.
 */
export function SidebarUser() {
  const user = useOptionalSession();

  if (!user) return null;

  const source = user.fullName.trim() || user.email;
  const parts = source.split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? (parts[0]![0]! + parts[1]![0]!).toUpperCase()
      : source.slice(0, 2).toUpperCase();

  return (
    <SidebarMenuButton size='lg' className='cursor-default hover:bg-transparent'>
      <Avatar className='size-7 rounded-md'>
        <AvatarFallback className='rounded-md text-[11px]'>{initials}</AvatarFallback>
      </Avatar>
      <div className='grid flex-1 text-left leading-tight'>
        <span className='truncate text-sm font-medium'>{user.fullName}</span>
        <span className='text-muted-foreground truncate text-xs'>
          {user.isSuperadmin ? 'Super admin' : user.roles.join(', ') || 'No role'}
        </span>
      </div>
    </SidebarMenuButton>
  );
}

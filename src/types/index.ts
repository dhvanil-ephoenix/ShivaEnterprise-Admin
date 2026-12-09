import { Icons } from '@/components/icons';

/**
 * Gates a navigation item.
 *
 * `permission` is a `<resource>.<action>` code from the backend's `permission`
 * table - 'model.update', 'enquiry.read'. `role` is a role code. Both are
 * checked again server-side on every request; this only decides what to show.
 */
export interface PermissionCheck {
  permission?: string;
  role?: string;
}

export interface NavItem {
  title: string;
  url: string;
  disabled?: boolean;
  external?: boolean;
  shortcut?: [string, string];
  icon?: keyof typeof Icons;
  label?: string;
  description?: string;
  isActive?: boolean;
  items?: NavItem[];
  access?: PermissionCheck;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface NavItemWithChildren extends NavItem {
  items: NavItemWithChildren[];
}

export interface NavItemWithOptionalChildren extends NavItem {
  items?: NavItemWithChildren[];
}

export interface FooterItem {
  title: string;
  items: {
    title: string;
    href: string;
    external?: boolean;
  }[];
}

export type MainNavItem = NavItemWithOptionalChildren;

export type SidebarNavItem = NavItemWithChildren;

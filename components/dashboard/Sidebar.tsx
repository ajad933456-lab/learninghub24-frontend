'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IconHome,
  IconSearch,
  IconCreditCard,
  IconHistory,
  IconUser,
  IconBook,
  IconBell,
  IconUsers,
  IconClipboardList,
  IconSettings,
  IconLayoutDashboard,
  IconShield,
  IconChalkboard,
  IconPackage,
  IconSchool,
  IconCoin,
} from '@tabler/icons-react';
import { useAuth } from '@/contexts/AuthContext';
import type { UserRole } from '@/lib/types';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const navByRole: Record<UserRole, NavItem[]> = {
  student: [
    { href: '/student', label: 'Dashboard', icon: <IconHome size={18} /> },
    { href: '/student/queries', label: 'My Queries', icon: <IconClipboardList size={18} /> },
    { href: '/student/profile', label: 'Profile', icon: <IconUser size={18} /> },
    { href: '/student/notifications', label: 'Notifications', icon: <IconBell size={18} /> },
  ],
  teacher: [
    { href: '/teacher', label: 'Dashboard', icon: <IconHome size={18} /> },
    { href: '/teacher/queries', label: 'Browse Queries', icon: <IconSearch size={18} /> },
    { href: '/teacher/plans', label: 'Buy Credits', icon: <IconCreditCard size={18} /> },
    { href: '/teacher/credits', label: 'Credit History', icon: <IconCoin size={18} /> },
    { href: '/teacher/courses', label: 'My Courses', icon: <IconBook size={18} /> },
    { href: '/teacher/profile', label: 'Profile', icon: <IconUser size={18} /> },
    { href: '/teacher/notifications', label: 'Notifications', icon: <IconBell size={18} /> },
  ],
  admin: [
    { href: '/admin', label: 'Overview', icon: <IconLayoutDashboard size={18} /> },
    { href: '/admin/teachers', label: 'Pending Teachers', icon: <IconChalkboard size={18} /> },
    { href: '/admin/users', label: 'All Users', icon: <IconUsers size={18} /> },
    { href: '/admin/queries', label: 'Queries', icon: <IconClipboardList size={18} /> },
    { href: '/admin/plans', label: 'Plans', icon: <IconPackage size={18} /> },
    { href: '/admin/payments', label: 'Payments', icon: <IconCreditCard size={18} /> },
    { href: '/admin/subjects', label: 'Subject Catalog', icon: <IconSchool size={18} /> },
    { href: '/admin/courses', label: 'Courses', icon: <IconBook size={18} /> },
  ],
};

export function Sidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const items = navByRole[role] ?? [];

  return (
    <aside className="flex h-full w-60 flex-col border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <IconSchool size={18} />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-black tracking-tight text-foreground">
            LEARNING<span className="text-primary">HUB</span>24
          </p>
          <p className="text-[9px] font-medium tracking-widest text-muted-foreground uppercase">
            {role} portal
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {items.map((item) => {
          const isActive =
            item.href === `/${role}`
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              id={`sidebar-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Role badge */}
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-2 rounded-lg bg-sidebar-accent px-3 py-2">
          <IconShield size={14} className="text-primary" />
          <span className="text-xs font-medium text-muted-foreground capitalize">{role} account</span>
        </div>
      </div>
    </aside>
  );
}

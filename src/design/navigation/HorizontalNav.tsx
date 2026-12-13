'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { key: 'people', label: 'Xodimlar', href: '/people' },
  { key: 'time', label: 'Vaqt', href: '/attendance' },
  { key: 'schedule', label: 'Jadval', href: '/schedule' },
  { key: 'payroll', label: 'Ish haqi', href: '/payroll' },
  { key: 'leave', label: 'Ta\'til', href: '/leave' },
  { key: 'organization', label: 'Tashkilot', href: '/organization' },
  { key: 'insights', label: 'Tahlillar', href: '/insights' },
];

export function HorizontalNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1 overflow-x-auto">
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link
            key={item.key}
            href={item.href}
            className={cn(
              'px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

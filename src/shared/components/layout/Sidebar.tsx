'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface SidebarItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
  badge?: string | number;
  badgeVariant?: 'primary' | 'danger' | 'success' | 'warning';
}

interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

interface SidebarProps {
  sections: SidebarSection[];
  collapsed?: boolean;
  className?: string;
}

const Sidebar = ({ sections, collapsed = false, className = '' }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <aside
      className={[
        'flex flex-col bg-white border-r border-[#E5E7EB] transition-all duration-300',
        collapsed ? 'w-16' : 'w-64',
        className,
      ].join(' ')}
      role="navigation"
      aria-label="Menu lateral"
    >
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {sections.map((section, si) => (
          <div key={si}>
            {section.title && !collapsed && (
              <p className="px-3 mb-2 text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-widest">
                {section.title}
              </p>
            )}

            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      className={[
                        'flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium',
                        'transition-all duration-150 group',
                        isActive
                          ? 'bg-[#e6f5f8] text-[#007C91]'
                          : 'text-[#6B7280] hover:bg-[#F4F6F8] hover:text-[#1F2937]',
                        collapsed ? 'justify-center' : '',
                      ].join(' ')}
                    >
                      <span className={`shrink-0 ${isActive ? 'text-[#007C91]' : ''}`}>
                        {item.icon}
                      </span>

                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge !== undefined && (
                            <Badge
                              variant={item.badgeVariant ?? 'primary'}
                              size="sm"
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
};

export { Sidebar };
export type { SidebarItem, SidebarSection };

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumb = ({ items, className = '' }: BreadcrumbProps) => (
  <nav aria-label="Breadcrumb" className={className}>
    <ol className="flex items-center gap-1 text-sm text-[#9CA3AF] flex-wrap">
      <li>
        <Link
          href="/"
          aria-label="Início"
          className="text-[#9CA3AF] hover:text-[#007C91] transition-colors flex items-center"
        >
          <Home size={14} />
        </Link>
      </li>

      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-1">
          <ChevronRight size={13} className="text-[#D1D5DB]" />
          {item.href && i < items.length - 1 ? (
            <Link
              href={item.href}
              className="hover:text-[#007C91] transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span
              aria-current={i === items.length - 1 ? 'page' : undefined}
              className="text-[#1F2937] font-medium"
            >
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export { Breadcrumb };

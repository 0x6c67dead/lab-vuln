import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const EmptyState = ({
  icon,
  title,
  description,
  action,
  className = '',
}: EmptyStateProps) => (
  <div
    className={`flex flex-col items-center justify-center text-center py-16 px-6 ${className}`}
  >
    {icon && (
      <div className="mb-4 w-16 h-16 rounded-full bg-[#F4F6F8] flex items-center justify-center text-[#9CA3AF]">
        {icon}
      </div>
    )}
    <h3 className="text-base font-semibold text-[#1F2937] mb-1">{title}</h3>
    {description && (
      <p className="text-sm text-[#6B7280] max-w-sm mb-5">{description}</p>
    )}
    {action}
  </div>
);

export { EmptyState };

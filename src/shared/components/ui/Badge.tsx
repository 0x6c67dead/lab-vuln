type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'outline';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[#F4F6F8] text-[#6B7280] border border-[#E5E7EB]',
  primary: 'bg-[#e6f5f8] text-[#007C91] border border-[#b3e0e9]',
  secondary: 'bg-[#fef9ee] text-[#92400e] border border-[#EFD9B4]',
  success: 'bg-[#dcfce7] text-[#16a34a] border border-[#bbf7d0]',
  warning: 'bg-[#fef3c7] text-[#d97706] border border-[#fde68a]',
  danger: 'bg-[#fee2e2] text-[#dc2626] border border-[#fecaca]',
  info: 'bg-[#dbeafe] text-[#2563eb] border border-[#bfdbfe]',
  outline: 'bg-transparent text-[#1F2937] border border-[#E5E7EB]',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-1.5 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-[#9CA3AF]',
  primary: 'bg-[#007C91]',
  secondary: 'bg-[#d97706]',
  success: 'bg-[#22C55E]',
  warning: 'bg-[#F59E0B]',
  danger: 'bg-[#EF4444]',
  info: 'bg-[#3B82F6]',
  outline: 'bg-[#6B7280]',
};

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
}: BadgeProps) => {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 font-medium rounded-full leading-none',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
    >
      {dot && (
        <span
          className={['w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[variant]].join(' ')}
        />
      )}
      {children}
    </span>
  );
};

export { Badge };
export type { BadgeProps, BadgeVariant };

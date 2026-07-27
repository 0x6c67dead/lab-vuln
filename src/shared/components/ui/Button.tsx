'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#007C91] text-white hover:bg-[#006b7d] active:bg-[#005f70] shadow-sm hover:shadow-md disabled:bg-[#b3e0e9]',
  secondary:
    'bg-[#EFD9B4] text-[#1F2937] hover:bg-[#d4b882] active:bg-[#c4a870] shadow-sm',
  outline:
    'border border-[#E5E7EB] bg-white text-[#1F2937] hover:bg-[#F4F6F8] hover:border-[#007C91] active:bg-[#e6f5f8]',
  ghost:
    'bg-transparent text-[#1F2937] hover:bg-[#F4F6F8] active:bg-[#EEF0F3]',
  danger:
    'bg-[#EF4444] text-white hover:bg-[#dc2626] active:bg-[#b91c1c] shadow-sm',
  success:
    'bg-[#22C55E] text-white hover:bg-[#16a34a] active:bg-[#15803d] shadow-sm',
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'h-7 px-2.5 text-xs gap-1',
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-base gap-2',
  xl: 'h-13 px-6 text-base gap-2.5',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={[
          'inline-flex items-center justify-center font-medium rounded-[10px] transition-all duration-200',
          'cursor-pointer select-none whitespace-nowrap',
          'focus-visible:outline-2 focus-visible:outline-[#007C91] focus-visible:outline-offset-2',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin shrink-0" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        {children && <span>{children}</span>}
        {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };

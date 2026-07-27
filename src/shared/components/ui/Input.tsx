'use client';

import { forwardRef, InputHTMLAttributes, useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      fullWidth = true,
      type = 'text',
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[#1F2937]"
          >
            {label}
            {props.required && (
              <span className="ml-0.5 text-[#EF4444]">*</span>
            )}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3 flex items-center pointer-events-none text-[#9CA3AF]">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={inputType}
            className={[
              'w-full h-10 bg-white border rounded-[10px] text-sm text-[#1F2937]',
              'placeholder:text-[#9CA3AF] transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-[#007C91]/20 focus:border-[#007C91]',
              'disabled:bg-[#F4F6F8] disabled:cursor-not-allowed disabled:text-[#9CA3AF]',
              error
                ? 'border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]'
                : 'border-[#E5E7EB] hover:border-[#D1D5DB]',
              leftIcon ? 'pl-10' : 'pl-3',
              isPassword || rightIcon ? 'pr-10' : 'pr-3',
              className,
            ]
              .filter(Boolean)
              .join(' ')}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 flex items-center text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}

          {!isPassword && rightIcon && (
            <div className="absolute right-3 flex items-center pointer-events-none text-[#9CA3AF]">
              {rightIcon}
            </div>
          )}
        </div>

        {error && (
          <p className="flex items-center gap-1.5 text-xs text-[#EF4444]">
            <AlertCircle size={12} />
            {error}
          </p>
        )}

        {hint && !error && (
          <p className="text-xs text-[#9CA3AF]">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
export type { InputProps };

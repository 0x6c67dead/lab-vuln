'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
  error?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, error, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1">
        <label
          htmlFor={inputId}
          className="flex items-start gap-3 cursor-pointer group"
        >
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              ref={ref}
              id={inputId}
              type="checkbox"
              className="sr-only peer"
              {...props}
            />
            <div
              className={[
                'w-5 h-5 rounded-[6px] border-2 flex items-center justify-center transition-all duration-200',
                'peer-checked:bg-[#007C91] peer-checked:border-[#007C91]',
                'peer-focus-visible:ring-2 peer-focus-visible:ring-[#007C91]/30',
                'group-hover:border-[#007C91]',
                error
                  ? 'border-[#EF4444]'
                  : 'border-[#D1D5DB] bg-white',
                className,
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <Check
                size={12}
                strokeWidth={3}
                className="text-white opacity-0 peer-checked:opacity-100 transition-opacity"
              />
            </div>
          </div>

          <div className="flex flex-col">
            {label && (
              <span className="text-sm font-medium text-[#1F2937]">{label}</span>
            )}
            {description && (
              <span className="text-xs text-[#6B7280] mt-0.5">{description}</span>
            )}
          </div>
        </label>

        {error && <p className="text-xs text-[#EF4444] ml-8">{error}</p>}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export { Checkbox };

'use client';

import { forwardRef, TextareaHTMLAttributes } from 'react';
import { AlertCircle } from 'lucide-react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  fullWidth?: boolean;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      hint,
      fullWidth = true,
      resize = 'vertical',
      className = '',
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={`flex flex-col gap-1.5 ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[#1F2937]">
            {label}
            {props.required && <span className="ml-0.5 text-[#EF4444]">*</span>}
          </label>
        )}

        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          style={{ resize }}
          className={[
            'w-full bg-white border rounded-[10px] text-sm text-[#1F2937] px-3 py-2.5',
            'placeholder:text-[#9CA3AF] transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-[#007C91]/20 focus:border-[#007C91]',
            'disabled:bg-[#F4F6F8] disabled:cursor-not-allowed',
            error
              ? 'border-[#EF4444] focus:ring-[#EF4444]/20'
              : 'border-[#E5E7EB] hover:border-[#D1D5DB]',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />

        {error && (
          <p className="flex items-center gap-1.5 text-xs text-[#EF4444]">
            <AlertCircle size={12} />
            {error}
          </p>
        )}
        {hint && !error && <p className="text-xs text-[#9CA3AF]">{hint}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Textarea };

'use client';

import { InputHTMLAttributes } from 'react';

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: { track: 'w-8 h-4', thumb: 'w-3 h-3', translate: 'peer-checked:translate-x-4' },
  md: { track: 'w-10 h-5', thumb: 'w-4 h-4', translate: 'peer-checked:translate-x-5' },
  lg: { track: 'w-12 h-6', thumb: 'w-5 h-5', translate: 'peer-checked:translate-x-6' },
};

const Switch = ({ label, description, size = 'md', id, className = '', ...props }: SwitchProps) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const s = sizeMap[size];

  return (
    <label
      htmlFor={inputId}
      className="flex items-center gap-3 cursor-pointer group"
    >
      <div className="relative flex-shrink-0">
        <input
          id={inputId}
          type="checkbox"
          className="sr-only peer"
          {...props}
        />
        <div
          className={[
            s.track,
            'rounded-full border-2 border-transparent transition-all duration-200',
            'bg-[#D1D5DB] peer-checked:bg-[#007C91]',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-[#007C91]/30 peer-focus-visible:ring-offset-2',
            className,
          ].join(' ')}
        />
        <div
          className={[
            s.thumb,
            s.translate,
            'absolute top-0.5 left-0.5 bg-white rounded-full shadow-sm',
            'transition-transform duration-200 ease-in-out',
          ].join(' ')}
        />
      </div>

      {(label || description) && (
        <div className="flex flex-col">
          {label && <span className="text-sm font-medium text-[#1F2937]">{label}</span>}
          {description && <span className="text-xs text-[#6B7280]">{description}</span>}
        </div>
      )}
    </label>
  );
};

export { Switch };

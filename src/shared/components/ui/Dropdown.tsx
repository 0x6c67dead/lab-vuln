'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface DropdownItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  separator?: boolean;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  width?: number;
  className?: string;
}

const Dropdown = ({ trigger, items, align = 'right', width = 200, className = '' }: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <div
        onClick={() => setOpen((v) => !v)}
        className="cursor-pointer"
        role="button"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {trigger}
      </div>

      {open && (
        <div
          className={[
            'absolute top-full mt-1.5 z-50 rounded-[12px] border border-[#E5E7EB]',
            'bg-white shadow-xl py-1.5 overflow-hidden',
            align === 'right' ? 'right-0' : 'left-0',
          ].join(' ')}
          style={{ minWidth: width }}
          role="menu"
        >
          {items.map((item) =>
            item.separator ? (
              <div key={item.id} className="border-t border-[#E5E7EB] my-1" />
            ) : (
              <button
                key={item.id}
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className={[
                  'w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-left',
                  'transition-colors duration-150',
                  item.danger
                    ? 'text-[#EF4444] hover:bg-[#fee2e2]'
                    : 'text-[#1F2937] hover:bg-[#F4F6F8]',
                  item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
                ].join(' ')}
              >
                {item.icon && (
                  <span className="shrink-0 text-[#9CA3AF]">{item.icon}</span>
                )}
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
};

export { Dropdown };
export type { DropdownItem };

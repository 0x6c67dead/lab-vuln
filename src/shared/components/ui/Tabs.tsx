'use client';

import { useState, ReactNode } from 'react';

interface Tab {
  id: string;
  label: string;
  icon?: ReactNode;
  count?: number;
  disabled?: boolean;
}

interface TabsProps {
  tabs: Tab[];
  activeTab?: string;
  onChange?: (id: string) => void;
  variant?: 'line' | 'pill' | 'card';
  className?: string;
}

const Tabs = ({
  tabs,
  activeTab,
  onChange,
  variant = 'line',
  className = '',
}: TabsProps) => {
  const [internal, setInternal] = useState(activeTab ?? tabs[0]?.id);
  const current = activeTab ?? internal;

  const handleChange = (id: string) => {
    setInternal(id);
    onChange?.(id);
  };

  if (variant === 'pill') {
    return (
      <div
        className={`flex gap-1 bg-[#F4F6F8] p-1 rounded-[12px] ${className}`}
        role="tablist"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={current === tab.id}
            disabled={tab.disabled}
            onClick={() => handleChange(tab.id)}
            className={[
              'flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-sm font-medium',
              'transition-all duration-200 whitespace-nowrap',
              current === tab.id
                ? 'bg-white text-[#007C91] shadow-sm'
                : 'text-[#6B7280] hover:text-[#1F2937]',
              tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
            ].join(' ')}
          >
            {tab.icon}
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={[
                  'ml-1 px-1.5 py-0.5 text-[10px] rounded-full font-medium',
                  current === tab.id
                    ? 'bg-[#e6f5f8] text-[#007C91]'
                    : 'bg-[#E5E7EB] text-[#6B7280]',
                ].join(' ')}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`flex border-b border-[#E5E7EB] overflow-x-auto scrollbar-hide ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={current === tab.id}
          disabled={tab.disabled}
          onClick={() => handleChange(tab.id)}
          className={[
            'flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap',
            'border-b-2 -mb-px transition-all duration-200',
            current === tab.id
              ? 'border-[#007C91] text-[#007C91]'
              : 'border-transparent text-[#6B7280] hover:text-[#1F2937] hover:border-[#D1D5DB]',
            tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
          ].join(' ')}
        >
          {tab.icon}
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={[
                'px-1.5 py-0.5 text-[10px] rounded-full font-medium',
                current === tab.id
                  ? 'bg-[#e6f5f8] text-[#007C91]'
                  : 'bg-[#F4F6F8] text-[#9CA3AF]',
              ].join(' ')}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export { Tabs };
export type { Tab };

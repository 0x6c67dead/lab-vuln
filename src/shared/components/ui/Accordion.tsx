'use client';

import { useState, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  icon?: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: string[];
  multiple?: boolean;
  className?: string;
}

const Accordion = ({
  items,
  defaultOpen = [],
  multiple = false,
  className = '',
}: AccordionProps) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpen);

  const toggle = (id: string) => {
    if (multiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={`divide-y divide-[#E5E7EB] border border-[#E5E7EB] rounded-[14px] overflow-hidden ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id}>
            <button
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between px-5 py-4 text-left
                bg-white hover:bg-[#F4F6F8] transition-colors duration-150"
            >
              <div className="flex items-center gap-3">
                {item.icon && (
                  <span className="text-[#007C91] shrink-0">{item.icon}</span>
                )}
                <span className="text-sm font-medium text-[#1F2937]">
                  {item.title}
                </span>
              </div>
              <ChevronDown
                size={16}
                className={[
                  'text-[#9CA3AF] shrink-0 transition-transform duration-200',
                  isOpen ? 'rotate-180' : '',
                ].join(' ')}
              />
            </button>

            <div
              className={[
                'overflow-hidden transition-all duration-200 ease-in-out',
                isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0',
              ].join(' ')}
            >
              <div className="px-5 pb-4 pt-1 text-sm text-[#6B7280] leading-relaxed bg-white">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export { Accordion };

'use client';

import { useState, useRef, ReactNode, useEffect } from 'react';

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
}

const positionClasses = {
  top: '-top-8 left-1/2 -translate-x-1/2',
  bottom: 'top-full mt-1 left-1/2 -translate-x-1/2',
  left: 'right-full mr-1 top-1/2 -translate-y-1/2',
  right: 'left-full ml-1 top-1/2 -translate-y-1/2',
};

const Tooltip = ({ content, children, position = 'top', delay = 300 }: TooltipProps) => {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = () => {
    timerRef.current = setTimeout(() => setVisible(true), delay);
  };

  const hide = () => {
    clearTimeout(timerRef.current);
    setVisible(false);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}

      {visible && (
        <div
          role="tooltip"
          className={[
            'absolute z-50 px-2.5 py-1.5 text-xs font-medium text-white',
            'bg-[#1F2937] rounded-[6px] whitespace-nowrap pointer-events-none',
            'shadow-lg',
            positionClasses[position],
          ].join(' ')}
        >
          {content}
          <div
            className={[
              'absolute w-1.5 h-1.5 bg-[#1F2937] rotate-45',
              position === 'top'
                ? 'bottom-[-3px] left-1/2 -translate-x-1/2'
                : position === 'bottom'
                ? 'top-[-3px] left-1/2 -translate-x-1/2'
                : position === 'left'
                ? 'right-[-3px] top-1/2 -translate-y-1/2'
                : 'left-[-3px] top-1/2 -translate-y-1/2',
            ].join(' ')}
          />
        </div>
      )}
    </div>
  );
};

export { Tooltip };

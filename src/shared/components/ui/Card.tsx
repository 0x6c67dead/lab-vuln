import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  border?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const paddingClasses = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-8',
};

const shadowClasses = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
};

const Card = ({
  children,
  className = '',
  padding = 'md',
  hover = false,
  border = true,
  shadow = 'sm',
  onClick,
}: CardProps) => {
  const isClickable = !!onClick;

  return (
    <div
      onClick={onClick}
      className={[
        'bg-white rounded-[14px]',
        border ? 'border border-[#E5E7EB]' : '',
        shadowClasses[shadow],
        paddingClasses[padding],
        hover ? 'transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5' : '',
        isClickable ? 'cursor-pointer' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
};

export { Card };

import { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: ReactNode;
  prefix?: string;
  suffix?: string;
  className?: string;
  iconColor?: string;
  iconBg?: string;
}

const StatsCard = ({
  title,
  value,
  change,
  changeLabel = 'vs mês anterior',
  icon,
  prefix,
  suffix,
  className = '',
  iconColor = 'text-[#007C91]',
  iconBg = 'bg-[#e6f5f8]',
}: StatsCardProps) => {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div
      className={[
        'bg-white rounded-[14px] border border-[#E5E7EB] p-5',
        'hover:shadow-md transition-shadow duration-200',
        className,
      ].join(' ')}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wider mb-1">
            {title}
          </p>
          <p className="text-2xl font-bold text-[#1F2937] leading-none">
            {prefix && <span className="text-lg font-semibold text-[#6B7280] mr-0.5">{prefix}</span>}
            {typeof value === 'number' ? value.toLocaleString('pt-BR') : value}
            {suffix && <span className="text-lg font-semibold text-[#6B7280] ml-0.5">{suffix}</span>}
          </p>
        </div>

        {icon && (
          <div className={`w-11 h-11 rounded-[12px] flex items-center justify-center ${iconBg} ${iconColor}`}>
            {icon}
          </div>
        )}
      </div>

      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          {isPositive && <TrendingUp size={14} className="text-[#22C55E]" />}
          {isNegative && <TrendingDown size={14} className="text-[#EF4444]" />}
          {!isPositive && !isNegative && <Minus size={14} className="text-[#9CA3AF]" />}

          <span
            className={[
              'text-xs font-semibold',
              isPositive ? 'text-[#22C55E]' : isNegative ? 'text-[#EF4444]' : 'text-[#9CA3AF]',
            ].join(' ')}
          >
            {isPositive ? '+' : ''}{change}%
          </span>
          <span className="text-xs text-[#9CA3AF]">{changeLabel}</span>
        </div>
      )}
    </div>
  );
};

export { StatsCard };

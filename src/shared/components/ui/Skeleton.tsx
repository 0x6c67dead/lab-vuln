interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
  className?: string;
}

const roundedClasses = {
  sm: 'rounded',
  md: 'rounded-[10px]',
  lg: 'rounded-[14px]',
  full: 'rounded-full',
};

const Skeleton = ({
  width,
  height,
  rounded = 'md',
  className = '',
}: SkeletonProps) => (
  <div
    className={`skeleton ${roundedClasses[rounded]} ${className}`}
    style={{ width, height }}
  />
);

const SkeletonText = ({ lines = 3, className = '' }: { lines?: number; className?: string }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        height={16}
        width={i === lines - 1 ? '60%' : '100%'}
        rounded="sm"
      />
    ))}
  </div>
);

const SkeletonCard = ({ className = '' }: { className?: string }) => (
  <div className={`bg-white rounded-[14px] border border-[#E5E7EB] overflow-hidden ${className}`}>
    <Skeleton height={200} rounded="sm" className="w-full" />
    <div className="p-4 space-y-3">
      <Skeleton height={16} width="80%" />
      <Skeleton height={13} width="60%" />
      <div className="flex justify-between items-center pt-1">
        <Skeleton height={20} width={80} />
        <Skeleton height={32} width={90} />
      </div>
    </div>
  </div>
);

const SkeletonAvatar = ({ size = 40 }: { size?: number }) => (
  <Skeleton width={size} height={size} rounded="full" />
);

export { Skeleton, SkeletonText, SkeletonCard, SkeletonAvatar };

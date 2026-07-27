import Image from 'next/image';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  className?: string;
  online?: boolean;
}

const sizeClasses: Record<AvatarSize, { container: string; text: string; badge: string }> = {
  xs: { container: 'w-6 h-6', text: 'text-[10px]', badge: 'w-2 h-2 border' },
  sm: { container: 'w-8 h-8', text: 'text-xs', badge: 'w-2.5 h-2.5 border' },
  md: { container: 'w-10 h-10', text: 'text-sm', badge: 'w-3 h-3 border-2' },
  lg: { container: 'w-12 h-12', text: 'text-base', badge: 'w-3.5 h-3.5 border-2' },
  xl: { container: 'w-16 h-16', text: 'text-xl', badge: 'w-4 h-4 border-2' },
  '2xl': { container: 'w-20 h-20', text: 'text-2xl', badge: 'w-5 h-5 border-2' },
};

const getInitials = (name: string): string => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Avatar = ({ src, alt = '', name, size = 'md', className = '', online }: AvatarProps) => {
  const s = sizeClasses[size];

  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      <div
        className={[
          s.container,
          'rounded-full overflow-hidden flex items-center justify-center',
          !src ? 'bg-[#007C91] text-white font-semibold' : '',
        ].join(' ')}
      >
        {src ? (
          <Image
            src={src}
            alt={alt || name || ''}
            fill
            className="object-cover"
            sizes="80px"
          />
        ) : (
          <span className={s.text}>{name ? getInitials(name) : '?'}</span>
        )}
      </div>

      {online !== undefined && (
        <span
          className={[
            s.badge,
            'absolute bottom-0 right-0 rounded-full border-white',
            online ? 'bg-[#22C55E]' : 'bg-[#9CA3AF]',
          ].join(' ')}
        />
      )}
    </div>
  );
};

export { Avatar };
export type { AvatarProps };

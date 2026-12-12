'use client';

import { cn } from '@/lib/utils';
import { getInitials, getContrastColor } from '@/lib/utils';

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square';
  status?: 'online' | 'offline' | 'busy' | 'away';
  className?: string;
}

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  status,
  className,
}: AvatarProps) {
  const sizes = {
    xs: 'size-6 text-[10px]',
    sm: 'size-8 text-[11px]',
    md: 'size-10 text-[12px]',
    lg: 'size-12 text-[14px]',
    xl: 'size-16 text-[18px]',
    '2xl': 'size-24 text-[24px]',
  };

  const statusSizes = {
    xs: 'size-1.5',
    sm: 'size-2',
    md: 'size-2.5',
    lg: 'size-3',
    xl: 'size-3.5',
    '2xl': 'size-4',
  };

  const statusColors = {
    online: 'bg-emerald-500',
    offline: 'bg-slate-400',
    busy: 'bg-red-500',
    away: 'bg-amber-500',
  };

  const fallbackColors = [
    'bg-brand-500',
    'bg-emerald-500',
    'bg-sky-500',
    'bg-amber-500',
    'bg-violet-500',
    'bg-rose-500',
    'bg-orange-500',
    'bg-cyan-500',
  ];

  const getFallbackColor = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return fallbackColors[Math.abs(hash) % fallbackColors.length];
  };

  const initials = name ? getInitials(name) : '?';
  const fallbackColor = name ? getFallbackColor(name) : fallbackColors[0];
  const textColor = getContrastColor(fallbackColor.replace('bg-', '#'));

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      {src ? (
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className={cn(
            'object-cover',
            sizes[size],
            shape === 'circle' ? 'rounded-full' : 'rounded-lg'
          )}
        />
      ) : (
        <div
          className={cn(
            'flex items-center justify-center font-medium',
            sizes[size],
            shape === 'circle' ? 'rounded-full' : 'rounded-lg',
            fallbackColor
          )}
          style={{ color: textColor }}
          aria-label={name || 'User avatar'}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={cn(
            'absolute bottom-0 end-0 border-2 border-white',
            statusSizes[size],
            'rounded-full',
            statusColors[status]
          )}
          aria-label={status}
        />
      )}
    </div>
  );
}

export interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: AvatarProps['size'];
  className?: string;
}

export function AvatarGroup({ children, max = 5, size = 'md', className }: AvatarGroupProps) {
  const kids = Array.isArray(children) ? children : [children];
  const visible = kids.slice(0, max);
  const remaining = kids.length - max;

  const sizes = {
    xs: '-space-x-1',
    sm: '-space-x-1.5',
    md: '-space-x-2',
    lg: '-space_x-2.5',
    xl: '-space_x-3',
    '2xl': '-space_x-4',
  };

  return (
    <div className={cn('flex items-center', sizes[size], className)} aria-label="مجموعة صور">
      {visible.map((child, index) => (
        <div key={index} className="relative z-[auto]">
          {child}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            'flex items-center justify-center font-medium border-2 border-white',
            sizes[size],
            'rounded-full',
            'bg-slate-100 text-slate-600'
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}
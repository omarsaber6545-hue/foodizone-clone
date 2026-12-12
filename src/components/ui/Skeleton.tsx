'use client';

import { cn } from '@/lib/utils';

export interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'wave' | 'none';
}

export function Skeleton({
  className,
  variant = 'text',
  width,
  height,
  animation = 'pulse',
}: SkeletonProps) {
  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const animations = {
    pulse: 'animate-pulse',
    wave: 'animate-[wave_1.5s_ease-in-out_infinite]',
    none: '',
  };

  const baseStyle = {
    width: width === 'full' ? '100%' : width,
    height: height === 'full' ? '100%' : height,
  } as React.CSSProperties;

  return (
    <div
      className={cn(
        'bg-slate-200',
        variants[variant],
        animations[animation],
        className
      )}
      style={baseStyle}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, className, ...props }: { lines?: number; className?: string } & Omit<SkeletonProps, 'variant'>) {
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} variant="text" width={i === lines - 1 ? '60%' : '100%'} {...props} />
      ))}
    </div>
  );
}

export function SkeletonCard({ className, ...props }: { className?: string } & Omit<SkeletonProps, 'variant'>) {
  return (
    <div className={cn('rounded-2xl border border-slate-200 p-6 space-y-4', className)} {...props}>
      <div className="flex items-center gap-4">
        <Skeleton variant="circular" width={48} height={48} {...props} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="40%" {...props} />
          <Skeleton variant="text" width="60%" {...props} />
        </div>
      </div>
      <Skeleton variant="rectangular" width="100%" height={120} {...props} />
      <div className="flex items-center gap-3">
        <Skeleton variant="text" width="30%" {...props} />
        <Skeleton variant="text" width="30%" {...props} />
        <Skeleton variant="text" width="30%" {...props} />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5, columns = 4, className, ...props }: { rows?: number; columns?: number; className?: string } & Omit<SkeletonProps, 'variant'>) {
  return (
    <div className={cn('overflow-x-auto rounded-2xl border border-slate-200', className)} {...props}>
      <table className="w-full" role="grid">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i} className="px-4 py-3 text-sm font-medium text-slate-500">
                <Skeleton variant="text" width="80%" {...props} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex} className="border-b border-slate-100">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex} className="px-4 py-3">
                  <Skeleton variant="text" width="80%" {...props} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SkeletonList({ items = 5, className, ...props }: { items?: number; className?: string } & Omit<SkeletonProps, 'variant'>) {
  return (
    <div className={cn('space-y-3', className)} {...props}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton variant="circular" width={48} height={48} {...props} />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="40%" {...props} />
            <Skeleton variant="text" width="60%" {...props} />
          </div>
          <Skeleton variant="text" width="80px" {...props} />
        </div>
      ))}
    </div>
  );
}

export function SkeletonStats({ items = 4, className, ...props }: { items?: number; className?: string } & Omit<SkeletonProps, 'variant'>) {
  return (
    <div className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-4', className)} {...props}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-slate-200 p-6 space-y-2">
          <Skeleton variant="text" width="50%" {...props} />
          <Skeleton variant="text" width="80%" height={32} {...props} />
          <Skeleton variant="text" width="30%" {...props} />
        </div>
      ))}
    </div>
  );
}
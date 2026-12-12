'use client';

import { cn } from '@/lib/utils';

export interface ProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  showLabel?: boolean;
  label?: string;
  className?: string;
  animated?: boolean;
  striped?: boolean;
}

export function Progress({
  value,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  label,
  className,
  animated = false,
  striped = false,
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const variants = {
    default: 'bg-brand-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
    info: 'bg-sky-500',
  };

  return (
    <div className={cn('w-full', className)}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5 text-sm">
          <span className="font-medium text-slate-700">{label || 'التقدم'}</span>
          <span className="text-slate-500">{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        className={cn(
          'relative overflow-hidden rounded-full bg-slate-200',
          sizes[size]
        )}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'التقدم'}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            variants[variant],
            striped && 'bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)',
            'bg-[length:1rem_1rem]',
            animated && 'animate-[progress-bar-stripes_1s_linear_infinite]'
          )}
          style={{ width: `${percentage}%` }}
        />
        {percentage === 100 && (
          <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
            مكتمل
          </span>
        )}
      </div>
    </div>
  );
}

export interface CircularProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  thickness?: number;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  showValue?: boolean;
  className?: string;
}

export function CircularProgress({
  value,
  max = 100,
  size = 'md',
  thickness = 4,
  variant = 'default',
  showValue = true,
  className,
}: CircularProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = 50 - thickness / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const sizes = {
    sm: 48,
    md: 64,
    lg: 80,
    xl: 96,
  };

  const variants = {
    default: 'text-brand-500',
    success: 'text-emerald-500',
    warning: 'text-amber-500',
    danger: 'text-red-500',
    info: 'text-sky-500',
  };

  const sizeValue = sizes[size];

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: sizeValue, height: sizeValue }}
    >
      <svg
        className="transform -rotate-90"
        width={sizeValue}
        height={sizeValue}
      >
        <circle
          className="text-slate-200"
          strokeWidth={thickness}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={sizeValue / 2}
          cy={sizeValue / 2}
        />
        <circle
          className={cn('transition-all duration-500 ease-out', variants[variant])}
          strokeWidth={thickness}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={sizeValue / 2}
          cy={sizeValue / 2}
          style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn('font-bold', variant === 'default' && 'text-brand-600', variant !== 'default' && 'text-ink')}>
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  );
}

export interface StepProgressProps {
  steps: { label: string; completed?: boolean; current?: boolean }[];
  className?: string;
  variant?: 'default' | 'success';
  size?: 'sm' | 'md' | 'lg';
  direction?: 'horizontal' | 'vertical';
}

export function StepProgress({
  steps,
  className,
  variant = 'default',
  size = 'md',
  direction = 'horizontal',
}: StepProgressProps) {
  const sizes = {
    sm: { circle: 'w-6 h-6 text-xs', line: 'w-16', gap: 'gap-2', font: 'text-xs' },
    md: { circle: 'w-8 h-8 text-sm', line: 'w-24', gap: 'gap-3', font: 'text-sm' },
    lg: { circle: 'w-10 h-10 text-base', line: 'w-32', gap: 'gap-4', font: 'text-base' },
  };

  const variants = {
    default: { active: 'text-brand-500 bg-brand-500', completed: 'text-white bg-brand-500', pending: 'text-slate-400 bg-slate-200' },
    success: { active: 'text-emerald-500 bg-emerald-500', completed: 'text-white bg-emerald-500', pending: 'text-slate-400 bg-slate-200' },
  };

  const sizeConfig = sizes[size];
  const variantConfig = variants[variant];

  return (
    <div className={cn('flex items-start', direction === 'vertical' && 'flex-col', className)}>
      {steps.map((step, index) => {
        const isCompleted = step.completed;
        const isCurrent = step.current && !isCompleted;
        const isLast = index === steps.length - 1;

        return (
          <div key={index} className={cn('flex items-start', direction === 'vertical' && 'flex-row', sizeConfig.gap)}>
            <div className="relative flex items-center justify-center flex-shrink-0">
              {direction === 'horizontal' && index > 0 && (
                <div
                  className={cn(
                    'absolute start-1/2 top-1/2 -translate-y-1/2 h-0.5',
                    sizeConfig.line,
                    isCompleted ? 'bg-brand-500' : 'bg-slate-200'
                  )}
                />
              )}
              {direction === 'vertical' && index > 0 && (
                <div
                  className={cn(
                    'absolute top-1/2 start-1/2 -translate-x-1/2 h-full w-0.5',
                    isCompleted ? 'bg-brand-500' : 'bg-slate-200'
                  )}
                />
              )}
              <div
                className={cn(
                  'relative flex items-center justify-center rounded-full border-2 transition-all',
                  sizeConfig.circle,
                  isCompleted
                    ? `border-${variantConfig.completed.split(' ')[1]} bg-${variantConfig.completed.split(' ')[1]}`
                    : isCurrent
                    ? `border-${variantConfig.active.split(' ')[1]} bg-${variantConfig.active.split(' ')[1]}`
                    : `border-${variantConfig.pending.split(' ')[1]} bg-${variantConfig.pending.split(' ')[1]}`
                )}
              >
                {isCompleted ? (
                  <svg className="w-full h-full text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : isCurrent ? (
                  <span className={cn(sizeConfig.font, isCurrent && variantConfig.active.includes('brand') ? 'text-white' : variantConfig.active.includes('emerald') ? 'text-white' : 'text-white')} aria-hidden="true">
                    {index + 1}
                  </span>
                ) : (
                  <span className={cn(sizeConfig.font, variantConfig.pending.includes('slate') ? 'text-slate-500' : 'text-white')} aria-hidden="true">
                    {index + 1}
                  </span>
                )}
              </div>
            </div>
            <div className={cn('flex-1 min-w-0', sizeConfig.font)}>
              <p className={cn('font-medium truncate', isCurrent ? 'text-ink' : 'text-slate-600')}>
                {step.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface TabItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  badge?: string | number;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  variant?: 'line' | 'pills' | 'enclosed' | 'soft';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function Tabs({
  items,
  value,
  onChange,
  variant = 'line',
  size = 'md',
  fullWidth = false,
  className,
  orientation = 'horizontal',
}: TabsProps) {
  const variants = {
    line: {
      container: 'border-b border-slate-200',
      trigger: 'relative px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors',
      active: 'text-brand-600 border-brand-500',
      inactive: 'text-slate-500 hover:text-slate-700',
    },
    pills: {
      container: 'gap-1 p-1 bg-slate-100 rounded-xl',
      trigger: 'px-4 py-2.5 text-sm font-medium rounded-lg transition-all',
      active: 'bg-white text-brand-700 shadow-sm',
      inactive: 'text-slate-600 hover:text-slate-900',
    },
    enclosed: {
      container: 'border border-slate-200 rounded-xl',
      trigger: 'px-4 py-2.5 text-sm font-medium transition-colors',
      active: 'bg-brand-50 text-brand-700',
      inactive: 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 first:rounded-l-xl last:rounded-r-xl',
    },
    soft: {
      container: 'gap-2',
      trigger: 'px-4 py-2.5 text-sm font-medium rounded-xl transition-colors',
      active: 'bg-brand-50 text-brand-700',
      inactive: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
    },
  };

  const sizes = {
    sm: { trigger: 'px-3 py-1.5 text-xs', container: 'gap-0.5' },
    md: { trigger: 'px-4 py-2.5 text-sm', container: 'gap-1' },
    lg: { trigger: 'px-6 py-3 text-base', container: 'gap-1.5' },
  };

  const config = variants[variant];
  const sizeConfig = sizes[size];

  return (
    <div
      role="tablist"
      aria-orientation={orientation}
      className={cn(
        'flex',
        orientation === 'vertical' && 'flex-col',
        fullWidth && 'w-full',
        className
      )}
    >
      <div
        className={cn(
          'flex',
          orientation === 'vertical' && 'flex-col',
          config.container,
          sizeConfig.container
        )}
      >
        {items.map((item) => {
          const isActive = value === item.value;
          const activeStyles = config.active;
          const inactiveStyles = config.inactive;

          return (
            <button
              key={item.value}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${item.value}`}
              id={`tab-${item.value}`}
              onClick={() => !item.disabled && onChange(item.value)}
              disabled={item.disabled}
              tabIndex={isActive ? 0 : -1}
              className={cn(
                'flex items-center gap-2 whitespace-nowrap',
                sizeConfig.trigger,
                isActive ? activeStyles : inactiveStyles,
                item.disabled && 'opacity-50 cursor-not-allowed',
                orientation === 'vertical' && 'w-full justify-start'
              )}
            >
              {item.icon && <span className="size-4 flex-shrink-0">{item.icon}</span>}
              {item.label}
              {item.badge && (
                <span className={cn(
                  'px-1.5 py-0.5 text-xs font-medium rounded-full',
                  isActive
                    ? variant === 'pills' || variant === 'enclosed'
                      ? 'bg-brand-100 text-brand-700'
                      : 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600'
                )}>
                  {item.badge}
                </span>
              )}
              {variant === 'line' && isActive && (
                <span className="absolute bottom-0 start-0 end-0 h-0.5 bg-brand-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface TabPanelProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function TabPanel({ value, children, className }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      aria-labelledby={`tab-${value}`}
      className={cn('animate-fade-in', className)}
    >
      {children}
    </div>
  );
}

export interface TabViewProps {
  items: TabItem[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'line' | 'pills' | 'enclosed' | 'soft';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  children: (value: string) => React.ReactNode;
}

export function TabView({
  items,
  defaultValue,
  onChange,
  variant = 'line',
  size = 'md',
  fullWidth = false,
  className,
  children,
}: TabViewProps) {
  const [value, setValue] = useState(defaultValue || items[0]?.value || '');

  const handleChange = (newValue: string) => {
    setValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className={className}>
      <Tabs
        items={items}
        value={value}
        onChange={handleChange}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
      />
      <div className="mt-4">{children(value)}</div>
    </div>
  );
}
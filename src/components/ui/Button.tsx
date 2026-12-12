'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center font-semibold transition-all duration-200
      focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
      disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed
      whitespace-nowrap
    `;

    const variants = {
      primary: `
        bg-brand-400 text-white hover:bg-brand-500 active:bg-brand-600
        shadow-sm shadow-brand-500/20 focus-visible:outline-brand-600
      `,
      secondary: `
        bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300
        focus-visible:outline-slate-400
      `,
      outline: `
        border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:bg-slate-100
        focus-visible:outline-brand-600
      `,
      ghost: `
        bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200
        focus-visible:outline-slate-400
      `,
      danger: `
        bg-red-500 text-white hover:bg-red-600 active:bg-red-700
        shadow-sm shadow-red-500/20 focus-visible:outline-red-600
      `,
      success: `
        bg-emerald-500 text-white hover:bg-emerald-600 active:bg-emerald-700
        shadow-sm shadow-emerald-500/20 focus-visible:outline-emerald-600
      `,
      warning: `
        bg-amber-500 text-white hover:bg-amber-600 active:bg-amber-700
        shadow-sm shadow-amber-500/20 focus-visible:outline-amber-600
      `,
    };

    const sizes = {
      sm: 'h-9 px-3 text-sm gap-1.5',
      md: 'h-11 px-4 text-base gap-2',
      lg: 'h-12 px-6 text-lg gap-2',
      xl: 'h-14 px-8 text-xl gap-3',
      icon: 'h-11 w-11 p-0',
    };

    const isLoading = loading || props.disabled;

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={isLoading}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!loading && leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {!loading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
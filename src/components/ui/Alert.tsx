'use client';

import { Fragment } from 'react';
import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { Button } from './Button';

export interface AlertProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  icon?: boolean;
  action?: React.ReactNode;
}

export function Alert({
  children,
  variant = 'default',
  title,
  dismissible = false,
  onDismiss,
  className,
  icon = true,
  action,
}: AlertProps) {
  const variants = {
    default: 'bg-slate-50 border-slate-200 text-slate-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    danger: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-sky-50 border-sky-200 text-sky-800',
  };

  const icons = {
    default: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    danger: AlertCircle,
    info: Info,
  };

  const Icon = icons[variant];

  return (
    <div
      className={cn(
        'relative flex gap-3 rounded-xl border p-4',
        variants[variant],
        className
      )}
      role="alert"
    >
      {icon && (
        <div className={cn('flex-shrink-0 size-5', variant === 'default' && 'text-sky-500', variant === 'success' && 'text-emerald-500', variant === 'warning' && 'text-amber-500', variant === 'danger' && 'text-red-500', variant === 'info' && 'text-sky-500')}>
          <Icon aria-hidden="true" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className={cn('font-semibold', variant === 'default' && 'text-slate-900', variant === 'success' && 'text-emerald-900', variant === 'warning' && 'text-amber-900', variant === 'danger' && 'text-red-900', variant === 'info' && 'text-sky-900')}>
            {title}
          </h4>
        )}
        <div className={cn('mt-1', title && 'mt-2')}>{children}</div>
        {action && <div className="mt-3">{action}</div>}
      </div>
      {dismissible && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          aria-label="إغلاق التنبيه"
          className={cn('absolute top-4 end-4', variant === 'default' && 'text-slate-400 hover:text-slate-600', variant === 'success' && 'text-emerald-400 hover:text-emerald-600', variant === 'warning' && 'text-amber-400 hover:text-amber-600', variant === 'danger' && 'text-red-400 hover:text-red-600', variant === 'info' && 'text-sky-400 hover:text-sky-600')}
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}

export interface ToastAlertProps {
  variant?: 'success' | 'warning' | 'danger' | 'info';
  title: string;
  message?: string;
  duration?: number;
  onClose?: () => void;
  action?: { label: string; onClick: () => void };
}

export function ToastAlert({
  variant = 'info',
  title,
  message,
  duration = 5000,
  onClose,
  action,
}: ToastAlertProps) {
  return (
    <Alert
      variant={variant}
      title={title}
      dismissible
      onDismiss={onClose}
      className="fixed bottom-4 end-4 z-50 max-w-sm animate-slide-in shadow-lg"
      action={
        action && (
          <Button size="sm" variant="outline" onClick={action.onClick}>
            {action.label}
          </Button>
        )
      }
    >
      {message && <p className="text-sm">{message}</p>}
    </Alert>
  );
}

export interface InlineAlertProps {
  variant?: 'success' | 'warning' | 'danger' | 'info';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function InlineAlert({ variant = 'info', title, children, className }: InlineAlertProps) {
  return (
    <Alert variant={variant} title={title} className={cn('animate-fade-in', className)}>
      {children}
    </Alert>
  );
}
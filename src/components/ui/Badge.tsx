'use client';

import { cn } from '@/lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className,
}: BadgeProps) {
  const variants = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-50 text-emerald-700',
    warning: 'bg-amber-50 text-amber-700',
    danger: 'bg-red-50 text-red-700',
    info: 'bg-sky-50 text-sky-700',
    outline: 'bg-transparent border border-slate-200 text-slate-600',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-sm gap-1.5',
    lg: 'px-3 py-1.5 text-base gap-2',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'rounded-full',
            variant === 'default' && 'bg-slate-400',
            variant === 'success' && 'bg-emerald-500',
            variant === 'warning' && 'bg-amber-500',
            variant === 'danger' && 'bg-red-500',
            variant === 'info' && 'bg-sky-500',
            variant === 'outline' && 'bg-slate-400',
            size === 'sm' && 'size-1.5',
            size === 'md' && 'size-2',
            size === 'lg' && 'size-2.5'
          )}
        />
      )}
      {children}
    </span>
  );
}

export interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
}

export function StatusBadge({ status, size = 'md', showDot = true }: StatusBadgeProps) {
  const statusConfig: Record<string, { label: { ar: string; en: string }; variant: BadgeProps['variant'] }> = {
    PENDING: { label: { ar: 'قيد الانتظار', en: 'Pending' }, variant: 'warning' },
    CONFIRMED: { label: { ar: 'مؤكد', en: 'Confirmed' }, variant: 'info' },
    PREPARING: { label: { ar: 'قيد التحضير', en: 'Preparing' }, variant: 'warning' },
    READY: { label: { ar: 'جاهز', en: 'Ready' }, variant: 'success' },
    OUT_FOR_DELIVERY: { label: { ar: 'قيد التوصيل', en: 'Out for Delivery' }, variant: 'info' },
    DELIVERED: { label: { ar: 'تم التوصيل', en: 'Delivered' }, variant: 'success' },
    CANCELLED: { label: { ar: 'ملغي', en: 'Cancelled' }, variant: 'danger' },
    REFUNDED: { label: { ar: 'مسترد', en: 'Refunded' }, variant: 'danger' },
    DINE_IN: { label: { ar: 'صالة', en: 'Dine In' }, variant: 'default' },
    TAKEAWAY: { label: { ar: 'سفري', en: 'Takeaway' }, variant: 'info' },
    DELIVERY: { label: { ar: 'توصيل', en: 'Delivery' }, variant: 'info' },
    ONLINE: { label: { ar: 'أونلاين', en: 'Online' }, variant: 'default' },
    WHATSAPP: { label: { ar: 'واتساب', en: 'WhatsApp' }, variant: 'success' },
    CASH: { label: { ar: 'نقدي', en: 'Cash' }, variant: 'default' },
    CARD: { label: { ar: 'بطاقة', en: 'Card' }, variant: 'info' },
    MEDEE: { label: { ar: 'مدى', en: 'Mada' }, variant: 'success' },
    APPLE_PAY: { label: { ar: 'أبل باي', en: 'Apple Pay' }, variant: 'default' },
    STC_PAY: { label: { ar: 'إس تي سي باي', en: 'STC Pay' }, variant: 'info' },
    URPAY: { label: { ar: 'URPay', en: 'URPay' }, variant: 'warning' },
    TABBY: { label: { ar: 'تابي', en: 'Tabby' }, variant: 'info' },
    TAMARA: { label: { ar: 'تمارا', en: 'Tamara' }, variant: 'warning' },
    AVAILABLE: { label: { ar: 'متاح', en: 'Available' }, variant: 'success' },
    OCCUPIED: { label: { ar: 'مشغول', en: 'Occupied' }, variant: 'danger' },
    RESERVED: { label: { ar: 'محجوز', en: 'Reserved' }, variant: 'warning' },
    BLOCKED: { label: { ar: 'محظور', en: 'Blocked' }, variant: 'default' },
    ACTIVE: { label: { ar: 'نشط', en: 'Active' }, variant: 'success' },
    INACTIVE: { label: { ar: 'غير نشط', en: 'Inactive' }, variant: 'default' },
    MAINTENANCE: { label: { ar: 'صيانة', en: 'Maintenance' }, variant: 'warning' },
    PAID: { label: { ar: 'مدفوع', en: 'Paid' }, variant: 'success' },
    PARTIAL: { label: { ar: 'جزئي', en: 'Partial' }, variant: 'warning' },
    FAILED: { label: { ar: 'فشل', en: 'Failed' }, variant: 'danger' },
    SENT: { label: { ar: 'مرسل', en: 'Sent' }, variant: 'info' },
    DELIVERED_MSG: { label: { ar: 'وصل', en: 'Delivered' }, variant: 'success' },
    READ: { label: { ar: 'مقروء', en: 'Read' }, variant: 'success' },
    NEW: { label: { ar: 'جديد', en: 'New' }, variant: 'info' },
    IN_PROGRESS: { label: { ar: 'قيد التنفيذ', en: 'In Progress' }, variant: 'warning' },
    SERVED: { label: { ar: 'مقدم', en: 'Served' }, variant: 'success' },
    VOIDED: { label: { ar: 'ملغي', en: 'Voided' }, variant: 'danger' },
    SCHEDULED: { label: { ar: 'مجدول', en: 'Scheduled' }, variant: 'info' },
    COMPLETED: { label: { ar: 'مكتمل', en: 'Completed' }, variant: 'success' },
    PRESENT: { label: { ar: 'حاضر', en: 'Present' }, variant: 'success' },
    LATE: { label: { ar: 'متأخر', en: 'Late' }, variant: 'warning' },
    ABSENT: { label: { ar: 'غائب', en: 'Absent' }, variant: 'danger' },
    HALF_DAY: { label: { ar: 'نصف يوم', en: 'Half Day' }, variant: 'info' },
  };

  const config = statusConfig[status] || { label: { ar: status, en: status }, variant: 'default' };

  return (
    <Badge variant={config.variant} size={size} dot={showDot}>
      {config.label.ar}
    </Badge>
  );
}
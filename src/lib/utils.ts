import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number,
  currency: string = 'SAR',
  locale: string = 'ar-SA'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(
  num: number,
  locale: string = 'ar-SA',
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(locale, options).format(num);
}

export function formatDate(
  date: Date | string,
  locale: string = 'ar-SA',
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  }).format(d);
}

export function formatTime(
  date: Date | string,
  locale: string = 'ar-SA',
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    ...options,
  }).format(d);
}

export function formatDateTime(
  date: Date | string,
  locale: string = 'ar-SA'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return `${formatDate(d, locale)} ${formatTime(d, locale)}`;
}

export function formatRelativeTime(
  date: Date | string,
  locale: string = 'ar-SA'
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  if (diffSecs < 60) return rtf.format(-diffSecs, 'second');
  if (diffMins < 60) return rtf.format(-diffMins, 'minute');
  if (diffHours < 24) return rtf.format(-diffHours, 'hour');
  if (diffDays < 30) return rtf.format(-diffDays, 'day');
  if (diffDays < 365) return rtf.format(-Math.floor(diffDays / 30), 'month');
  return rtf.format(-Math.floor(diffDays / 365), 'year');
}

export function generateOrderNumber(branchCode: string): string {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${branchCode}-${year}${month}${day}-${random}`;
}

export function generateInvoiceNumber(branchCode: string, type: 'STANDARD' | 'SIMPLIFIED'): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const prefix = type === 'STANDARD' ? 'INV' : 'SIM';
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${branchCode}-${prefix}-${year}${month}-${random}`;
}

export function generateCustomerCode(branchCode: string): string {
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${branchCode}-CUST-${random}`;
}

export function generateEmployeeCode(branchCode: string): string {
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${branchCode}-EMP-${random}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function roundTo(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return roundTo((value / total) * 100, 2);
}

export function calculateDiscount(subtotal: number, discount: number, type: 'PERCENTAGE' | 'FIXED'): number {
  if (type === 'PERCENTAGE') {
    return roundTo(subtotal * (discount / 100), 2);
  }
  return Math.min(discount, subtotal);
}

export function calculateTax(amount: number, rate: number): number {
  return roundTo(amount * rate, 2);
}

export function parseArabicNumber(str: string): number {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  let result = '';
  for (const char of str) {
    const index = arabicDigits.indexOf(char);
    if (index !== -1) {
      result += index.toString();
    } else {
      result += char;
    }
  }
  return parseFloat(result) || 0;
}

export function toArabicNumber(num: number): string {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().replace(/\d/g, (d) => arabicDigits[parseInt(d, 10)]);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getColorForStatus(status: string): string {
  const colors: Record<string, string> = {
    PENDING: 'amber',
    CONFIRMED: 'blue',
    PREPARING: 'orange',
    READY: 'green',
    OUT_FOR_DELIVERY: 'violet',
    DELIVERED: 'emerald',
    CANCELLED: 'red',
    REFUNDED: 'red',
    AVAILABLE: 'green',
    OCCUPIED: 'red',
    RESERVED: 'amber',
    BLOCKED: 'slate',
    ACTIVE: 'green',
    INACTIVE: 'slate',
    MAINTENANCE: 'orange',
    PAID: 'green',
    PARTIAL: 'amber',
    FAILED: 'red',
    SENT: 'blue',
    DELIVERED_MSG: 'green',
    READ: 'emerald',
    NEW: 'blue',
    IN_PROGRESS: 'orange',
    SERVED: 'green',
    VOIDED: 'red',
    SCHEDULED: 'blue',
    COMPLETED: 'green',
    PRESENT: 'green',
    LATE: 'amber',
    ABSENT: 'red',
    HALF_DAY: 'violet',
  };
  return colors[status] || 'slate';
}

export function getStatusLabel(status: string, locale: string = 'ar'): string {
  const labels: Record<string, { ar: string; en: string }> = {
    PENDING: { ar: 'قيد الانتظار', en: 'Pending' },
    CONFIRMED: { ar: 'مؤكد', en: 'Confirmed' },
    PREPARING: { ar: 'قيد التحضير', en: 'Preparing' },
    READY: { ar: 'جاهز', en: 'Ready' },
    OUT_FOR_DELIVERY: { ar: 'قيد التوصيل', en: 'Out for Delivery' },
    DELIVERED: { ar: 'تم التوصيل', en: 'Delivered' },
    CANCELLED: { ar: 'ملغي', en: 'Cancelled' },
    REFUNDED: { ar: 'مسترد', en: 'Refunded' },
    DINE_IN: { ar: 'صالة', en: 'Dine In' },
    TAKEAWAY: { ar: 'سفري', en: 'Takeaway' },
    DELIVERY: { ar: 'توصيل', en: 'Delivery' },
    ONLINE: { ar: 'أونلاين', en: 'Online' },
    WHATSAPP: { ar: 'واتساب', en: 'WhatsApp' },
    CASH: { ar: 'نقدي', en: 'Cash' },
    CARD: { ar: 'بطاقة', en: 'Card' },
    MEDEE: { ar: 'مدى', en: 'Mada' },
    APPLE_PAY: { ar: 'أبل باي', en: 'Apple Pay' },
    STC_PAY: { ar: 'إس تي سي باي', en: 'STC Pay' },
    URPAY: { ar: 'URPay', en: 'URPay' },
    TABBY: { ar: 'تابي', en: 'Tabby' },
    TAMARA: { ar: 'تمارا', en: 'Tamara' },
    AVAILABLE: { ar: 'متاح', en: 'Available' },
    OCCUPIED: { ar: 'مشغول', en: 'Occupied' },
    RESERVED: { ar: 'محجوز', en: 'Reserved' },
    BLOCKED: { ar: 'محظور', en: 'Blocked' },
    ACTIVE: { ar: 'نشط', en: 'Active' },
    INACTIVE: { ar: 'غير نشط', en: 'Inactive' },
    MAINTENANCE: { ar: 'صيانة', en: 'Maintenance' },
    PAID: { ar: 'مدفوع', en: 'Paid' },
    PARTIAL: { ar: 'جزئي', en: 'Partial' },
    FAILED: { ar: 'فشل', en: 'Failed' },
    SENT: { ar: 'مرسل', en: 'Sent' },
    DELIVERED_MSG: { ar: 'وصل', en: 'Delivered' },
    READ: { ar: 'مقروء', en: 'Read' },
    NEW: { ar: 'جديد', en: 'New' },
    IN_PROGRESS: { ar: 'قيد التنفيذ', en: 'In Progress' },
    SERVED: { ar: 'مقدم', en: 'Served' },
    VOIDED: { ar: 'ملغي', en: 'Voided' },
    SCHEDULED: { ar: 'مجدول', en: 'Scheduled' },
    COMPLETED: { ar: 'مكتمل', en: 'Completed' },
    PRESENT: { ar: 'حاضر', en: 'Present' },
    LATE: { ar: 'متأخر', en: 'Late' },
    ABSENT: { ar: 'غائب', en: 'Absent' },
    HALF_DAY: { ar: 'نصف يوم', en: 'Half Day' },
  };
  const label = labels[status];
  if (!label) return status;
  return locale === 'ar' ? label.ar : label.en;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function retry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> {
  return fn().catch((err) => {
    if (retries <= 0) throw err;
    return sleep(delay).then(() => retry(fn, retries - 1, delay * 2));
  });
}

export function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function isValidEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function isValidPhone(phone: string): boolean {
  const regex = /^(\+966|0)?5\d{8}$/;
  return regex.test(phone.replace(/\s/g, ''));
}

export function normalizePhone(phone: string): string {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('00966')) cleaned = cleaned.slice(5);
  else if (cleaned.startsWith('966')) cleaned = cleaned.slice(3);
  else if (cleaned.startsWith('0')) cleaned = cleaned.slice(1);
  return `+966${cleaned}`;
}

export function maskPhone(phone: string): string {
  const normalized = normalizePhone(phone);
  if (normalized.length <= 4) return normalized;
  return normalized.slice(0, -4).replace(/\d/g, '*') + normalized.slice(-4);
}

export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (local.length <= 2) return `${local}***@${domain}`;
  return `${local.slice(0, 2)}***${local.slice(-1)}@${domain}`;
}

export function getContrastColor(hexColor: string): string {
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}

export function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getFileExtension(filename: string): string {
  return filename.slice(((filename.lastIndexOf('.') - 1) >>> 0) + 2);
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function isImageFile(file: File): boolean {
  return file.type.startsWith('image/');
}

export function isPdfFile(file: File): boolean {
  return file.type === 'application/pdf';
}

export function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.width, height: img.height });
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export function dataUrlToFile(dataUrl: string, filename: string): File {
  const arr = dataUrl.split(',');
  const mime = arr[0].match(/:(.*?);/)![1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) u8arr[n] = bstr.charCodeAt(n);
  return new File([u8arr], filename, { type: mime });
}

export function compressImage(
  file: File,
  maxWidth: number = 1920,
  maxHeight: number = 1080,
  quality: number = 0.8
): Promise<File> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let { width, height } = img;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }
      if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(new File([blob], file.name, { type: file.type, lastModified: Date.now() }));
          } else {
            reject(new Error('Compression failed'));
          }
        },
        file.type,
        quality
      );
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
  return undefined;
}

export function setCookie(name: string, value: string, days: number = 7): void {
  if (typeof document === 'undefined') return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export function deleteCookie(name: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

export function getLocalStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setLocalStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore write errors
  }
}

export function removeLocalStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

export function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text).then(
      () => true,
      () => false
    );
  }
  // Fallback
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return Promise.resolve(true);
  } catch {
    document.body.removeChild(textarea);
    return Promise.resolve(false);
  }
}

export function downloadFile(data: BlobPart, filename: string, type: string = 'text/plain'): void {
  const blob = new Blob([data], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function printElement(elementId: string): void {
  const element = document.getElementById(elementId);
  if (!element) return;

  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  printWindow.document.write(`
    <html dir="rtl">
      <head>
        <title>طباعة</title>
        <style>
          body { font-family: 'IBM Plex Sans Arabic', sans-serif; direction: rtl; }
          @media print { .no-print { display: none !important; } }
        </style>
      </head>
      <body>${element.innerHTML}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  printWindow.close();
}

export const ARABIC_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];

export const ARABIC_DAYS = [
  'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'
];

export function getArabicMonth(month: number): string {
  return ARABIC_MONTHS[month];
}

export function getArabicDay(day: number): string {
  return ARABIC_DAYS[day];
}

export function hijriToGregorian(hijriDate: string): Date {
  // Simplified - in production use a proper library like hijri-converter
  return new Date(hijriDate);
}

export function gregorianToHijri(date: Date): string {
  // Simplified - in production use a proper library
  return date.toLocaleDateString('ar-SA-u-ca-islamic', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/authStore';
import { useNotificationsStore } from '@/store/notificationsStore';
import {
  Bell,
  Moon,
  Sun,
  Settings,
  LogOut,
  User,
  Building2,
  HelpCircle,
  Shield,
  Globe,
  Smartphone,
  ChevronDown,
} from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { unreadCount, markAsRead } = useNotificationsStore();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const pageTitles: Record<string, string> = {
    '/dashboard': 'لوحة التحكم',
    '/pos': 'نقطة البيع',
    '/kitchen': 'شاشة المطبخ',
    '/inventory': 'المخزون',
    '/delivery': 'التوصيل',
    '/whatsapp': 'واتساب',
    '/reservations': 'الحجوزات',
    '/analytics': 'التقارير والتحليلات',
    '/customers': 'العملاء',
    '/staff': 'الموظفين',
    '/branches': 'الفروع',
    '/settings': 'الإعدادات',
  };

  const currentTitle = Object.entries(pageTitles).find(([path]) => pathname.startsWith(path))?.[1] || 'Foodizone';

  const notificationItems: DropdownItem[] = [
    { label: 'طلب جديد', value: 'order-new', icon: <Bell className="size-4" /> },
    { label: 'مخزون منخفض', value: 'low-stock', icon: <Shield className="size-4" /> },
    { label: 'حجز جديد', value: 'reservation-new', icon: <Globe className="size-4" /> },
  ];

  const userMenuItems: DropdownItem[] = [
    { label: 'الملف الشخصي', value: 'profile', icon: <User className="size-4" /> },
    { label: 'الإعدادات', value: 'settings', icon: <Settings className="size-4" /> },
    { label: 'إدارة الفروع', value: 'branches', icon: <Building2 className="size-4" /> },
    { label: 'المساعدة', value: 'help', icon: <HelpCircle className="size-4" /> },
    { label: 'الأمان', value: 'security', icon: <Shield className="size-4" /> },
    { divider: true },
    { label: 'تسجيل الخروج', value: 'logout', icon: <LogOut className="size-4" />, danger: true },
  ];

  const handleUserSelect = (value: string) => {
    setUserMenuOpen(false);
    if (value === 'logout') logout();
    else if (value === 'profile') window.location.href = '/settings/profile';
    else if (value === 'settings') window.location.href = '/settings';
    else if (value === 'branches') window.location.href = '/branches';
    else if (value === 'help') window.location.href = '/settings/help';
    else if (value === 'security') window.location.href = '/settings/security';
  };

  const isDark = document.documentElement.classList.contains('dark');

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        {/* Page Title */}
        <div className="hidden lg:block">
          <h1 className="text-xl font-bold text-ink">{currentTitle}</h1>
        </div>

        {/* Search */}
        <div className="hidden md:block flex-1 max-w-md mx-8">
          <div className="relative">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 px-4 h-11 text-slate-500 hover:bg-slate-100"
              onClick={() => {}}
            >
              <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>ابحث عن طلبات، منتجات، عملاء...</span>
            </Button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => document.documentElement.classList.toggle('dark')}
            aria-label={isDark ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}
          >
            {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </Button>

          {/* Notifications */}
          <Dropdown
            trigger={
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                aria-label={`الإشعارات${unreadCount > 0 ? `، ${unreadCount} جديد` : ''}`}
                className="relative"
              >
                <Bell className="size-5 text-slate-600" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -end-1 size-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Button>
            }
            items={notificationItems}
            onSelect={(val) => {
              setNotificationsOpen(false);
              if (val === 'order-new') window.location.href = '/pos';
              else if (val === 'low-stock') window.location.href = '/inventory?filter=low-stock';
              else if (val === 'reservation-new') window.location.href = '/reservations';
            }}
            align="end"
          />

          {/* User Menu */}
          <Dropdown
            trigger={
              <Button
                variant="ghost"
                className="h-11 gap-2 px-3"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-label="قائمة المستخدم"
              >
                <Avatar
                  src={user?.avatar}
                  name={user?.name}
                  size="sm"
                  status="online"
                />
                <span className="hidden sm:block font-medium text-sm text-ink">{user?.name}</span>
                <ChevronDown className="size-4 text-slate-400" />
              </Button>
            }
            items={userMenuItems}
            onSelect={handleUserSelect}
            align="end"
          />
        </div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-2 border-t border-slate-100">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-lg font-bold text-ink">{currentTitle}</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="الإشعارات">
              <Bell className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="القائمة">
              <Avatar src={user?.avatar} name={user?.name} size="sm" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
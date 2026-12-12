'use client';

import { useState, Fragment } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import {
  LayoutDashboard,
  ShoppingCart,
  Utensils,
  Package,
  Truck,
  MessageCircle,
  Calendar,
  BarChart3,
  Users,
  Settings,
  ChefHat,
  CreditCard,
  Wallet,
  Bell,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Building2,
  Store,
  HelpCircle,
  Shield,
  Globe,
  Smartphone,
  Zap,
  Database,
  Moon,
  Sun,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const navigation = [
  { name: 'لوحة التحكم', href: '/dashboard', icon: LayoutDashboard },
  { name: 'نقطة البيع', href: '/pos', icon: ShoppingCart },
  { name: 'شاشة المطبخ', href: '/kitchen', icon: ChefHat },
  { name: 'المخزون', href: '/inventory', icon: Package },
  { name: 'التوصيل', href: '/delivery', icon: Truck },
  { name: 'واتساب', href: '/whatsapp', icon: MessageCircle },
  { name: 'الحجوزات', href: '/reservations', icon: Calendar },
  { name: 'التقارير', href: '/analytics', icon: BarChart3 },
];

const adminNavigation = [
  { name: 'العملاء', href: '/customers', icon: Users },
  { name: 'الموظفين', href: '/staff', icon: Users },
  { name: 'الفروع', href: '/branches', icon: Building2 },
  { name: 'الإعدادات', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (item: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  };

  const isAdmin = user?.role === 'OWNER' || user?.role === 'ADMIN';

  return (
    <Fragment>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 start-0 z-50 bg-white border-end border-slate-200 transition-all duration-300 ease-in-out flex flex-col',
          collapsed ? 'w-20' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        aria-label="القائمة الجانبية"
      >
        {/* Logo */}
        <div className={cn('flex items-center justify-between h-16 px-4 border-b border-slate-100', collapsed && 'justify-center')}>
          <Link href="/dashboard" className="flex items-center gap-3" aria-label="الذهاب للوحة التحكم">
            <div className="flex items-center justify-center size-10 rounded-xl bg-brand-500">
              <Utensils className="size-5 text-white" aria-hidden="true" />
            </div>
            {!collapsed && (
              <span className="font-bold text-xl text-ink">Foodizone</span>
            )}
          </Link>
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              aria-label={collapsed ? 'توسيع القائمة' : 'طي القائمة'}
              className="text-slate-400 hover:text-slate-600"
            >
              <ChevronRight className={cn('size-5', collapsed && 'rotate-180')} />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="التنقل الرئيسي">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  collapsed && 'justify-center'
                )}
                aria-current={isActive ? 'page' : undefined}
                title={collapsed ? item.name : undefined}
              >
                <Icon className="size-5 flex-shrink-0" aria-hidden="true" />
                {!collapsed && <span className="font-medium">{item.name}</span>}
              </Link>
            );
          })}

          {/* Admin Section */}
          {isAdmin && (
            <Fragment>
              <div className={cn('pt-4 mt-4 border-t border-slate-100', collapsed && 'hidden')}>
                <h3 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  الإدارة
                </h3>
              </div>
              {adminNavigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors',
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                      collapsed && 'justify-center'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                    title={collapsed ? item.name : undefined}
                  >
                    <Icon className="size-5 flex-shrink-0" aria-hidden="true" />
                    {!collapsed && <span className="font-medium">{item.name}</span>}
                  </Link>
                );
              })}
            </Fragment>
          )}
        </nav>

        {/* Bottom Section */}
        <div className={cn('p-3 border-t border-slate-100', collapsed && 'hidden')}>
          {/* Theme Toggle */}
          <Button
            variant="outline"
            className="w-full justify-start gap-3"
            onClick={() => document.documentElement.classList.toggle('dark')}
            aria-label="تبديل الوضع الداكن"
          >
            <Moon className="size-5" aria-hidden="true" />
            <span className="font-medium">المظهر</span>
          </Button>
        </div>

        {/* User Profile */}
        <div className={cn('px-3 pb-4', collapsed && 'hidden')}>
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50">
            <Avatar
              src={user?.avatar}
              name={user?.name}
              size="md"
              status="online"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-ink truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => logout()}
              aria-label="تسجيل الخروج"
              className="text-slate-400 hover:text-red-500"
            >
              <LogOut className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Collapsed User */}
        {collapsed && (
          <div className="absolute bottom-0 start-0 end-0 p-3 border-t border-slate-100 bg-white">
            <div className="flex items-center justify-center">
              <Avatar
                src={user?.avatar}
                name={user?.name}
                size="md"
                status="online"
              />
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed bottom-4 start-4 z-40 lg:hidden rounded-full shadow-lg bg-white"
        onClick={() => setMobileOpen(true)}
        aria-label="فتح القائمة"
      >
        <Menu className="size-6" aria-hidden="true" />
      </Button>
    </Fragment>
  );
}
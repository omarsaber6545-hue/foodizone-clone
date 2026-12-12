'use client';

import { ReactNode, useEffect } from 'react';
import Link from 'next/link';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: ReactNode;
  className?: string;
}

export function DashboardLayout({ children, className }: DashboardLayoutProps) {
  useEffect(() => {
    // Initialize theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <div className={cn('min-h-dvh bg-slate-50', className)} dir="rtl">
      <Sidebar />
      <div className="lg:ml-64 flex flex-col min-h-dvh transition-all duration-300">
        <Header />
        <main className="flex-1 p-4 lg:p-6">
          <div className="mx-auto max-w-screen-2xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[378px]">{children}</div>
    </div>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="Foodizone - الصفحة الرئيسية">
            <img alt="Foodizone" width="120" height="24" className="h-6 w-auto" src="/logo.png" />
          </Link>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Link href="/login" className="rounded-lg px-2.5 py-2 text-slate-600 hover:bg-slate-100">
              تسجيل الدخول
            </Link>
            <Link href="/signup" className="hidden rounded-lg bg-ink px-4 py-2 text-white hover:opacity-90 sm:inline-block">
              ابدأ تجربتك المجانية
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-sm text-slate-500 sm:flex-row sm:justify-between sm:px-6">
          <span>© 2026 Foodizone</span>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <Link className="hover:text-slate-800 hover:underline" href="/privacy">سياسة الخصوصية</Link>
            <Link className="hover:text-slate-800 hover:underline" href="/terms">شروط الاستخدام</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
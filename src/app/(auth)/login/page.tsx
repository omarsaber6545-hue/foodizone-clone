'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, AtSign, KeyRound, Sparkles, Stars, ChevronDown, Circle, Rect, Path } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Demo credentials: demo@foodizone.com / demo123456
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      if (email === 'demo@foodizone.com' && password === 'demo123456') {
        login({
          id: 'demo-user',
          email: 'demo@foodizone.com',
          name: 'مستخدم تجريبي',
          role: 'OWNER',
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }, 'demo-access-token');
        
        router.push('/dashboard');
        router.refresh();
      } else {
        setError('بيانات الدخول غير صحيحة. جرب: demo@foodizone.com / demo123456');
      }
    } catch {
      setError('حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#fbfcfe] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-[378px]">
        <div className="mb-10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Foodizone - الصفحة الرئيسية">
            <div className="flex items-center justify-center size-10 rounded-xl bg-brand-500">
              <svg className="size-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="font-bold text-xl text-ink">Foodizone</span>
          </Link>
          <div className="relative">
            <Button variant="ghost" size="icon" onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')} aria-label="اللغة">
              {language === 'ar' ? (
                <svg viewBox="0 0 60 60" className="size-6 rounded-full" aria-hidden="true">
                  <circle cx="30" cy="30" r="30" fill="#006c35" />
                  <rect x="14" y="36" width="32" height="2.5" rx="1" fill="#fff" />
                  <path d="M17 25c4-3 9 2 13-1s9 2 13-1" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 60 60" className="size-6 rounded-full" aria-hidden="true">
                  <circle cx="30" cy="30" r="30" fill="#002b5c" />
                  <rect x="14" y="36" width="32" height="2.5" rx="1" fill="#fff" />
                  <rect x="14" y="22" width="32" height="2.5" rx="1" fill="#fff" />
                  <path d="M30 10v40" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              )}
            </Button>
          </div>
        </div>

        <h1 className="mb-10 text-[34px] font-bold leading-tight tracking-tight">
          {language === 'ar' ? 'أهلًا، مرحبًا بعودتك!' : 'Welcome back!'}
        </h1>

        {error && (
          <Alert variant="danger" className="mb-6" title={language === 'ar' ? 'خطأ في تسجيل الدخول' : 'Login Error'}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email" className="block text-sm font-medium text-slate-500">
            {language === 'ar' ? 'اسم المستخدم' : 'Username'}
          </label>
          <div className="relative mt-2">
            <AtSign className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <Input
              id="email"
              type="email"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              dir="auto"
              autoComplete="username"
              required
              placeholder={language === 'ar' ? 'اسم المستخدم أو البريد' : 'Username or email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[60px] ps-11"
              disabled={isLoading}
            />
          </div>

          <label htmlFor="pw" className="mt-6 block text-sm font-medium text-slate-500">
            {language === 'ar' ? 'كلمة المرور' : 'Password'}
          </label>
          <p className="text-xs text-slate-500">
            {language === 'ar' ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' : 'Password must be at least 8 characters'}
          </p>
          <div className="relative mt-2">
            <KeyRound className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <Input
              id="pw"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              minLength={8}
              placeholder={language === 'ar' ? 'كلمة المرور' : 'Password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[60px] ps-11 pe-12"
              disabled={isLoading}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute end-3 top-1/2 -translate-y-1/2"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? (language === 'ar' ? 'إخفاء كلمة المرور' : 'Hide password') : (language === 'ar' ? 'إظهار كلمة المرور' : 'Show password')}
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="size-5" aria-hidden="true" />
              ) : (
                <Eye className="size-5" aria-hidden="true" />
              )}
            </Button>
          </div>

          <div className="mt-2 text-end">
            <Link href="/forgot-password" className="text-sm font-medium text-brand-500 hover:text-brand-600">
              {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
            </Link>
          </div>

          <Button
            type="button"
            variant="ghost"
            className="mt-1 w-full justify-center text-sm font-medium text-slate-500 hover:text-ink"
            disabled={isLoading}
          >
            {language === 'ar' ? 'داخل على مطعم مشترك؟' : 'Join a shared restaurant?'}
          </Button>

          <Button
            type="submit"
            className="mt-10 h-[60px] w-full text-[15px] uppercase tracking-wide"
            disabled={isLoading}
            loading={isLoading}
          >
            <Lock className="size-4 shrink-0" aria-hidden="true" />
            {language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
          </Button>
        </form>

        <Link href="/signup" className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-100">
          <Stars className="size-4" aria-hidden="true" />
          {language === 'ar' ? 'مطعم جديد؟ جرّب 14 يوم مجانًا' : 'New restaurant? Try 14 days free'}
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-8">
          <Link className="hover:text-slate-800 hover:underline" href="/privacy">{language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}</Link>
          <Link className="hover:text-slate-800 hover:underline" href="/terms">{language === 'ar' ? 'شروط الاستخدام' : 'Terms of Service'}</Link>
        </nav>
      </div>

      {/* Illustration Panel - Hidden on mobile */}
      <div className="relative hidden lg:flex flex-1 items-center justify-center overflow-hidden" aria-hidden="true" dir="ltr" style={{ background: 'linear-gradient(225deg, rgb(72, 203, 116) 0%, rgb(44, 125, 82) 38%, rgb(22, 58, 53) 70%, rgb(15, 26, 43) 100%)' }}>
        <div className="relative w-[560px] h-[360px] scale-[.9] xl:scale-100">
          {/* POS Screen */}
          <div className="absolute left-[105px] top-[40px] w-[400px] h-[250px] rounded-t-lg bg-[#121a2e] border-[6px] border-b-0 border-[#e9edf2] overflow-hidden">
            <div className="flex gap-1.5 p-3">
              <div className="size-2 rounded-full bg-red-500" aria-hidden="true"></div>
              <div className="size-2 rounded-full bg-amber-400" aria-hidden="true"></div>
              <div className="size-2 rounded-full bg-green-500" aria-hidden="true"></div>
            </div>
            <div className="absolute -right-10 top-0 h-full w-1/2 skew-x-12 bg-white/[.03]" aria-hidden="true"></div>
          </div>
          {/* Receipt Printer */}
          <div className="absolute left-[105px] top-[290px] w-[400px] h-[42px] rounded-b-lg bg-[#f1f4f7] flex items-center justify-center">
            <div className="size-4 rounded-full bg-[#121a2e]" aria-hidden="true"></div>
          </div>
          {/* Cash Drawer */}
          <div className="absolute left-[255px] top-[332px] w-[100px] h-[52px] bg-gradient-to-b from-[#dfe4ea] to-[#f4f6f8]" aria-hidden="true"></div>
          <div className="absolute left-[225px] top-[384px] w-[160px] h-[10px] rounded bg-[#f4f6f8]" aria-hidden="true"></div>
          {/* Order Cards */}
          <div className="absolute rounded-md bg-white px-3 py-2 shadow-lg shadow-black/10 text-[11px] font-semibold text-ink flex items-center gap-3 whitespace-nowrap left-0 top-[95px]">
            New Order
            <span className="rounded px-1.5 py-0.5 text-[8px] font-bold bg-amber-100 text-amber-600">Ready For Delivery</span>
            <span>60.00 SAR</span>
          </div>
          <div className="absolute rounded-md bg-white px-3 py-2 shadow-lg shadow-black/10 text-[11px] font-semibold text-ink flex items-center gap-3 whitespace-nowrap left-[45px] top-[133px]">
            Order 1
            <span className="rounded px-1.5 py-0.5 text-[8px] font-bold bg-orange-100 text-orange-500">Preparing</span>
            <span>35.00 SAR</span>
          </div>
          <div className="absolute rounded-md bg-white px-3 py-2 shadow-lg shadow-black/10 text-[11px] font-semibold text-ink flex items-center gap-3 whitespace-nowrap left-[10px] top-[170px]">
            Order 2
            <span className="rounded px-1.5 py-0.5 text-[8px] font-bold bg-green-100 text-green-600">Delivered</span>
            <span>28.00 SAR</span>
          </div>
          {/* Receipt Detail */}
          <div className="absolute right-[-40px] top-0 w-[175px] rounded-md bg-white p-3 text-[9px] text-ink shadow-xl">
            <div className="flex items-center justify-between text-[11px] font-bold">
              Order #4135
              <span className="rounded px-1.5 py-0.5 text-[8px] font-bold bg-amber-100 text-amber-600">Ready For Delivery</span>
            </div>
            <div className="mt-3 flex justify-between">
              <span><b>2</b>&nbsp; 🍔 Cheeseburger</span>
              <span>45.00 SAR</span>
            </div>
            <div className="ms-4 mt-1 text-slate-500">Extra:<br />*Cheese 1x - 5 SAR</div>
            <div className="mt-3 flex justify-between">
              <span><b>1</b>&nbsp; 🍊 Orange Juice</span>
              <span>20.00 SAR</span>
            </div>
            <div className="my-2.5 border-t border-slate-200"></div>
            <div className="flex justify-between text-slate-500">
              <span>Taxes</span>
              <span>10.00 SAR</span>
            </div>
            <div className="mt-1 flex justify-between font-bold">
              <span>Total <span className="rounded bg-slate-100 px-1 font-normal text-slate-500">Card</span></span>
              <span>75.00 SAR</span>
            </div>
          </div>
          {/* Illustrations */}
          <svg className="absolute left-[190px] top-[-10px] w-16 text-white" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
            <path d="M14 30 34 10l20 20-20 20z" />
            <path d="M20 24 6 10M26 18 14 4M32 26a5 5 0 1 0 7 7" />
          </svg>
          <svg className="absolute left-[78px] top-[200px] w-14 text-white/90" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
            <path d="M10 34c0-12 10-20 22-20s22 8 22 20H10zM8 40h48M12 46c0 6 8 8 20 8s20-2 20-8" />
          </svg>
          <svg className="absolute left-[400px] top-[275px] w-12 text-white/90" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
            <path d="M8 56 32 8l24 48zM22 40h0M34 30h0M36 46h0" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
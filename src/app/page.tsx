'use client';

import Link from 'next/link';
import { ArrowLeft, Store, ShieldCheck, ChefHat, Boxes, BarChart3, Bike, Globe, MessageCircle, CalendarClock, Sparkles, Star, Check } from 'lucide-react';

const features = [
  {
    icon: ReceiptIcon,
    title: 'نقطة بيع سريعة',
    description: 'طلبات صالة وسفري وتوصيل، خصومات وكوبونات، دفع نقدي وشبكة ومدى، وورديات بعدّ الدرج.',
  },
  {
    icon: ShieldCheck,
    title: 'فواتير متوافقة مع الزكاة',
    description: 'فاتورة ضريبية مبسطة برمز QR، وأدوات الربط مع منصة «فاتورة» للمرحلة الثانية.',
  },
  {
    icon: ChefHat,
    title: 'شاشة المطبخ',
    description: 'كل طلب يصل للمطبخ فورًا مرتبًا حسب الوقت، مع تنبيه صوتي وحالة التحضير.',
  },
  {
    icon: Boxes,
    title: 'مخزون ووصفات',
    description: 'كل بيع يخصم وصفته من المخزون، مع تنبيه النقص وأوامر شراء تلقائية وتكلفة كل صنف.',
  },
  {
    icon: BarChart3,
    title: 'تقارير لحظية',
    description: 'المبيعات حسب الفرع والقناة والساعة، هندسة المنيو، وملخص صباحي يصلك على الواتساب.',
  },
  {
    icon: Bike,
    title: 'طلبات التوصيل في مكان واحد',
    description: 'استقبل طلبات القنوات المختلفة في شاشة واحدة، مع أسعار خاصة لكل تطبيق.',
  },
  {
    icon: Globe,
    title: 'موقع طلب باسمك',
    description: 'موقع طلب أونلاين بشعارك وألوانك، دفع إلكتروني، مناطق توصيل، وتتبع الطلب — بدون عمولة.',
  },
  {
    icon: MessageCircle,
    title: 'الطلب عبر الواتساب',
    description: 'بوت يفهم طلب العميل بكلامه العادي ويرسله للمطبخ ويحدّثه بحالة الطلب.',
  },
  {
    icon: CalendarClock,
    title: 'حجوزات وقائمة انتظار',
    description: 'صفحة حجز أونلاين، توزيع على الطاولات، تذكيرات، وقائمة انتظار للضيوف بدون حجز.',
  },
];

const steps = [
  { number: 1, title: 'سجّل مطعمك', description: 'دقيقتان: اسم المطعم والباقة، وتبدأ تجربتك فورًا.' },
  { number: 2, title: 'ارفع المنيو', description: 'من ملف إكسل مع الصور، أو أضف الأصناف واحدًا تلو الآخر.' },
  { number: 3, title: 'ابدأ البيع', description: 'افتح الكاشير على أي جهاز أو جوال، وأضف موظفيك وفروعك.' },
];

const faqs = [
  { question: 'هل أحتاج جهاز كاشير خاص؟', answer: 'لا. يعمل النظام على أي جهاز لوحي أو جوال أو كمبيوتر من المتصفح، ويمكن تثبيته كتطبيق.' },
  { question: 'ماذا يحدث إذا انقطع الإنترنت؟', answer: 'الكاشير يستمر في العمل بدون إنترنت، وتتم مزامنة البيانات تلقائيًا عند عودة الاتصال.' },
  { question: 'هل الفواتير متوافقة مع هيئة الزكاة؟', answer: 'نعم، الفواتير ضريبية مبسطة برمز QR متوافقة مع متطلبات هيئة الزكاة والدخل للمرحلة الأولى، مع أدوات الربط للمرحلة الثانية.' },
  { question: 'هل يمكنني إدارة أكثر من فرع أو براند؟', answer: 'نعم، يدعم النظام إدارة فروع متعددة وعلامات تجارية مختلفة من حساب واحد.' },
  { question: 'هل أستطيع الإلغاء؟', answer: 'نعم، يمكن الإلغاء في أي وقت خلال فترة التجربة أو بعدها، بدون رسوم إلغاء.' },
];

function ReceiptIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 17V7"></path>
      <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"></path>
      <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"></path>
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="Foodizone - الصفحة الرئيسية">
            <div className="flex items-center justify-center size-10 rounded-xl bg-brand-500">
              <Store className="size-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-xl text-ink">Foodizone</span>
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

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-24" style={{ background: 'radial-gradient(1200px 500px at 50% -10%, color-mix(in oklch, var(--color-brand-400), white 82%), transparent)' }}>
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-brand-500/20">
            <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true"></span>
            مصمم للمطاعم والمقاهي والمطابخ السحابية في السعودية
          </span>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl">
            شغّل مطعمك كله <span className="text-brand-600">من شاشة واحدة</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            كاشير يعمل حتى بدون إنترنت، فواتير ضريبية برمز QR، مطبخ ومخزون وتقارير لحظية، وطلبات أونلاين وواتساب بدون عمولات التطبيقات.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/signup" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 px-7 py-3 text-base font-bold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 w-full sm:w-auto">
              ابدأ تجربتك المجانية
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/login?demo=1" className="inline-flex min-h-12 w-full items-center justify-center rounded-xl px-6 font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 sm:w-auto">
              جرّب حساب العرض
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-500">14 يومًا مجانًا · بدون بطاقة · إلغاء في أي وقت</p>
          <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-6 lg:grid-cols-4">
            <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-100">
              <dt className="text-xl font-extrabold">14 يومًا</dt>
              <dd className="mt-1 text-sm text-slate-500">تجربة مجانية كاملة</dd>
            </div>
            <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-100">
              <dt className="text-xl font-extrabold">عربي / إنجليزي</dt>
              <dd className="mt-1 text-sm text-slate-500">واجهة كاملة باللغتين</dd>
            </div>
            <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-100">
              <dt className="text-xl font-extrabold">ريال سعودي</dt>
              <dd className="mt-1 text-sm text-slate-500">أسعار وفواتير وضريبة 15%</dd>
            </div>
            <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-100">
              <dt className="text-xl font-extrabold">بدون إنترنت</dt>
              <dd className="mt-1 text-sm text-slate-500">الكاشير يستمر في البيع</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">كل ما يحتاجه مطعمك</h2>
            <p className="mt-4 text-lg text-slate-600">بدل خمسة برامج متفرقة، نظام واحد مترابط من الطلب حتى التقرير.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={index} className="rounded-2xl bg-white p-6 ring-1 ring-slate-100">
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600" aria-hidden="true">
                  <feature.icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-14 text-center text-3xl font-bold sm:text-4xl">ابدأ في ثلاث خطوات</h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-50 text-lg font-bold text-brand-700">
                  {step.number}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link href="/signup" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 px-7 py-3 text-base font-bold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
              ابدأ تجربتك المجانية
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-10 text-center text-3xl font-bold sm:text-4xl">أسئلة شائعة</h2>
          <div className="divide-y divide-slate-200 rounded-2xl ring-1 ring-slate-200">
            {faqs.map((faq, index) => (
              <details key={index} className="group">
                <summary className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-semibold hover:bg-slate-50 list-none cursor-pointer">
                  {faq.question}
                  <span className="text-xl text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true">+</span>
                </summary>
                <p className="px-5 pb-5 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-3xl px-6 py-14 text-center text-white" style={{ background: 'linear-gradient(225deg, rgb(72, 203, 116) 0%, rgb(44, 125, 82) 45%, rgb(22, 58, 53) 100%)' }}>
          <Store className="mx-auto size-10 opacity-90" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">جاهز تبدأ؟</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">افتح حسابك الآن وجرّب كل المزايا 14 يومًا بدون أي التزام.</p>
          <Link href="/signup" className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 font-bold text-brand-700 hover:bg-brand-50">
            ابدأ تجربتك المجانية
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-sm text-slate-500 sm:flex-row sm:justify-between sm:px-6">
          <span>© 2026 Foodizone</span>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <Link className="hover:text-slate-800 hover:underline" href="/privacy">سياسة الخصوصية</Link>
            <Link className="hover:text-slate-800 hover:underline" href="/terms">شروط الاستخدام</Link>
          </nav>
        </div>
      </footer>

      {/* Mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <Link href="/signup" className="block w-full rounded-xl bg-brand-500 py-3.5 text-center font-bold text-white">
          ابدأ تجربتك المجانية
        </Link>
      </div>
    </div>
  );
}
# Foodizone Clone - نظام إدارة مطاعم متكامل

نسخة مطابقة ومحسنة من نظام Foodizone لإدارة المطاعم والمقاهي في السعودية.

## 🚀 المميزات

### الوحدات الأساسية
- **نقطة البيع (POS)** - كاشير سريع يعمل أونلاين/أوفلاين
- **شاشة المطبخ (KDS)** - عرض الطلبات مع تنبيهات صوتية
- **إدارة المخزون والوصفات** - تتبع آلي للمخزون مع أوامر شراء ذكية
- **التوصيل** - إدارة السائقين والتتبع المباشر
- **واتساب بيزنس** - بوت ذكي للطلبات عبر الواتساب
- **الحجوزات** - حجز طاولات أونلاين مع قائمة انتظار
- **التقارير والتحليلات** - لوحات معلومات تفاعلية
- **إدارة العملاء والولاء** - نقاط، شرائح، تواصل
- **إدارة الموظفين** - ورديات، حضور، أداء
- **الفوترة الضريبية (ZATCA)** - متوافقة مع هيئة الزكاة
- **متعدد الفروع** - إدارة مركزية للعلامات التجارية

### التقنيات الحديثة
- **Next.js 15** مع App Router و React 19
- **TypeScript** صارم مع أنواع شاملة
- **Tailwind CSS v4** مع تصميم RTL كامل
- **Zustand** لإدارة الحالة مع Persistence
- **TanStack Query** لإدارة حالة الخادم
- **Prisma ORM** مع PostgreSQL
- **NextAuth.js v5** للمصادقة
- **PWA** مع دعم الأوفلاين الكامل

## 📦 التثبيت والتشغيل

### المتطلبات
- Node.js 20+
- PostgreSQL 15+
- pnpm (مُوصى به) أو npm

### الخطوات

```bash
# استنساخ المشروع
git clone <repo-url>
cd foodizone-clone

# تثبيت التبعيات
pnpm install

# إعداد متغيرات البيئة
cp .env.example .env
# قم بتحرير .env وإضافة قيمك

# إعداد قاعدة البيانات
pnpm db:push
pnpm db:studio  # اختياري: واجهة قاعدة البيانات

# تشغيل خادم التطوير
pnpm dev
```

يفتح التطبيق على `http://localhost:3000`

## 🔐 بيانات الدخول التجريبية

```
البريد: demo@foodizone.com
كلمة المرور: demo123456
```

## 🏗️ هيكل المشروع

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # صفحات المصادقة
│   │   └── login/
│   ├── (dashboard)/       # صفحات لوحة التحكم المحمية
│   │   ├── dashboard/
│   │   ├── pos/
│   │   ├── kitchen/
│   │   ├── inventory/
│   │   ├── delivery/
│   │   ├── whatsapp/
│   │   ├── reservations/
│   │   ├── analytics/
│   │   ├── customers/
│   │   ├── staff/
│   │   ├── branches/
│   │   ├── settings/
│   │   └── zatca/
│   ├── api/               # API Routes
│   ├── layout.tsx         # التخطيط الجذري
│   ├── page.tsx           # الصفحة الرئيسية (Landing)
│   └── globals.css        # الأنماط العامة
├── components/
│   ├── ui/                # مكونات واجهة مستخدم أساسية
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Table.tsx
│   │   ├── Badge.tsx
│   │   ├── Avatar.tsx
│   │   ├── Dropdown.tsx
│   │   ├── Tabs.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Skeleton.tsx
│   │   ├── Progress.tsx
│   │   └── Alert.tsx
│   └── layout/            # مكونات التخطيط
│       ├── Sidebar.tsx
│       ├── Header.tsx
│       └── DashboardLayout.tsx
├── store/                 # Zustand Stores
│   ├── authStore.ts
│   ├── posStore.ts
│   ├── kitchenStore.ts
│   ├── inventoryStore.ts
│   └── notificationsStore.ts
├── lib/
│   ├── utils.ts           # دوال مساعدة
│   └── api.ts             # عميل API
├── types/
│   └── index.ts           # تعريفات TypeScript
├── hooks/                 # Custom Hooks
└── styles/                # أنماط إضافية
```

## 🎨 نظام التصميم

### الألوان
- **العلامة التجارية**: تدرجات الخضر (#48CB74 الرئيسي)
- **الوضع الداكن/الفاتح** مدعوم بالكامل
- **ألوان دلالية**: نجاح (أخضر)، تحذير (برتقالي)، خطر (أحمر)، معلومات (أزرق)

### المكونات
- نظام شبكة متجاوب (Mobile-first)
- مكونات قابلة للوصول (ARIA)
- دعم RTL كامل
- أنيميش سلسة

## 🔌 التكاملات المدعومة

### بوابات الدفع
- مدى (Mada)
- فيزا/ماستركارد
- Apple Pay
- STC Pay
- URPay
- Tabby (تقسيط)
- Tamara (تقسيط)

### الخدمات الخارجية
- **ZATCA** - الفوترة الإلكترونية
- **WhatsApp Business API** - البوت
- **Twilio** - الرسائل النصية
- **Google Maps** - التوصيل
- **Email (SMTP)** - الإشعارات

## 📱 PWA و الأوفلاين

- **Service Worker** للتخزين المؤقت
- **IndexedDB** للبيانات المحلية
- **Background Sync** للمزامنة
- **Install Prompt** للتثبيت كتطبيق
- **Push Notifications** للإشعارات

## 🧪 الاختبار

```bash
# اختبارات الوحدة
pnpm test

# اختبارات E2E
pnpm test:e2e

# فحص الأنواع
pnpm type-check

# Линтинг
pnpm lint
```

## 🚀 النشر

### Vercel (مُوصى به)
```bash
pnpm build
vercel deploy
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

### متغيرات البيئة للإنتاج
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="قيمة_آمنة_طويلة"
NEXTAUTH_URL="https://your-domain.com"
# ... باقي المتغيرات
```

## 📄 الترخيص

هذا المشروع للاستخدام التعليمي والتوضيحي. Foodizone هي علامة تجارية مسجلة لأصحابها الأصليين.

## 🤝 المساهمة

1. Fork المشروع
2. إنشاء فرع للميزة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push للفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📞 الدعم

للاستفسارات التقنية: dev@foodizone.com
للدعم التجاري: sales@foodizone.com

---

**ملاحظة**: هذا نسخة مطورة للتوضيح والتعليم، مبنية على تحليل عام لنظام Foodizone الأصلي.
# دليل المساهمة في Foodizone Clone

شكراً لاهتمامك بالمساهمة في هذا المشروع! هذا الدليل سيساعدك على البدء.

## 🚀 البدء السريع

### المتطلبات
- Node.js 20+ (استخدم `nvm use` لتفعيل النسخة الصحيحة)
- pnpm 9+ (مدير الحزم المفضل)
- PostgreSQL 15+
- Redis 7+

### الإعداد المحلي

```bash
# 1. استنساخ المستودع
git clone https://github.com/your-org/foodizone-clone.git
cd foodizone-clone

# 2. تفعيل نسخة Node.js الصحيحة
nvm use

# 3. تثبيت التبعيات
pnpm install

# 4. إعداد متغيرات البيئة
cp .env.local.example .env.local
# قم بتحرير .env.local وإضافة قيمك

# 5. إعداد قاعدة البيانات
pnpm db:push
pnpm db:seed

# 6. تشغيل خادم التطوير
pnpm dev
```

## 📋 معايير الكود

### TypeScript
- استخدم `strict: true` في tsconfig
- تجنب `any` - استخدم أنواعاً دقيقة
- استخدم `interface` للكائنات و `type` للاتحادات
- أضف JSDoc للدوال العامة والمعقدة

### React
- استخدم Functional Components مع Hooks
- استخدم `React.FC` للمكونات ذات الأطفال
- احتفظ بالحالة محلية قدر الإمكان
- استخدم `React.memo` للتحسين عند الحاجة

### التنسيق
- نستخدم **Prettier** للتنسيق التلقائي
- `pnpm prettier --write .` لتنسيق المشروع كاملاً
- إعدادات Prettier في `.prettierrc`

### الـ Linting
- نستخدم **ESLint** مع قواعد Next.js و TypeScript
- `pnpm lint` لفحص الكود
- `pnpm lint --fix` للإصلاح التلقائي

## 🌿 استراتيجية الفروع

```
main          ← الإنتاج (محمي)
├── develop   ← التطوير (محمي)
├── feature/* ← ميزات جديدة
├── fix/*     ← إصلاحات الأخطاء
├── hotfix/*  ← إصلاحات عاجلة للإنتاج
└── release/* ← إصدارات جديدة
```

### تسمية الفروع
- `feature/add-pos-offline-support`
- `fix/kitchen-ticket-printing`
- `hotfix/zatca-invoice-signing`
- `release/v2.1.0`

## 📝 رسائل Commit

نتبع معيار **Conventional Commits**:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### الأنواع
- `feat`: ميزة جديدة
- `fix`: إصلاح خطأ
- `docs`: تحديث الوثائق
- `style`: تنسيق (لا يؤثر على المنطق)
- `refactor`: إعادة هيكلة الكود
- `perf`: تحسين الأداء
- `test`: إضافة/تعديل الاختبارات
- `chore`: مهام صيانة
- `build`: تغييرات نظام البناء
- `ci`: تغييرات CI/CD

### الأمثلة
```
feat(pos): add offline mode support for cashier
fix(kitchen): resolve ticket printing delay issue
docs(api): update ZATCA integration documentation
refactor(inventory): optimize stock deduction logic
test(pos): add unit tests for discount calculation
chore(deps): update next.js to v15.1.0
```

## 🔍 عملية Pull Request

### قبل فتح PR
1. تأكد من أن جميع الاختبارات تمر: `pnpm test`
2. تأكد من عدم وجود أخطاء Lint: `pnpm lint`
3. تأكد من تنسيق الكود: `pnpm prettier --check .`
4. تأكد من نجاح البناء: `pnpm build`
5. أضف اختبارات للميزات الجديدة
6. حدث الوثائق إن لزم الأمر

### قوالب PR
استخدم قالب PR المناسب:
- 🆕 Feature Template للميزات الجديدة
- 🐛 Bug Fix Template للإصلاحات
- 📚 Documentation Template للوثائق

### مراجعة الكود
- مطلوب موافقة واحدة على الأقل
- جميع فحوصات CI يجب أن تنجح
- لا تدمج PR الخاص بك بنفسك
- احذف الفرع بعد الدمج

## 🧪 الاختبارات

### أنواع الاختبارات
1. **Unit Tests** - للوظائف والمكونات المعزولة (`pnpm test`)
2. **Integration Tests** - للتكامل مع قاعدة البيانات والخدمات (`pnpm test:integration`)
3. **E2E Tests** - لسيناريوهات المستخدم الكاملة (`pnpm test:e2e`)

### تغطية الكود
- الحد الأدنى: 50% للفرع، الدوال، الأسطر، العبارات
- استهدف 80%+ للكود الحرج (الدفع، المخزون، ZATCA)

### كتابة الاختبارات
```typescript
// وحدة اختبار
describe('calculateDiscount', () => {
  it('should calculate percentage discount correctly', () => {
    expect(calculateDiscount(100, 10, 'PERCENTAGE')).toBe(10);
  });
});

// اختبار مكون
render(<ProductCard product={mockProduct} />);
expect(screen.getByText('برجر كلاسيك')).toBeInTheDocument();
```

## 🐛 الإبلاغ عن الأخطاء

استخدم قالب **Bug Report** مع:
- خطوات إعادة الإنتاج
- السلوك المتوقع vs الفعلي
- لقطات شاشة/فيديو
- معلومات البيئة (OS، المتصفح، النسخة)
- سجلات الأخطاء (إن وجدت)

## 💡 طلب الميزات

استخدم قالب **Feature Request** مع:
- وصف واضح للميزة
- حالات الاستخدام
- البدائل المقترحة
- تأثير على المستخدمين الحاليين

## 🏷️ الإصدارات (Releases)

### الترقيم الدلالي (SemVer)
- `MAJOR`: تغييرات كاسرة (Breaking Changes)
- `MINOR`: ميزات جديدة متوافقة مع النسخة السابقة
- `PATCH`: إصلاحات أخطاء متوافقة

### عملية الإصدار
1. إنشاء فرع `release/vX.Y.Z`
2. تحديث `CHANGELOG.md`
3. تحديث رقم الإصدار في `package.json`
3. فتح PR إلى `main`
4. بعد الدمج، إنشاء Git Tag
5. GitHub Actions سينشئ Release تلقائياً

## 🔐 الأمان

### الإبلاغ عن الثغرات
**لا تفتح Issue عام** للثغرات الأمنية.
أرسل بريداً إلكترونياً إلى: security@foodizone.com

### أفضل الممارسات
- لا تضع أسراراً في الكود
- استخدم متغيرات البيئة
- حدث التبعيات بانتظام
- استخدم `pnpm audit` لفحص الثغرات

## 📚 الموارد المفيدة

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [TanStack Query](https://tanstack.com/query/latest)
- [ZATCA Developer Portal](https://zatca.gov.sa/en/e-invoicing/developer-portal)

## ❓ تحتاج مساعدة؟

- افتح **Discussion** للأسئلة العامة
- راجع **Issues** الموجودة قبل فتح جديد
- تواصل مع الفريق: dev@foodizone.com

---

شكراً لمساهمتك في جعل Foodizone أفضل! 🙏
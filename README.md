# EventLive — منصة الفعاليات الحكومية والتعليمية

> حوّل جدول فعاليتك إلى صفحة حية في دقائق  
> **معاينة مستقلة** عن الموقع الرئيسي [EventMe — eventme.live](https://eventme.live/)

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-10-FFCA28?logo=firebase)](https://firebase.google.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss)](https://tailwindcss.com)

---

## 🌐 النشر كصفحة مستقلة (GitHub Pages)

هذا المشروع مُعدّ للنشر **كصفحة منفصلة** عن الموقع الرئيسي [eventme.live](https://eventme.live/)، لمعاينة المزايا والتحسينات دون التأثير على الموقع الحالي.

### الخطوات

1. **إنشاء مستودع جديد على GitHub**
   - اسم المستودع المقترح: `eventlive` (أو أي اسم تريده؛ إن غيّرته عدّل `base` في `vite.config.ts` ليطابق اسم المستودع).

2. **رفع المشروع**
   ```bash
   cd eventlive
   git init
   git add .
   git commit -m "EventLive — معاينة منصة الفعاليات"
   git branch -M main
   git remote add origin https://github.com/<username>/eventlive.git
   git push -u origin main
   ```

3. **تفعيل GitHub Pages**
   - من المستودع: **Settings** → **Pages**
   - تحت **Build and deployment** اختر **Source: GitHub Actions**
   - احفظ. عند أول دفع لـ `main` سيُنفَّذ الـ workflow ويُبنى الموقع.

4. **الرابط بعد النشر**
   - سيكون المعاينة متاحة على:  
     **`https://<username>.github.io/eventlive/`**

5. **(اختياري) ربط نطاق فرعي من موقعك**
   - لو أردت عرض المعاينة على `demo.eventme.live`:
     - في المستودع أنشئ ملفاً اسمه `CNAME` (بدون امتداد) ومحتواه سطر واحد: `demo.eventme.live`
     - في إعدادات DNS للنطاق `eventme.live` أضف سجل CNAME: `demo` → `<username>.github.io`
     - في **Settings → Pages** يمكنك تعيين **Custom domain**: `demo.eventme.live`

> **ملاحظة:** لا تحتاج إلى إعداد Firebase للنشر على GitHub Pages؛ المعاينة تعمل بالبيانات الوهمية تلقائياً.

---

## 🚀 التشغيل السريع

```bash
# 1. استنسخ المشروع
git clone https://github.com/your-org/eventlive.git
cd eventlive

# 2. ثبّت التبعيات
npm install

# 3. انسخ ملف البيئة وعدّله
cp .env.example .env
# افتح .env وأضف بيانات Firebase الخاصة بك

# 4. شغّل بيئة التطوير
npm run dev
```

المنصة ستعمل على `http://localhost:5173`

> **ملاحظة:** بدون بيانات Firebase صحيحة، المنصة ستعمل تلقائياً بالبيانات الوهمية (mock mode).

---

## 🏗️ البنية التقنية

| التقنية | الاستخدام |
|---------|-----------|
| React 18 + TypeScript | إطار العمل الأساسي |
| Vite | بناء وتطوير سريع |
| Tailwind CSS v3 | التنسيق مع CSS Variables |
| React Router v6 | التوجيه |
| Zustand | إدارة الحالة العامة |
| React Query (TanStack) | حالة الخادم والكاش |
| Firebase (Auth + Firestore + Storage) | الخلفية كاملاً |
| Recharts | الرسوم البيانية |
| Framer Motion | الحركات والانتقالات |
| React Hook Form + Zod | النماذج والتحقق |
| jsPDF + html2canvas | توليد PDF |
| qrcode.react | رموز QR |
| canvas-confetti | تأثير الاحتفال |

---

## 📁 هيكل الصفحات

| الصفحة | المسار | الوصف |
|--------|--------|-------|
| الرئيسية | `/` | الصفحة التسويقية |
| استكشاف | `/explore` | بوابة الفعاليات العامة |
| الأسعار | `/pricing` | خطط الاشتراك |
| من نحن | `/about` | قصة المشروع |
| تواصل | `/contact` | نموذج طلب عرض |
| صفحة الفعالية | `/event/:id` | الصفحة الحية (الأهم) |
| تسجيل الدخول | `/login` | مصادقة |
| إنشاء حساب | `/register` | تسجيل الجهات |
| لوحة التحكم | `/dashboard` | ملخص وإدارة |
| فعالياتي | `/dashboard/events` | قائمة الفعاليات |
| فعالية جديدة | `/dashboard/new-event` | معالج الإنشاء |
| التقارير | `/dashboard/reports` | تحليلات الحضور |
| الإعدادات | `/dashboard/settings` | إعدادات الجهة |

---

## 🔧 الإعداد

### Firebase

1. أنشئ مشروعاً على [Firebase Console](https://console.firebase.google.com)
2. فعّل **Authentication** (Email/Password + Google)
3. أنشئ قاعدة بيانات **Firestore** في وضع الإنتاج
4. أنشئ **Storage** bucket
5. انسخ بيانات الاعتماد في `.env`
6. انشر قواعد Firestore:

```bash
firebase deploy --only firestore:rules
```

### Build للإنتاج

```bash
npm run build
# الناتج في dist/
```

---

## 🎨 نظام التصميم

المشروع يستخدم متغيرات CSS مخصصة لنظام الألوان:

```css
--primary:       #1B4F72   /* أزرق ملكي — الثقة والرسمية */
--primary-light: #2980B9   /* أزرق فاتح — التفاعل */
--accent:        #E67E22   /* برتقالي — الجلسة الجارية */
--success:       #27AE60   /* أخضر — الحضور المؤكد */
--live-red:      #E74C3C   /* أحمر — المؤشر الحي */
```

الخطوط: **Cairo** للعربي، **Inter** للإنجليزي

الاتجاه: `dir="rtl"` على كامل الموقع

---

## 📊 البيانات الوهمية

يعمل المشروع بالكامل بدون Firebase باستخدام بيانات واقعية في:
`src/data/mockData.ts`

تشمل:
- ٣ جهات: جامعة القصيم، أمانة القصيم، مستشفى الملك فهد
- ٥ فعاليات (جارية / قادمة / منتهية / مسودة)
- ١١ جلسة بمتحدثين بأسماء عربية حقيقية
- ٢٠٠+ سجل حضور موزّع على مناطق المملكة
- فعالية واحدة "جارية الآن" تُحسب من وقت التشغيل

---

## 📄 الرخصة

© 2024 EventLive — جميع الحقوق محفوظة

للاستفسار: info@eventme.live

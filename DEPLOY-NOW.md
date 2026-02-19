# الحصول على رابط منشور خلال دقائق

## الطريقة الأسرع (بدون سطر أوامر نشر)

### 1) ارفع المشروع إلى GitHub
من مجلد المشروع (المجلد الذي فيه `package.json`):

```bash
git init
git add .
git commit -m "EventLive"
git branch -M main
git remote add origin https://github.com/<اسم_المستخدم>/eventlive.git
git push -u origin main
```

(أنشئ مستودعاً جديداً اسمه `eventlive` من github.com/new إن لم يكن موجوداً.)

### 2) انشر على Vercel واحصل على الرابط فوراً
1. ادخل إلى: **https://vercel.com/new**
2. اختر **Import Git Repository** واختر مستودع **eventlive**
3. اضغط **Deploy** (لا تغيّر الإعدادات)
4. بعد 1–2 دقيقة ستظهر لك صفحة المشروع و**الرابط المنشور** (مثل `eventlive-xxx.vercel.app`)

بهذا تحصل على رابط يعمل مباشرة ويرتبط تلقائياً بـ GitHub لأي تحديث لاحق.

---

## إذا واجهت خطأ `npm Lock compromised`

شغّل ثم أعد المحاولة:

```bash
npm cache clean --force
```

ثم من مجلد المشروع:

```bash
npx vercel --yes
```

(سيفتح المتصفح مرة واحدة لتسجيل الدخول في Vercel إن لم تكن مسجلاً.)

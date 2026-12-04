# لوحة تحكم المينيو (أونلاين / Supabase)

لوحة `/admin` تدير تصنيفات وأصناف وأسعار مطعمي **Le Monde** و**Epic Lounge**.  
الموقع العام يقرأ من قاعدة البيانات عندما تكون مفاتيح Supabase مضبوطة.

## 1) إنشاء مشروع Supabase

1. افتح [supabase.com](https://supabase.com) وأنشئ مشروعاً جديداً.
2. من **Settings → API** انسخ:
   - Project URL
   - `anon` `public` key
   - `service_role` key (سري — للسيرفر والـ seed فقط)

## 2) إعداد البيئة محلياً

```bash
cp .env.example .env.local
```

املأ في `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

على Netlify أضف نفس المتغيرات في **Site configuration → Environment variables**.

## Deploy (رفع أونلاين — Netlify)

1. اربط المستودع في [Netlify](https://app.netlify.com) (الملف `netlify.toml` يضبط البناء وNode 22).
2. أضف المتغيرات الثلاثة:  
   `NEXT_PUBLIC_SUPABASE_URL` · `NEXT_PUBLIC_SUPABASE_ANON_KEY` · `SUPABASE_SERVICE_ROLE_KEY`
3. انشر الموقع، ثم في Supabase → **Authentication → URL Configuration** أضف رابط Netlify إلى Site URL / Redirect URLs.
4. افتح `/admin/login` على الرابط العام وسجّل الدخول بحساب Auth الذي أنشأته في Supabase.

قبل النشر لأول مرة: نفّذ هجرات SQL و`npm run seed:menu` محلياً (الأقسام 3–5 أدناه).

## 3) تشغيل الهجرة SQL

في Supabase: **SQL Editor** → New query.

1. الصق محتوى `supabase/migrations/001_menu.sql` ونفّذه.
2. ثم الصق محتوى `supabase/migrations/002_category_image.sql` ونفّذه  
   (أو نفّذ الاثنين إذا أنشأت الجداول للتو من `001` المحدَّث).

## 4) إنشاء مستخدم الأدمن

في Supabase: **Authentication → Users → Add user**

- أدخل بريداً وكلمة مرور
- فعّل **Auto Confirm User**

هذا الحساب يُستخدم لتسجيل الدخول على `/admin/login`.

## 5) زرع القوائم الحالية

من جذر المشروع:

```bash
npm run seed:menu
```

ينقل محتوى `le-monde.ts` و`epic-lounge.ts` (أسماء، أوصاف، أسعار، صور التصنيفات، الترتيب) إلى قاعدة البيانات.  
آمن لإعادة التشغيل: يستبدل تصنيفات/أصناف كل مطعم.

## 6) الاستخدام

```bash
npm run dev
```

- تسجيل الدخول: http://localhost:3000/admin/login  
- لوحة التحكم: http://localhost:3000/admin  

من اللوحة تستطيع:

- اختيار المطعم
- إضافة / تعديل / حذف التصنيفات
- تعديل صورة التصنيف (مسار مثل `/images/restaurants/...` أو رابط كامل)
- ترتيب التصنيفات والأصناف (أعلى / أسفل)
- إضافة / تعديل / حذف الأصناف والأسعار والأوصاف

التغييرات تظهر على المينيو العام بعد الحفظ مباشرة.

## استكشاف أخطاء شائعة

| المشكلة | الحل |
|---|---|
| رسالة «Supabase غير مُعدّ» | تأكد من `.env.local` وأعد تشغيل `npm run dev` |
| المطعم غير موجود في قاعدة البيانات | شغّل الهجرة ثم `npm run seed:menu` |
| فشل تسجيل الدخول | أنشئ المستخدم من Auth مع Auto Confirm |
| التعديل لا يظهر للزوار | تأكد أن env مضبوطة على بيئة الإنتاج أيضاً |

# LE MONDE × EPIC

موقع قوائم رقمية لمطعمي **Le Monde** و**Epic Lounge** — عربي / إنجليزي.

يعمل حالياً كموقع ثابت من ملفات المحتوى (بدون الحاجة إلى Supabase للزوار). لوحة `/admin` مخفية تلقائياً ما لم تُضف مفاتيح Supabase.

## التشغيل المحلي

```bash
npm install
npm run dev
```

- عربي: http://localhost:3000/ar  
- إنجليزي: http://localhost:3000/en  

## تعديل الأسعار والقوائم

**أونلاين (موصى به):** فعّل Supabase واتبع [`ADMIN.md`](ADMIN.md) ثم استخدم `/admin`.

**بدون قاعدة بيانات (تطوير فقط):**
- لو موند: `src/content/restaurants/le-monde.ts`
- إيبيك: `src/content/restaurants/epic-lounge.ts`

## البناء للإنتاج

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

بعد `npm run build` يصبح الموقع جاهزاً للرفع. شغّله بـ `npm start` على أي استضافة Node.js.

## Deploy checklist (رفع أونلاين — Netlify)

الملف `netlify.toml` جاهز (بناء Next.js + Node 22). محوّل OpenNext يُطبَّق تلقائياً على Netlify.

1. ارفع المشروع إلى GitHub (أو GitLab / Bitbucket).
2. على [app.netlify.com](https://app.netlify.com): **Add new site → Import an existing project** → اختر المستودع.
3. تأكد أن الإعدادات (من `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node:** `22`
4. في **Site configuration → Environment variables** أضف:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. لأول مرة: نفّذ هجرات SQL وأنشئ مستخدم Auth وشغّل `npm run seed:menu` محلياً — التفاصيل في [`ADMIN.md`](ADMIN.md).
6. **Deploy site**، ثم افتح `https://YOUR-SITE.netlify.app/admin/login`.

ملاحظة: `netlify.toml` يضبط `SECRETS_SCAN_OMIT_KEYS` لأن Next يضمّن قيم `NEXT_PUBLIC_*` في مخرجات البناء — هذا متوقع وليست مفاتيح مكتوبة داخل المستودع.

الواجهة العامة: `https://YOUR-SITE.netlify.app/ar`

في Supabase → **Authentication → URL Configuration** أضف نطاق Netlify إلى **Site URL** و**Redirect URLs** (مثل `https://YOUR-SITE.netlify.app/**`).

### أو عبر سطر الأوامر

```bash
npm i -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

## ملاحظات مهمة قبل الرفع

- لا ترفع ملف `.env` أو `.env.local` (موجودة في `.gitignore`).
- صور الوجبات والشعارات داخل `public/images/` تُرفع مع المشروع تلقائياً.
- تأكد أن الأسعار في ملفي المحتوى نهائية قبل الرفع.
- للتحقق محلياً من نسخة الإنتاج: `npm run build` ثم `npm start`.

## إعادة تفعيل لوحة التحكم لاحقاً

انسخ `.env.example` إلى `.env.local` واملأ مفاتيح Supabase، ثم راجع `ADMIN.md`.

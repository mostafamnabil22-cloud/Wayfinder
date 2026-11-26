# Wayfinder على Netlify

## الطريقة 1: سحب وإفلات (أسرع، لكن بدون زر "نشر")
1. app.netlify.com/drop ← اسحب مجلد public.
2. للتعديل: افتح /#admin ← ارسم ← "تصدير JSON" ← سمّي الملف map.json ← استبدله في public/ ← اسحب المجلد تاني (Deploys → Drag and drop).

## الطريقة 2: GitHub + Netlify (فيها زر "نشر الخريطة للزوار")
1. ارفع هذا المجلد كله على مستودع GitHub.
2. Netlify → Add new site → Import from Git ← اختار المستودع (الإعدادات بتتقرا من netlify.toml).
3. قبل أول Deploy: Site configuration → Environment variables → أضف ADMIN_TOKEN بكلمة سر قوية.
4. بعد النشر افتح https://موقعك.netlify.app/#admin ← ارسم ← "نشر" ← أدخل كلمة السر.
بديل بالـ CLI: npm i -g netlify-cli && netlify login && netlify deploy --prod

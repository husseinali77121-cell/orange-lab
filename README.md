# Orange Lab – La Cité Mall branch website

موقع تعريفي بسيط لفرع لاسيتيه مول، مربوط بلوكيشن جوجل ماب.

## النشر على GitHub Pages
1. أنشئ Repository جديد **Public** باسم مثلاً `orange-lab`.
2. ارفع ملف `index.html` (و`README.md`) في الـ root.
3. Settings ← Pages ← Source: **Deploy from a branch** ← Branch: `main` / `/(root)` ← Save.
4. بعد دقيقة أو اتنين الموقع يشتغل على:
   `https://<اسم-حسابك>.github.io/orange-lab/`

## التعديل
كل الإعدادات في أول الـ `<script>` داخل `CONFIG`:
- `phone` و `whatsapp`: الرقم بالصيغة الدولية بدون + (مثال `201001234567`). لو فاضي الزرار بيختفي.
- `hours`: مواعيد كل يوم، و `null` = مغلق.
- `mapsLink`: رابط الاتجاهات.

# HTML WORLD — عالم المواقع الإلكترونية

معرض عربي متجاوب لعرض مشاريع طالبات المرحلة الثانوية. مبني بـ React وTanStack Start وVite، ويعمل دون Backend أو قاعدة بيانات أو تسجيل دخول أو تعليقات داخلية.

## التشغيل محلياً

```bash
bun install
bun run dev
```

## إدارة المحتوى

الملف الرئيسي هو `public/gallery-data.json` ويحتوي على:

- `settings`: اسم المعرض ووصفه ورابط Padlet العام واسم المستودع الافتراضي.
- `classes`: الفصول، صورها، ترتيبها، حالة الظهور وروابط Padlet الخاصة بها.
- `projects`: المشاريع، الفصل المرتبط، الطالبات، الصور، الروابط، التاريخ والتميز.

الأغلفة الحالية رسومات فنية وليست لقطات للمشاريع. استبدلي مسارات الصور عند توفر الصور الفعلية.

### إضافة فصل

أضيفي عنصراً إلى `classes` بمعرف `id` فريد. استخدمي `order` للترتيب و`visible: false` للإخفاء دون حذف.

### إضافة مشروع

أضيفي الصورة إلى `public/images/projects` ثم أضيفي عنصراً إلى `projects`. يجب أن يكون `classId` مطابقاً لمعرف فصل موجود. استخدمي تاريخ الإضافة بصيغة `YYYY-MM-DD`.

### المشاريع المميزة والأحدث

- `featured: true` يضيف المشروع إلى PROJECTS SPOTLIGHT وفلتر المميزة تلقائياً.
- قسم الأحدث يقرأ `date` ولا يحتاج قائمة منفصلة.
- الإحصائيات وأعداد مشاريع الفصول وأسماء الطالبات مشتقة من البيانات.

### Padlet

الأولوية: `project.padletUrl` ثم `class.padletUrl` ثم `settings.padletUrl`. اتركي أي رابط غير متوفر فارغاً `""`. جميع الروابط الخارجية تفتح بأمان في نافذة جديدة.

## الاختبار

```bash
bun run test
bun run lint
```

## GitHub Pages

المستودع الافتراضي المقترح `html-world-new`. لا ينشئ هذا المشروع مستودعاً ولا يغيّر إعدادات GitHub.

1. اربطي المشروع بمستودع من **Project Settings → Git** في Lovable، أو ارفعي الملفات يدوياً إلى فرع `main`.
2. في المستودع افتحي **Settings → Pages** واختاري **Source: GitHub Actions**.
3. ادفعي التعديلات إلى `main` أو شغّلي **Deploy to GitHub Pages** يدوياً من Actions.
4. يقرأ workflow اسم المستودع الفعلي تلقائياً ويضبط Vite `base` إلى `/<repository>/`.
5. تُبنى الواجهة الثابتة داخل `dist/client` مع `404.html` و`.nojekyll`. تستخدم نسخة Pages توجيهاً بالهاش (`#/projects/...`) حتى تعمل الصفحات الداخلية وتحديثها دون خادم.

لاختبار بناء Pages محلياً:

```bash
GITHUB_PAGES=true VITE_GITHUB_PAGES=true VITE_REPO_NAME=html-world-new bun run build:pages
```

عند تغيير اسم المستودع لا حاجة لتعديل workflow؛ يمرر GitHub اسمه الفعلي إلى البناء.

## بنية مختصرة

```text
public/gallery-data.json       بيانات المعرض
public/images/                 أغلفة الفصول والمشاريع
src/lib/gallery.ts             التحقق من JSON وتحميله
src/lib/gallery-utils.ts       البحث والتصفية والإحصائيات وPadlet
src/components/gallery/        البطاقات والمكونات المشتركة
src/routes/                    الصفحات الرئيسية والتفاصيل والدليل
.github/workflows/             النشر على GitHub Pages
```

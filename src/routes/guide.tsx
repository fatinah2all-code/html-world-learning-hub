import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, FileJson, FolderPlus, Github, Image, MessageCircleHeart, Rocket, Star } from "lucide-react";

const classExample = `{
  "id": "first-10",
  "name": "أول ثانوي 10",
  "image": "/images/classes/foundations.png",
  "description": "وصف قصير للفصل",
  "visible": true,
  "order": 9,
  "padletUrl": ""
}`;

const projectExample = `{
  "id": "first-10-g1",
  "classId": "first-10",
  "groupNumber": 1,
  "title": "اسم المشروع",
  "description": "وصف المشروع",
  "image": "/images/projects/my-project.png",
  "students": ["اسم الطالبة الأولى", "اسم الطالبة الثانية"],
  "url": "https://رابط-المشروع-المنشور",
  "padletUrl": "",
  "featured": false,
  "visible": true,
  "date": "2026-12-18"
}`;

const steps = [
  { icon: FolderPlus, title: "إضافة فصل جديد", body: "افتحي public/gallery-data.json، ثم انسخي العنصر التالي داخل قائمة classes بعد آخر فصل، مع وضع فاصلة بين العناصر. اجعلي id مختلفاً عن بقية الفصول، وغيّري order للترتيب، وvisible إلى false إذا أردت إخفاءه مؤقتاً.", code: classExample },
  { icon: FileJson, title: "إضافة مشروع جديد", body: "ضعي صورة المشروع داخل public/images/projects، ثم أضيفي العنصر التالي إلى قائمة projects. يجب أن يطابق classId معرف الفصل الموجود، وأن يكون id المشروع فريداً. أسماء الطالبات توضع داخل students، ورابط العمل المنشور داخل url.", code: projectExample },
  { icon: Star, title: "تحديد مشروع مميز", body: "ابحثي عن المشروع داخل gallery-data.json وغيّري featured من false إلى true. سيظهر تلقائياً في PROJECTS SPOTLIGHT وفي تصفية «المميزة». لإزالة التميز أعيدي القيمة إلى false. لا تنسخي المشروع إلى قائمة أخرى.", code: `"featured": true` },
  { icon: MessageCircleHeart, title: "تغيير روابط Padlet", body: "ضعي رابط اللوحة العامة في settings.padletUrl. لإعطاء فصل لوحة خاصة املئي padletUrl داخل ذلك الفصل، ولمشروع محدد املئي padletUrl داخل المشروع. إذا تُرك رابط المشروع فارغاً يستخدم رابط فصله، ثم الرابط العام. اتركي الحقل فارغاً إذا لم يتوفر رابط؛ لن يفتح الموقع رابطاً وهمياً.", code: `"padletUrl": "https://padlet.com/رابط-لوحتك"` },
  { icon: Image, title: "تغيير الصور", body: "ارفعي الصورة إلى public/images/classes أو public/images/projects، ثم اكتبي مسارها في image. الصور الحالية أغلفة فنية للمعرض وليست لقطات من المشاريع، ويمكن استبدالها متى توفرت الصور الحقيقية. استخدمي صور WebP أو JPG مضغوطة بعرض يقارب 1200 بكسل لتحميل أسرع.", code: `"image": "/images/projects/my-project.webp"` },
  { icon: Rocket, title: "تحديث الموقع وتفعيل GitHub Pages", body: "بعد ربط المشروع بمستودع GitHub، ارفعي التعديلات إلى فرع main. سيشغّل GitHub Actions البناء والنشر تلقائياً. عند أول استخدام افتحي Settings → Pages، واختاري Source: GitHub Actions. بعد نجاح مهمة Deploy to GitHub Pages افتحي رابط الموقع. لا يعني ربط المستودع أن Pages فُعّل تلقائياً.", code: "git add .\ngit commit -m \"تحديث مشاريع المعرض\"\ngit push origin main" },
];

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "دليل تحديث المعرض | HTML WORLD" },
      { name: "description", content: "تعلّمي إضافة فصل أو مشروع، تمييز عمل، تعديل الصور وروابط Padlet، ونشر التحديثات على GitHub Pages." },
      { property: "og:title", content: "دليل إدارة HTML WORLD" },
      { property: "og:description", content: "خطوات مبسطة لتحديث محتوى المعرض ونشره دون تعديل التصميم." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <div className="container-shell py-16 sm:py-24">
      <div className="max-w-3xl">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-secondary" dir="ltr">CONTENT GUIDE</p>
        <h1 className="mt-4 text-4xl font-black sm:text-5xl">حدّثي معرضك بخطوات بسيطة</h1>
        <p className="mt-5 text-lg leading-9 text-muted-foreground">كل المحتوى موجود في ملف واحد: <code className="rounded-lg bg-accent px-2 py-1 font-display text-sm text-primary" dir="ltr">public/gallery-data.json</code>. عدّلي البيانات فقط؛ الصفحات والعدادات والبحث والأقسام تتحدث تلقائياً.</p>
      </div>
      <div className="mt-12 grid gap-6">
        {steps.map((step, index) => (
          <section key={step.title} className="grid gap-6 rounded-3xl border border-border/70 bg-card p-6 shadow-soft sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-primary"><step.icon className="size-5" aria-hidden="true" /></span>
                <span className="font-display text-sm font-bold text-secondary" dir="ltr">STEP {String(index + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="mt-5 text-2xl font-extrabold">{step.title}</h2>
              <p className="mt-4 leading-8 text-muted-foreground">{step.body}</p>
            </div>
            <pre dir="ltr" className="max-w-full overflow-x-auto rounded-2xl bg-primary-deep p-5 text-left text-xs leading-6 text-primary-foreground/85 sm:text-sm"><code>{step.code}</code></pre>
          </section>
        ))}
      </div>
      <section className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent p-7 sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-extrabold text-primary"><Github className="size-7" aria-hidden="true" /> المستودع المقترح: html-world-new</h2>
          <p className="mt-3 leading-7 text-muted-foreground">لم يُنشأ أو يُربط أي مستودع تلقائياً. الربط يتم من إعدادات Git في Lovable وبموافقتك.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="https://github.com/fatinah2all-code" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground">حساب GitHub <ExternalLink className="size-4" aria-hidden="true" /></a>
          <Link to="/projects" search={{ q: "", classId: "all", filter: "all" }} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-card px-5 font-bold text-primary">العودة للمعرض <ArrowLeft className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}

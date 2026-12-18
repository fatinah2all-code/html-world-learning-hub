import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, CalendarDays, ExternalLink, FolderOpen, MessageCircleHeart, Star, Users } from "lucide-react";
import { galleryQueryOptions } from "@/lib/gallery";
import { formatProjectDate, resolvePadlet } from "@/lib/gallery-utils";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { PadletButton, PadletSetupLink } from "@/components/gallery/PadletButton";
import { ShareButton } from "@/components/gallery/ShareButton";
import { GalleryError, GalleryLoading, MissingContent } from "@/components/gallery/States";

export const Route = createFileRoute("/projects/$projectId")({
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(galleryQueryOptions);
    const project = data.projects.find((item) => item.id === params.projectId && item.visible);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.project.title} | HTML WORLD` : "المشروع غير موجود | HTML WORLD" },
      { name: "description", content: loaderData?.project.description ?? "تعذر العثور على بيانات هذا المشروع." },
      { property: "og:title", content: loaderData ? `${loaderData.project.title} | HTML WORLD` : "المشروع غير موجود | HTML WORLD" },
      { property: "og:description", content: loaderData?.project.description ?? "تعذر العثور على بيانات هذا المشروع." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
    ],
  }),
  component: ProjectDetailPage,
  notFoundComponent: () => <MissingContent type="project" />,
  errorComponent: GalleryError,
  pendingComponent: GalleryLoading,
});

function ProjectDetailPage() {
  const { project } = Route.useLoaderData();
  const { data } = useSuspenseQuery(galleryQueryOptions);
  const classItem = data.classes.find((item) => item.id === project.classId);
  const padlet = resolvePadlet(data, project);

  return (
    <>
      <div className="border-b border-border/60 bg-card">
        <div className="container-shell flex min-h-16 flex-wrap items-center gap-2 py-3 text-sm text-muted-foreground">
          <Link to="/projects" search={{ q: "", classId: "all", filter: "all" }} className="inline-flex items-center gap-2 font-bold text-secondary"><ArrowRight className="size-4" aria-hidden="true" /> جميع المشاريع</Link>
          <span aria-hidden="true">/</span>
          {classItem ? <Link to="/classes/$classId" params={{ classId: classItem.id }} className="hover:text-primary">{classItem.name}</Link> : null}
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{project.title}</span>
        </div>
      </div>
      <article className="container-shell py-12 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-muted shadow-card">
            <GalleryImage src={project.image} alt={`غلاف مشروع ${project.title}`} eager className="aspect-[16/10] size-full object-cover" />
            {project.featured ? <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-xl bg-highlight px-4 py-2 text-sm font-extrabold text-highlight-foreground"><Star className="size-4 fill-current" aria-hidden="true" /> FEATURED PROJECT</span> : null}
          </div>
          <div className="lg:sticky lg:top-28">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-secondary" dir="ltr">PROJECT {String(project.groupNumber).padStart(2, "0")} • {classItem?.name}</p>
            <h1 className="mt-4 text-4xl font-black leading-tight text-foreground sm:text-5xl">{project.title}</h1>
            <p className="mt-6 text-lg leading-9 text-muted-foreground">{project.description}</p>
            <div className="mt-7 grid gap-3 text-sm">
              <div className="flex items-start gap-3 rounded-2xl bg-muted/60 p-4"><Users className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden="true" /><div><span className="block font-extrabold text-foreground">الطالبات المشاركات</span><span className="mt-1 block leading-7 text-muted-foreground">{project.students.length ? project.students.join("، ") : "لم تُضف أسماء المشاركات إلى ملف البيانات بعد."}</span></div></div>
              <div className="flex items-center gap-3 rounded-2xl bg-muted/60 p-4"><CalendarDays className="size-5 shrink-0 text-secondary" aria-hidden="true" /><div><span className="block font-extrabold text-foreground">تاريخ الإضافة</span><span className="mt-1 block text-muted-foreground">{formatProjectDate(project.date)}</span></div></div>
              {classItem ? <Link to="/classes/$classId" params={{ classId: classItem.id }} className="flex items-center gap-3 rounded-2xl bg-muted/60 p-4 transition hover:bg-accent"><FolderOpen className="size-5 shrink-0 text-secondary" aria-hidden="true" /><div><span className="block font-extrabold text-foreground">الفصل</span><span className="mt-1 block text-muted-foreground">{classItem.name}</span></div><ArrowLeft className="mr-auto size-4" aria-hidden="true" /></Link> : null}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              {project.url ? <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-bold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:bg-primary/90">فتح المشروع الأصلي <ExternalLink className="size-4" aria-hidden="true" /></a> : <button type="button" disabled className="min-h-12 rounded-xl border border-dashed border-border px-5 text-sm font-bold text-muted-foreground">رابط المشروع غير مضاف بعد</button>}
              <ShareButton title={project.title} />
            </div>
          </div>
        </div>
        <section className="relative mt-16 overflow-hidden rounded-[2rem] bg-spotlight p-8 text-center text-primary-foreground sm:p-12">
          <MessageCircleHeart className="mx-auto size-9 text-teal-light" aria-hidden="true" />
          <h2 className="mt-5 text-3xl font-extrabold">رأيك يثري الإبداع</h2>
          <p className="mx-auto mt-3 max-w-xl leading-8 text-primary-foreground/65">اتركي كلمة تشجيع أو ملاحظة حول هذا المشروع عبر Padlet. لا توجد تعليقات داخل الموقع.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PadletButton url={padlet.url} />
            {(padlet.scope === "project" || padlet.scope === "class") && data.settings.padletUrl ? <PadletButton url={data.settings.padletUrl} label="الرجوع إلى لوحة المعرض العامة" className="bg-primary-foreground/10 text-primary-foreground ring-1 ring-primary-foreground/20" /> : null}
          </div>
          {!padlet.url ? <div className="text-primary-foreground"><PadletSetupLink /></div> : null}
        </section>
      </article>
    </>
  );
}

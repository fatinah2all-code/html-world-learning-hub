import { Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, ExternalLink, Star, Users } from "lucide-react";
import type { GalleryClass, GalleryProject } from "@/lib/gallery";
import { formatProjectDate } from "@/lib/gallery-utils";
import { GalleryImage } from "./GalleryImage";

export function ProjectCard({ project, classItem }: { project: GalleryProject; classItem: GalleryClass | undefined }) {
  const studentsLabel = project.students.length > 0 ? project.students.join("، ") : "أسماء المشاركات غير مضافة بعد";

  return (
    <article className="project-card flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <GalleryImage src={project.image} alt={`غلاف مشروع ${project.title}`} className="project-image size-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-deep/60 to-transparent" />
        <span className="absolute right-4 top-4 rounded-xl bg-background/90 px-3 py-2 text-xs font-bold text-primary backdrop-blur-md">
          {classItem?.name ?? "مشروع طالبات"}
        </span>
        {project.featured ? (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-xl bg-highlight px-3 py-2 text-xs font-extrabold text-highlight-foreground">
            <Star className="size-3.5 fill-current" aria-hidden="true" />
            مشروع مميز
          </span>
        ) : null}
        <span className="font-display absolute bottom-4 left-4 text-xs font-bold tracking-wider text-primary-foreground" dir="ltr">
          GROUP {String(project.groupNumber).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="size-4 text-secondary" aria-hidden="true" />
          <span>أضيف إلى المعرض في {formatProjectDate(project.date)}</span>
        </div>
        <h3 className="text-xl font-extrabold leading-8 text-foreground">{project.title}</h3>
        <p className="mt-2 line-clamp-1 flex items-start gap-2 text-sm text-muted-foreground" title={studentsLabel}>
          <Users className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden="true" />
          <span className="truncate">{studentsLabel}</span>
        </p>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
        <div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90">
              استعرض المشروع
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <button type="button" disabled className="min-h-11 rounded-xl border border-dashed border-border px-3 text-xs font-bold text-muted-foreground" title="لم يُضف رابط المشروع في ملف البيانات">
              الرابط غير مضاف
            </button>
          )}
          <Link to="/projects/$projectId" params={{ projectId: project.id }} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-bold text-primary transition hover:border-secondary hover:text-secondary">
            شاهدي التفاصيل
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

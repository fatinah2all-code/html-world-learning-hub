import { Link } from "@tanstack/react-router";
import { ArrowLeft, FolderOpen } from "lucide-react";
import type { GalleryClass } from "@/lib/gallery";
import { GalleryImage } from "./GalleryImage";

export function ClassCard({ item, projectCount, index }: { item: GalleryClass; projectCount: number; index: number }) {
  return (
    <article className="project-card group overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft">
      <Link to="/classes/$classId" params={{ classId: item.id }} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          <GalleryImage src={item.image} alt={`غلاف ${item.name}`} className="project-image size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/65 to-transparent" />
          <span className="font-display absolute right-5 top-5 rounded-full border border-primary-foreground/20 bg-primary-deep/40 px-3 py-1.5 text-xs font-bold tracking-wider text-primary-foreground backdrop-blur-md" dir="ltr">
            CLASS {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-xl bg-background/90 px-3 py-2 text-xs font-bold text-primary backdrop-blur-md">
            <FolderOpen className="size-4" aria-hidden="true" />
            {projectCount} {projectCount === 1 ? "مشروع" : "مشاريع"}
          </span>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-extrabold text-foreground">{item.name}</h3>
          <p className="mt-3 min-h-14 text-sm leading-7 text-muted-foreground">{item.description}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-bold text-secondary">
            استكشفي مشاريع الفصل
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

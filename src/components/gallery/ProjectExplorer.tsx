import { Link, useNavigate } from "@tanstack/react-router";
import { Filter, RotateCcw, Search, SearchX, SlidersHorizontal } from "lucide-react";
import type { GalleryData, GalleryProject } from "@/lib/gallery";
import { filterProjects, getVisibleClasses, type ProjectFilter } from "@/lib/gallery-utils";
import { ProjectCard } from "./ProjectCard";

export function ProjectExplorer({
  data,
  routePath,
  search,
  fixedClassId,
}: {
  data: GalleryData;
  routePath: "/projects/" | "/classes/$classId";
  search: { q?: string; classId?: string | undefined; filter?: string };
  fixedClassId?: string;
}) {
  const navigate = useNavigate({ from: routePath });
  const query = search.q ?? "";
  const selectedClass = fixedClassId ?? search.classId ?? "all";
  const requestedFilter = search.filter ?? "all";
  const filter: ProjectFilter = requestedFilter === "featured" || requestedFilter === "latest" ? requestedFilter : "all";
  const projects = filterProjects(data, { query, classId: selectedClass, filter });
  const classes = getVisibleClasses(data);
  const classMap = new Map(data.classes.map((item) => [item.id, item]));

  function update(values: { q?: string; classId?: string; filter?: ProjectFilter }) {
    navigate({
      to: ".",
      replace: true,
      search: (previous) => ({ ...previous, ...values }),
    });
  }

  function reset() {
    navigate({ to: ".", replace: true, search: { q: "", classId: fixedClassId ?? "all", filter: "all" } });
  }

  return (
    <div>
      <div className="rounded-3xl border border-border/70 bg-card p-4 shadow-soft sm:p-6">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
          <label className="relative block">
            <span className="sr-only">ابحثي باسم المشروع أو الطالبة أو الفصل</span>
            <Search className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => update({ q: event.target.value })}
              placeholder="ابحثي باسم المشروع أو الطالبة أو الفصل..."
              className="min-h-13 w-full rounded-2xl border border-input bg-background pr-12 pl-4 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-secondary"
            />
          </label>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none" aria-label="تصفية المشاريع">
            {([
              ["all", "الكل"],
              ["featured", "المميزة"],
              ["latest", "الأحدث"],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => update({ filter: value })}
                className={`min-h-12 shrink-0 rounded-xl px-5 text-sm font-bold transition ${filter === value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent hover:text-primary"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {!fixedClassId ? (
          <label className="mt-4 flex min-h-12 items-center gap-3 rounded-2xl border border-input bg-background px-4 sm:max-w-xs">
            <Filter className="size-4 shrink-0 text-secondary" aria-hidden="true" />
            <span className="shrink-0 text-sm font-bold">الفصل</span>
            <select value={selectedClass} onChange={(event) => update({ classId: event.target.value })} className="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground">
              <option value="all">جميع الفصول</option>
              {classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
        ) : null}
      </div>

      <div className="my-7 flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground" aria-live="polite">
          <SlidersHorizontal className="size-4 text-secondary" aria-hidden="true" />
          {projects.length.toLocaleString("ar-SA")} {projects.length === 1 ? "نتيجة" : "نتائج"} في المعرض
        </p>
        {query || filter !== "all" || selectedClass !== (fixedClassId ?? "all") ? (
          <button type="button" onClick={reset} className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-bold text-secondary hover:bg-accent">
            <RotateCcw className="size-4" aria-hidden="true" />
            مسح البحث والتصفية
          </button>
        ) : null}
      </div>

      {projects.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project: GalleryProject) => (
            <ProjectCard key={project.id} project={project} classItem={classMap.get(project.classId)} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <SearchX className="mx-auto mb-5 size-12 text-secondary" aria-hidden="true" />
          <h2 className="text-2xl font-extrabold">لا توجد نتائج مطابقة</h2>
          <p className="mx-auto mt-3 max-w-md leading-7 text-muted-foreground">جرّبي اسماً آخر، أو اختاري فصلاً مختلفاً، أو اعرضي جميع المشاريع.</p>
          <button type="button" onClick={reset} className="mt-6 min-h-12 rounded-xl bg-primary px-6 font-bold text-primary-foreground">عرض جميع المشاريع</button>
        </div>
      )}

      {!fixedClassId ? (
        <p className="mt-10 text-center text-sm text-muted-foreground">
          تبحثين عن فصل محدد؟ <Link to="/classes" className="font-bold text-secondary underline underline-offset-4">استكشفي بطاقات الفصول</Link>
        </p>
      ) : null}
    </div>
  );
}

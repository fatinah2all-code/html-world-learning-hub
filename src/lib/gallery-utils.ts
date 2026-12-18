import type { GalleryClass, GalleryData, GalleryProject } from "./gallery";

export type ProjectFilter = "all" | "featured" | "latest";

export function getVisibleClasses(data: GalleryData): GalleryClass[] {
  return data.classes.filter((item) => item.visible).sort((a, b) => a.order - b.order);
}

export function getVisibleProjects(data: GalleryData): GalleryProject[] {
  const visibleClassIds = new Set(getVisibleClasses(data).map((item) => item.id));
  return data.projects.filter((item) => item.visible && visibleClassIds.has(item.classId));
}

export function getClassProjects(data: GalleryData, classId: string): GalleryProject[] {
  return getVisibleProjects(data).filter((item) => item.classId === classId);
}

export function getFeaturedProjects(data: GalleryData): GalleryProject[] {
  return getVisibleProjects(data).filter((item) => item.featured);
}

export function getLatestProjects(data: GalleryData, limit?: number): GalleryProject[] {
  const sorted = getVisibleProjects(data)
    .map((project, index) => ({ project, index }))
    .sort((a, b) => b.project.date.localeCompare(a.project.date) || b.index - a.index)
    .map(({ project }) => project);
  return limit === undefined ? sorted : sorted.slice(0, limit);
}

export function getGalleryStats(data: GalleryData) {
  const projects = getVisibleProjects(data);
  const students = new Set(projects.flatMap((project) => project.students.map((name) => normalizeText(name))));
  students.delete("");
  return {
    classes: getVisibleClasses(data).length,
    projects: projects.length,
    featured: projects.filter((project) => project.featured).length,
    students: students.size,
  };
}

export function normalizeText(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("ar")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\s+/g, " ");
}

export function filterProjects(
  data: GalleryData,
  options: { query?: string; classId?: string; filter?: ProjectFilter },
): GalleryProject[] {
  const query = normalizeText(options.query ?? "");
  const classNameById = new Map(data.classes.map((item) => [item.id, item.name]));
  let projects = getVisibleProjects(data);

  if (options.classId && options.classId !== "all") {
    projects = projects.filter((project) => project.classId === options.classId);
  }
  if (options.filter === "featured") {
    projects = projects.filter((project) => project.featured);
  }
  if (options.filter === "latest") {
    const latestIds = new Set(getLatestProjects(data).map((project) => project.id));
    projects = projects.filter((project) => latestIds.has(project.id)).sort((a, b) => b.date.localeCompare(a.date));
  }
  if (query) {
    projects = projects.filter((project) => {
      const searchable = normalizeText(
        [project.title, classNameById.get(project.classId) ?? "", ...project.students].join(" "),
      );
      return searchable.includes(query);
    });
  }
  return projects;
}

export type PadletScope = "project" | "class" | "general" | "none";

export function resolvePadlet(
  data: GalleryData,
  project?: GalleryProject,
  classId?: string,
): { url: string; scope: PadletScope } {
  if (project?.padletUrl) return { url: project.padletUrl, scope: "project" };
  const resolvedClassId = project?.classId ?? classId;
  const classPadlet = data.classes.find((item) => item.id === resolvedClassId)?.padletUrl;
  if (classPadlet) return { url: classPadlet, scope: "class" };
  if (data.settings.padletUrl) return { url: data.settings.padletUrl, scope: "general" };
  return { url: "", scope: "none" };
}

export function formatProjectDate(date: string): string {
  return new Intl.DateTimeFormat("ar-SA-u-ca-gregory", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00Z`));
}

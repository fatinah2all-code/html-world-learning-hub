import { describe, expect, it } from "vitest";
import rawGallery from "../../public/gallery-data.json";
import { parseGallery } from "@/lib/gallery";
import { filterProjects, getClassProjects, getGalleryStats, getLatestProjects, resolvePadlet } from "@/lib/gallery-utils";

const data = parseGallery(rawGallery);

describe("بيانات HTML WORLD", () => {
  it("يرفض مشروعاً مرتبطاً بفصل غير موجود", () => {
    const invalid = structuredClone(rawGallery);
    invalid.projects[0]!.classId = "missing-class";
    expect(() => parseGallery(invalid)).toThrow("فصل غير موجود");
  });

  it("يحسب الإحصائيات من السجلات الظاهرة", () => {
    const stats = getGalleryStats(data);
    expect(stats.classes).toBe(8);
    expect(stats.projects).toBe(38);
    expect(stats.featured).toBe(4);
    expect(stats.students).toBe(96);
  });

  it("لا يعرض مشروعاً داخل فصل آخر", () => {
    const projects = getClassProjects(data, "first-4");
    expect(projects).toHaveLength(10);
    expect(projects.every((project) => project.classId === "first-4")).toBe(true);
  });

  it("يبحث باسم الطالبة والمشروع والفصل", () => {
    expect(filterProjects(data, { query: "مريم القعيمي" }).map((project) => project.id)).toContain("first-4-g1");
    expect(filterProjects(data, { query: "الرخويات" }).map((project) => project.id)).toContain("first-4-g1");
    expect(filterProjects(data, { query: "أول ثانوي 8" }).every((project) => project.classId === "first-8")).toBe(true);
  });

  it("يصفّي المشاريع المميزة دون تكرارها", () => {
    const result = filterProjects(data, { filter: "featured" });
    expect(result).toHaveLength(4);
    expect(new Set(result.map((project) => project.id)).size).toBe(4);
    expect(result.every((project) => project.featured)).toBe(true);
  });

  it("يرتب الأحدث بتاريخ الإضافة", () => {
    const latest = getLatestProjects(data);
    expect(latest[0]!.date >= latest.at(-1)!.date).toBe(true);
  });

  it("يستخدم Padlet الخاص ثم الفصل ثم العام", () => {
    const custom = structuredClone(data);
    custom.settings.padletUrl = "https://padlet.com/general";
    custom.classes[0]!.padletUrl = "https://padlet.com/class";
    const project = custom.projects[0]!;
    expect(resolvePadlet(custom, project)).toEqual({ url: "https://padlet.com/class", scope: "class" });
    project.padletUrl = "https://padlet.com/project";
    expect(resolvePadlet(custom, project)).toEqual({ url: "https://padlet.com/project", scope: "project" });
    project.padletUrl = "";
    custom.classes[0]!.padletUrl = "";
    expect(resolvePadlet(custom, project)).toEqual({ url: "https://padlet.com/general", scope: "general" });
  });

  it("لا ينشئ رابط Padlet وهمياً عند غياب الروابط", () => {
    expect(resolvePadlet(data, data.projects[0])).toEqual({ url: "", scope: "none" });
  });
});

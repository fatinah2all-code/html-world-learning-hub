import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import rawGallery from "../../public/gallery-data.json";

const optionalUrl = z.union([z.string().url(), z.literal("")]).default("");

const classSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  image: z.string().min(1),
  description: z.string().min(1),
  visible: z.boolean(),
  order: z.number().int(),
  padletUrl: optionalUrl,
});

const projectSchema = z.object({
  id: z.string().min(1),
  classId: z.string().min(1),
  groupNumber: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
  image: z.string().min(1),
  students: z.array(z.string().min(1)),
  url: optionalUrl,
  padletUrl: optionalUrl,
  featured: z.boolean(),
  visible: z.boolean(),
  date: z.iso.date(),
});

export const gallerySchema = z
  .object({
    settings: z.object({
      siteName: z.string().min(1),
      siteTitle: z.string().min(1),
      siteDescription: z.string().min(1),
      intro: z.string().min(1),
      padletUrl: optionalUrl,
      repositoryName: z.string().min(1),
      contentSource: z.string().min(1),
      coversNote: z.string().min(1),
    }),
    classes: z.array(classSchema),
    projects: z.array(projectSchema),
  })
  .superRefine((data, context) => {
    const classIds = new Set<string>();
    const projectIds = new Set<string>();

    for (const [index, item] of data.classes.entries()) {
      if (classIds.has(item.id)) {
        context.addIssue({
          code: "custom",
          message: `معرف الفصل مكرر: ${item.id}`,
          path: ["classes", index, "id"],
        });
      }
      classIds.add(item.id);
    }

    for (const [index, item] of data.projects.entries()) {
      if (projectIds.has(item.id)) {
        context.addIssue({
          code: "custom",
          message: `معرف المشروع مكرر: ${item.id}`,
          path: ["projects", index, "id"],
        });
      }
      projectIds.add(item.id);
      if (!classIds.has(item.classId)) {
        context.addIssue({
          code: "custom",
          message: `المشروع ${item.id} مرتبط بفصل غير موجود: ${item.classId}`,
          path: ["projects", index, "classId"],
        });
      }
    }
  });

export type GalleryClass = z.infer<typeof classSchema>;
export type GalleryProject = z.infer<typeof projectSchema>;
export type GalleryData = z.infer<typeof gallerySchema>;

export function parseGallery(value: unknown): GalleryData {
  const result = gallerySchema.safeParse(value);
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    const detail = firstIssue?.message ?? "تحققي من صيغة الملف والحقول المطلوبة.";
    throw new Error(`تعذر قراءة بيانات المعرض. ${detail}`);
  }
  return result.data;
}

async function loadGallery(): Promise<GalleryData> {
  // أثناء التوليد الثابت تُقرأ نسخة الملف نفسها مباشرة، وفي المتصفح تُجلب كملف ثابت.
  if (typeof window === "undefined") {
    return parseGallery(rawGallery);
  }

  const response = await fetch(`${import.meta.env.BASE_URL}gallery-data.json`);
  if (!response.ok) {
    throw new Error(`تعذر تحميل ملف البيانات (${response.status}). حدّثي الصفحة أو تحققي من ملف gallery-data.json.`);
  }

  try {
    return parseGallery(await response.json());
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("ملف gallery-data.json يحتوي على صيغة JSON غير صحيحة. راجعي الفواصل وعلامات الاقتباس.");
    }
    throw error;
  }
}

export const galleryQueryOptions = queryOptions({
  queryKey: ["html-world-gallery"],
  queryFn: loadGallery,
  staleTime: Number.POSITIVE_INFINITY,
  retry: 1,
});

export function assetUrl(path: string): string {
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

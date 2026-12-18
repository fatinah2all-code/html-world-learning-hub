import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { galleryQueryOptions } from "@/lib/gallery";
import { ProjectExplorer } from "@/components/gallery/ProjectExplorer";
import { SectionHeading } from "@/components/gallery/SectionHeading";
import { GalleryError, GalleryLoading } from "@/components/gallery/States";

const searchSchema = z.object({
  q: z.string().optional().default(""),
  classId: z.string().optional().default("all"),
  filter: z.string().optional().default("all"),
});

export const Route = createFileRoute("/projects/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "معرض المشاريع | HTML WORLD" },
      { name: "description", content: "ابحثي في مشاريع الطالبات حسب المشروع أو الطالبة أو الفصل، وصفّي النتائج حسب المميز والأحدث." },
      { property: "og:title", content: "معرض مشاريع الطالبات | HTML WORLD" },
      { property: "og:description", content: "مواقع وتجارب وألعاب رقمية جاهزة للاستكشاف والمشاركة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(galleryQueryOptions),
  component: ProjectsPage,
  errorComponent: GalleryError,
  pendingComponent: GalleryLoading,
});

function ProjectsPage() {
  const { data } = useSuspenseQuery(galleryQueryOptions);
  const search = Route.useSearch();
  return (
    <div className="container-shell py-16 sm:py-24">
      <SectionHeading eyebrow="PROJECT GALLERY" title="كل فكرة تفتح عالماً" description="ابحثي باسم المشروع أو الطالبة أو الفصل، ثم افتحي العمل الأصلي أو شاهدي تفاصيله وشاركي رابطه." />
      <ProjectExplorer data={data} routePath="/projects/" search={search} />
    </div>
  );
}

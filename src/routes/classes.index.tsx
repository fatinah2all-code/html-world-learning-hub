import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { galleryQueryOptions } from "@/lib/gallery";
import { getClassProjects, getVisibleClasses } from "@/lib/gallery-utils";
import { ClassCard } from "@/components/gallery/ClassCard";
import { Reveal } from "@/components/gallery/Reveal";
import { SectionHeading } from "@/components/gallery/SectionHeading";
import { GalleryError, GalleryLoading } from "@/components/gallery/States";

export const Route = createFileRoute("/classes/")({
  head: () => ({
    meta: [
      { title: "الفصول المشاركة | HTML WORLD" },
      { name: "description", content: "استكشفي فصول HTML WORLD وشاهدي مشاريع كل فصل وعدد إبداعاته." },
      { property: "og:title", content: "اكتشفي الفصول | HTML WORLD" },
      { property: "og:description", content: "مساحات مستقلة تعرض مواقع ومشاريع طالبات كل فصل." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(galleryQueryOptions),
  component: ClassesPage,
  errorComponent: GalleryError,
  pendingComponent: GalleryLoading,
});

function ClassesPage() {
  const { data } = useSuspenseQuery(galleryQueryOptions);
  const classes = getVisibleClasses(data);
  return (
    <div className="container-shell py-16 sm:py-24">
      <SectionHeading eyebrow="CLASS GALLERY" title="فصول تصنع المستقبل" description="اختاري فصلًا لتصفح مشاريعه فقط، والتعرّف إلى الطالبات وروابط أعمالهن المنشورة." />
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((item, index) => (
          <Reveal key={item.id} delay={(index % 3) * 70}>
            <ClassCard item={item} projectCount={getClassProjects(data, item.id).length} index={index} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

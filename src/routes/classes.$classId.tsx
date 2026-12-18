import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, FolderOpen, MessageCircleHeart } from "lucide-react";
import { z } from "zod";
import { galleryQueryOptions } from "@/lib/gallery";
import { getClassProjects, resolvePadlet } from "@/lib/gallery-utils";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { ProjectExplorer } from "@/components/gallery/ProjectExplorer";
import { PadletButton, PadletSetupLink } from "@/components/gallery/PadletButton";
import { GalleryError, GalleryLoading, MissingContent } from "@/components/gallery/States";

const searchSchema = z.object({
  q: z.string().optional().default(""),
  classId: z.string().optional(),
  filter: z.string().optional().default("all"),
});

export const Route = createFileRoute("/classes/$classId")({
  validateSearch: searchSchema,
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(galleryQueryOptions);
    const classItem = data.classes.find((item) => item.id === params.classId && item.visible);
    if (!classItem) throw notFound();
    return { classItem };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.classItem.name} | HTML WORLD` : "الفصل غير موجود | HTML WORLD" },
      { name: "description", content: loaderData?.classItem.description ?? "تعذر العثور على بيانات هذا الفصل." },
      { property: "og:title", content: loaderData ? `مشاريع ${loaderData.classItem.name} | HTML WORLD` : "الفصل غير موجود | HTML WORLD" },
      { property: "og:description", content: loaderData?.classItem.description ?? "تعذر العثور على بيانات هذا الفصل." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
    ],
  }),
  component: ClassDetailPage,
  notFoundComponent: () => <MissingContent type="class" />,
  errorComponent: GalleryError,
  pendingComponent: GalleryLoading,
});

function ClassDetailPage() {
  const { classItem } = Route.useLoaderData();
  const { data } = useSuspenseQuery(galleryQueryOptions);
  const search = Route.useSearch();
  const projects = getClassProjects(data, classItem.id);
  const padlet = resolvePadlet(data, undefined, classItem.id);

  return (
    <>
      <section className="bg-hero-surface text-primary-foreground">
        <div className="container-shell py-10 sm:py-14">
          <Link to="/classes" className="mb-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary-foreground/70 hover:text-primary-foreground"><ArrowRight className="size-4" aria-hidden="true" /> العودة إلى جميع الفصول</Link>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="font-display text-xs font-bold tracking-[0.2em] text-teal-light" dir="ltr">CLASS SHOWCASE</p>
              <h1 className="mt-4 text-4xl font-black sm:text-5xl">{classItem.name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-9 text-primary-foreground/65">{classItem.description}</p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-foreground/10 px-4 py-3 font-bold"><FolderOpen className="size-5 text-teal-light" aria-hidden="true" /> {projects.length.toLocaleString("ar-SA")} {projects.length === 1 ? "مشروع" : "مشاريع"} في هذا الفصل</div>
            </div>
            <GalleryImage src={classItem.image} alt={`غلاف ${classItem.name}`} eager className="aspect-[16/9] w-full rounded-3xl border border-primary-foreground/15 object-cover shadow-card" />
          </div>
        </div>
      </section>
      <div className="container-shell py-14 sm:py-20">
        <ProjectExplorer data={data} routePath="/classes/$classId" search={search} fixedClassId={classItem.id} />
        <section className="mt-16 rounded-3xl border border-border/70 bg-card p-7 text-center shadow-soft sm:p-10">
          <MessageCircleHeart className="mx-auto size-8 text-secondary" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-extrabold">رأيك يثري إبداع الفصل</h2>
          <p className="mt-2 text-muted-foreground">أضيفي تعليقك في Padlet، وشجعي طالبات {classItem.name}.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <PadletButton url={padlet.url} label="أضيفي تعليقك في Padlet" />
            {padlet.scope === "class" && data.settings.padletUrl ? <PadletButton url={data.settings.padletUrl} label="الرجوع إلى لوحة المعرض العامة" className="bg-card text-secondary ring-1 ring-border" /> : null}
          </div>
          {!padlet.url ? <PadletSetupLink /> : null}
        </section>
      </div>
    </>
  );
}

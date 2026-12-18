import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowDown, Braces, Code2, ExternalLink, FolderOpen, MessageCircleHeart, Sparkles, Star } from "lucide-react";
import { galleryQueryOptions } from "@/lib/gallery";
import { getFeaturedProjects, getGalleryStats, getLatestProjects, getVisibleClasses, getVisibleProjects, resolvePadlet } from "@/lib/gallery-utils";
import { GalleryImage } from "@/components/gallery/GalleryImage";
import { SectionHeading } from "@/components/gallery/SectionHeading";
import { Stats } from "@/components/gallery/Stats";
import { ClassCard } from "@/components/gallery/ClassCard";
import { ProjectCard } from "@/components/gallery/ProjectCard";
import { Reveal } from "@/components/gallery/Reveal";
import { PadletButton, PadletSetupLink } from "@/components/gallery/PadletButton";
import { GalleryError, GalleryLoading } from "@/components/gallery/States";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HTML WORLD | من الفكرة إلى الإبداع الرقمي" },
      { name: "description", content: "استكشفي معرض HTML WORLD: مشاريع ومواقع وألعاب رقمية من إبداع طالبات المرحلة الثانوية." },
      { property: "og:title", content: "HTML WORLD | عالم المواقع الإلكترونية" },
      { property: "og:description", content: "تخيّليها.. برمجيها.. شاهديها تنبض بالحياة! اكتشفي إبداعات الطالبات الرقمية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(galleryQueryOptions),
  component: HomePage,
  errorComponent: GalleryError,
  pendingComponent: GalleryLoading,
});

function HomePage() {
  const { data } = useSuspenseQuery(galleryQueryOptions);
  const stats = getGalleryStats(data);
  const featured = getFeaturedProjects(data).slice(0, 3);
  const primaryFeatured = featured[0];
  const classes = getVisibleClasses(data);
  const projects = getVisibleProjects(data);
  const latest = getLatestProjects(data, 3);
  const classMap = new Map(data.classes.map((item) => [item.id, item]));
  const generalPadlet = resolvePadlet(data);

  return (
    <>
      <section className="bg-hero-surface relative isolate overflow-hidden text-primary-foreground">
        <div className="technical-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-shell grid min-h-[calc(100svh-5rem)] items-center gap-12 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
          <div className="hero-enter relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-2 text-xs font-bold text-teal-light backdrop-blur-md">
              <Sparkles className="size-4" aria-hidden="true" />
              <span className="font-display tracking-[0.13em]" dir="ltr">STUDENT DIGITAL EXHIBITION</span>
            </div>
            <h1 className="text-balance text-5xl font-black leading-[1.16] tracking-tight sm:text-6xl xl:text-7xl">
              عالم المواقع
              <span className="mt-2 block text-teal-light">الإلكترونية</span>
            </h1>
            <p className="mt-6 text-xl font-bold leading-9 text-primary-foreground sm:text-2xl">تخيّليها.. برمجيها.. شاهديها تنبض بالحياة!</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-primary-foreground/65 sm:text-lg">{data.settings.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/projects" search={{ q: "", classId: "all", filter: "all" }} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-secondary px-7 font-extrabold text-secondary-foreground shadow-glow transition hover:-translate-y-1 hover:bg-secondary/90">
                اكتشفي المشاريع
                <ArrowLeft className="size-5" aria-hidden="true" />
              </Link>
              <Link to="/classes" className="glass-panel inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-7 font-extrabold text-primary-foreground transition hover:-translate-y-1 hover:bg-primary-foreground/15">
                <FolderOpen className="size-5" aria-hidden="true" />
                استكشفي الفصول
              </Link>
            </div>
            <div className="mt-9 flex items-center gap-3 text-xs text-primary-foreground/50">
              <Braces className="size-4 text-teal-light" aria-hidden="true" />
              <span>أفكار صغيرة على الشاشة، وإبداع كبير خلفها.</span>
            </div>
          </div>

          <div className="hero-enter-delay relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -inset-8 -z-10 rounded-full bg-secondary/15 blur-3xl" aria-hidden="true" />
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-3 shadow-card">
              <div className="mb-3 flex items-center justify-between px-2" dir="ltr">
                <div className="flex gap-2" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-highlight" />
                  <span className="size-2.5 rounded-full bg-teal-light" />
                  <span className="size-2.5 rounded-full bg-primary-light" />
                </div>
                <span className="font-display text-[10px] tracking-[0.18em] text-primary-foreground/45">IMAGINE • CODE • CREATE</span>
              </div>
              <GalleryImage src="/images/hero/digital-world.webp" alt="عالم رقمي ثلاثي الأبعاد من نوافذ ورموز برمجية زجاجية" eager className="aspect-[4/3] w-full rounded-[1.45rem] object-cover" />
            </div>
            <div className="float-slow glass-panel absolute -right-3 bottom-10 rounded-2xl px-4 py-3 sm:-right-7">
              <span className="font-display block text-lg font-bold text-teal-light" dir="ltr">{"<HTML />"}</span>
              <span className="mt-1 block text-[11px] text-primary-foreground/60">حيث تبدأ الحكاية</span>
            </div>
            <div className="glass-panel absolute -left-2 top-16 hidden rounded-2xl p-3 sm:block">
              <Code2 className="size-6 text-highlight" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="container-shell pb-10 sm:pb-14">
          <Stats stats={stats} inverted />
        </div>
        <a href="#featured" aria-label="الانتقال إلى المشاريع المميزة" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-primary-foreground/40 xl:block">
          <ArrowDown className="size-5 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      <section id="featured" className="bg-spotlight py-20 text-primary-foreground sm:py-28">
        <div className="container-shell">
          <SectionHeading
            eyebrow="PROJECTS SPOTLIGHT"
            title="إبداعات تستحق الاكتشاف"
            description="مختارات من ملف المعرض تحمل شارة المشروع المميز، لتصل الأفكار الملهمة إلى زائرات أكثر."
            inverted
            action={<Link to="/projects" search={{ q: "", classId: "all", filter: "featured" }} className="glass-panel inline-flex min-h-12 items-center gap-2 rounded-xl px-5 font-bold text-primary-foreground">كل المشاريع المميزة <ArrowLeft className="size-4" aria-hidden="true" /></Link>}
          />
          {primaryFeatured ? (
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <Reveal>
                <article className="glass-panel group grid h-full overflow-hidden rounded-3xl md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="relative min-h-72 overflow-hidden">
                    <GalleryImage src={primaryFeatured.image} alt={`غلاف مشروع ${primaryFeatured.title}`} className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-xl bg-highlight px-3 py-2 text-xs font-extrabold text-highlight-foreground"><Star className="size-4 fill-current" aria-hidden="true" /> FEATURED PROJECT</span>
                  </div>
                  <div className="flex flex-col justify-center p-7 sm:p-9">
                    <p className="text-sm font-bold text-teal-light">{classMap.get(primaryFeatured.classId)?.name}</p>
                    <h3 className="mt-3 text-3xl font-extrabold leading-tight">{primaryFeatured.title}</h3>
                    <p className="mt-4 leading-8 text-primary-foreground/65">{primaryFeatured.description}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link to="/projects/$projectId" params={{ projectId: primaryFeatured.id }} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary-foreground px-5 font-bold text-primary">اكتشفي التفاصيل <ArrowLeft className="size-4" aria-hidden="true" /></Link>
                      {primaryFeatured.url ? <a href={primaryFeatured.url} target="_blank" rel="noopener noreferrer" className="glass-panel inline-flex min-h-12 items-center gap-2 rounded-xl px-5 font-bold text-primary-foreground">فتح المشروع <ExternalLink className="size-4" aria-hidden="true" /></a> : null}
                    </div>
                  </div>
                </article>
              </Reveal>
              <div className="grid gap-6">
                {featured.slice(1).map((project, index) => (
                  <Reveal key={project.id} delay={100 + index * 80}>
                    <Link to="/projects/$projectId" params={{ projectId: project.id }} className="glass-panel group grid gap-5 rounded-3xl p-4 transition hover:-translate-y-1 hover:bg-primary-foreground/12 sm:grid-cols-[180px_1fr] lg:grid-cols-1 xl:grid-cols-[170px_1fr]">
                      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-auto sm:min-h-36">
                        <GalleryImage src={project.image} alt={`غلاف مشروع ${project.title}`} className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" />
                      </div>
                      <div className="flex flex-col justify-center px-2 pb-3 sm:pb-0">
                        <span className="text-xs font-bold text-teal-light">{classMap.get(project.classId)?.name}</span>
                        <h3 className="mt-2 text-xl font-extrabold">{project.title}</h3>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-foreground/65">شاهدي المشروع <ArrowLeft className="size-4" aria-hidden="true" /></span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-shell">
          <SectionHeading
            eyebrow="EXPLORE THE CLASSES"
            title="اكتشفي الفصول"
            description="كل فصل مساحة إبداع مستقلة. ادخلي إليها لتشاهدي قصص المشاريع والطالبات اللاتي صنعنها."
            action={<Link to="/classes" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 font-bold text-primary">جميع الفصول <ArrowLeft className="size-4" aria-hidden="true" /></Link>}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {classes.slice(0, 3).map((item, index) => (
              <Reveal key={item.id} delay={index * 80}>
                <ClassCard item={item} projectCount={projects.filter((project) => project.classId === item.id).length} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/45 py-20 sm:py-28">
        <div className="container-shell">
          <SectionHeading
            eyebrow="LATEST PROJECTS"
            title="أحدث الإبداعات"
            description="آخر المشاريع المضافة إلى المعرض وفق تاريخ الإضافة في ملف البيانات."
            action={<Link to="/projects" search={{ q: "", classId: "all", filter: "latest" }} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 font-bold text-primary">عرض جميع المشاريع <ArrowLeft className="size-4" aria-hidden="true" /></Link>}
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((project, index) => (
              <Reveal key={project.id} delay={index * 80}>
                <ProjectCard project={project} classItem={classMap.get(project.classId)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card px-6 py-12 text-center shadow-soft sm:px-12 sm:py-16">
              <div className="absolute -right-20 -top-20 size-64 rounded-full bg-secondary/10 blur-3xl" aria-hidden="true" />
              <div className="absolute -bottom-24 -left-20 size-64 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <span className="mx-auto grid size-16 place-items-center rounded-3xl bg-accent text-primary"><MessageCircleHeart className="size-8" aria-hidden="true" /></span>
                <p className="font-display mt-6 text-xs font-bold tracking-[0.2em] text-secondary" dir="ltr">YOUR VOICE MATTERS</p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">شاركينا انطباعك عن المعرض</h2>
                <p className="mx-auto mt-4 max-w-xl leading-8 text-muted-foreground">رأيك يثري الإبداع ويشجع الطالبات على مواصلة التجربة. المشاركة والتعليقات تتم عبر Padlet فقط.</p>
                <div className="mt-7"><PadletButton url={generalPadlet.url} label="شاركينا انطباعك عبر Padlet" /></div>
                {!generalPadlet.url ? <PadletSetupLink /> : null}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

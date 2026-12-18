import { Link, useRouter } from "@tanstack/react-router";
import { AlertCircle, ArrowRight, LoaderCircle, SearchX } from "lucide-react";
import type { ErrorComponentProps } from "@tanstack/react-router";

export function GalleryLoading() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-6" role="status" aria-live="polite">
      <div className="text-center text-muted-foreground">
        <LoaderCircle className="mx-auto mb-4 size-8 animate-spin text-secondary" aria-hidden="true" />
        <p>نحضّر إبداعات الطالبات...</p>
      </div>
    </div>
  );
}

export function GalleryError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 py-20">
      <div className="max-w-lg text-center">
        <AlertCircle className="mx-auto mb-5 size-12 text-destructive" aria-hidden="true" />
        <h1 className="text-2xl font-extrabold">لم نتمكن من تحميل المعرض</h1>
        <p className="mt-4 leading-8 text-muted-foreground">
          {error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء تحميل البيانات."}
        </p>
        <button
          type="button"
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 font-bold text-primary-foreground"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          إعادة المحاولة
        </button>
      </div>
    </div>
  );
}

export function MissingContent({ type }: { type: "class" | "project" }) {
  const isClass = type === "class";
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 py-20">
      <div className="max-w-md text-center">
        <SearchX className="mx-auto mb-5 size-12 text-secondary" aria-hidden="true" />
        <h1 className="text-3xl font-extrabold">{isClass ? "هذا الفصل غير موجود" : "هذا المشروع غير موجود"}</h1>
        <p className="mt-4 leading-8 text-muted-foreground">ربما تغيّر المعرف أو أُخفي المحتوى من ملف بيانات المعرض.</p>
        {isClass ? (
          <Link to="/classes" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 font-bold text-primary-foreground">
            <ArrowRight className="size-4" aria-hidden="true" /> العودة إلى الفصول
          </Link>
        ) : (
          <Link to="/projects" search={{ q: "", classId: "all", filter: "all" }} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 font-bold text-primary-foreground">
            <ArrowRight className="size-4" aria-hidden="true" /> العودة إلى المشاريع
          </Link>
        )}
      </div>
    </div>
  );
}

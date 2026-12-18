import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, Code2, Heart } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.3fr_0.7fr_0.8fr] md:py-16">
        <div>
          <Logo inverse />
          <p className="mt-6 max-w-md leading-8 text-primary-foreground/65">
            مساحة رقمية تحتفي بأفكار طالبات المرحلة الثانوية، وتقرّب إبداعاتهن من الزائرات والزوار.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-extrabold text-teal-light">استكشفي المعرض</h2>
          <div className="grid gap-3 text-primary-foreground/70">
            <Link to="/projects" search={{ q: "", classId: "all", filter: "all" }} className="w-fit transition hover:text-primary-foreground">جميع المشاريع</Link>
            <Link to="/classes" className="w-fit transition hover:text-primary-foreground">الفصول المشاركة</Link>
            <Link to="/projects" search={{ q: "", classId: "all", filter: "featured" }} className="w-fit transition hover:text-primary-foreground">المشاريع المميزة</Link>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-extrabold text-teal-light">للمعلمة</h2>
          <p className="text-sm leading-7 text-primary-foreground/65">حدّثي الفصول والمشاريع والروابط من ملف واحد، دون تعديل التصميم.</p>
          <Link to="/guide" className="mt-5 inline-flex items-center gap-2 font-bold text-primary-foreground">
            دليل إدارة المحتوى
            <ArrowUpLeft className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2"><Code2 className="size-4" aria-hidden="true" /> HTML WORLD — عالم المواقع الإلكترونية</p>
          <p className="inline-flex items-center gap-1.5">صُمم لإبراز إبداع الطالبات <Heart className="size-3.5 text-teal-light" aria-hidden="true" /></p>
        </div>
      </div>
    </footer>
  );
}

import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const navigation = [
  { to: "/", label: "الرئيسية", exact: true },
  { to: "/projects", label: "المشاريع", exact: false },
  { to: "/classes", label: "الفصول", exact: false },
  { to: "/guide", label: "دليل التحديث", exact: false },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <a href="#main-content" className="fixed right-4 top-3 z-[60] -translate-y-24 rounded-lg bg-primary px-4 py-3 font-bold text-primary-foreground focus:translate-y-0">
        الانتقال إلى المحتوى
      </a>
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="التنقل الرئيسي">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              search={item.to === "/projects" ? { q: "", classId: "all", filter: "all" } : {}}
              activeOptions={{ exact: item.exact }}
              activeProps={{ className: "bg-accent text-accent-foreground" }}
              className="rounded-xl px-4 py-2.5 text-sm font-bold text-muted-foreground transition hover:bg-accent/70 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/projects"
          search={{ q: "", classId: "all", filter: "featured" }}
          className="hidden min-h-11 items-center rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:bg-primary/90 lg:inline-flex"
        >
          إبداعات مميزة
        </Link>
        <button
          type="button"
          className="grid size-12 place-items-center rounded-xl border border-border bg-card text-foreground md:hidden"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>
      {open ? (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-4 pb-5 pt-3 md:hidden" aria-label="التنقل على الجوال">
          <div className="container-shell grid gap-1">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                search={item.to === "/projects" ? { q: "", classId: "all", filter: "all" } : {}}
                activeOptions={{ exact: item.exact }}
                activeProps={{ className: "bg-accent text-accent-foreground" }}
                className="min-h-12 rounded-xl px-4 py-3 font-bold text-muted-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

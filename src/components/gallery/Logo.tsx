import { Link } from "@tanstack/react-router";
import { Braces } from "lucide-react";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label="HTML WORLD - الصفحة الرئيسية">
      <span className="grid size-11 place-items-center rounded-2xl bg-accent-gradient text-primary-foreground shadow-glow transition-transform duration-300 group-hover:-rotate-6">
        <Braces className="size-6" strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className={`font-display block text-lg font-bold tracking-[0.08em] ${inverse ? "text-primary-foreground" : "text-primary"}`} dir="ltr">
          HTML WORLD
        </span>
        <span className={`mt-1.5 block text-[11px] font-medium ${inverse ? "text-primary-foreground/65" : "text-muted-foreground"}`}>
          من الفكرة إلى الإبداع الرقمي
        </span>
      </span>
    </Link>
  );
}

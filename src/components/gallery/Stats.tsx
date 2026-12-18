import { FolderOpen, Layers3, Sparkles, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 1100;
      const tick = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{display.toLocaleString("ar-SA")}</span>;
}

export function Stats({ stats, inverted = false }: { stats: { classes: number; projects: number; featured: number; students: number }; inverted?: boolean }) {
  const items = [
    { label: "فصول مشاركة", value: stats.classes, icon: Layers3 },
    { label: "مشروعاً رقمياً", value: stats.projects, icon: FolderOpen },
    { label: "مشاريع مميزة", value: stats.featured, icon: Sparkles },
    { label: "طالبة مشاركة", value: stats.students, icon: Users },
  ];

  return (
    <div className={`grid grid-cols-2 overflow-hidden rounded-3xl border lg:grid-cols-4 ${inverted ? "glass-panel" : "border-border/70 bg-card shadow-soft"}`}>
      {items.map((item, index) => (
        <div key={item.label} className={`relative flex items-center gap-4 p-5 sm:p-7 ${index % 2 === 0 ? "border-l" : ""} ${index < 2 ? "border-b lg:border-b-0" : ""} ${index === 1 ? "lg:border-l" : ""} ${index === 2 ? "lg:border-l" : ""} ${inverted ? "border-primary-foreground/10" : "border-border/70"}`}>
          <span className={`hidden size-12 shrink-0 place-items-center rounded-2xl sm:grid ${inverted ? "bg-primary-foreground/10 text-teal-light" : "bg-accent text-primary"}`}>
            <item.icon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className={`font-display text-3xl font-bold sm:text-4xl ${inverted ? "text-primary-foreground" : "text-primary"}`} dir="ltr">
              <CountUp value={item.value} />
            </p>
            <p className={`mt-1 text-xs font-bold sm:text-sm ${inverted ? "text-primary-foreground/60" : "text-muted-foreground"}`}>{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

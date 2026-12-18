import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  inverted = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  inverted?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className={`font-display mb-3 text-xs font-bold tracking-[0.22em] ${inverted ? "text-teal-light" : "text-secondary"}`} dir="ltr">
          {eyebrow}
        </p>
        <h2 className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${inverted ? "text-primary-foreground" : "text-foreground"}`}>
          {title}
        </h2>
        {description ? (
          <p className={`mt-4 text-base leading-8 ${inverted ? "text-primary-foreground/65" : "text-muted-foreground"}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

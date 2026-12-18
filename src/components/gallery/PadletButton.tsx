import { ExternalLink, MessageCircleHeart } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function PadletButton({
  url,
  label = "شاركي رأيك عبر Padlet",
  className = "",
}: {
  url: string;
  label?: string;
  className?: string;
}) {
  if (!url) {
    return (
      <span className={`inline-flex min-h-12 items-center gap-2 rounded-xl border border-dashed border-border px-5 text-sm font-bold text-muted-foreground ${className}`}>
        <MessageCircleHeart className="size-5" aria-hidden="true" />
        لم يُضف رابط Padlet بعد
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-5 font-bold text-secondary-foreground transition hover:-translate-y-0.5 hover:bg-secondary/90 ${className}`}
    >
      <MessageCircleHeart className="size-5" aria-hidden="true" />
      {label}
      <ExternalLink className="size-4" aria-hidden="true" />
    </a>
  );
}

export function PadletSetupLink() {
  return (
    <Link to="/guide" className="mt-4 inline-flex text-sm font-bold text-secondary underline decoration-secondary/30 underline-offset-4">
      كيف أضيف رابط Padlet؟
    </Link>
  );
}

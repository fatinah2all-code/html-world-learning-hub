import { Check, Copy, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("copy failed");
}

export function ShareButton({ title }: { title: string }) {
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
  }, []);

  async function share() {
    const url = window.location.href;
    if (canShare) {
      try {
        await navigator.share({ title: `${title} | HTML WORLD`, text: `اكتشفي مشروع «${title}» في HTML WORLD`, url });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        toast.error("تعذرت المشاركة. يمكنك نسخ رابط الصفحة من شريط العنوان.");
      }
      return;
    }

    try {
      await copyText(url);
      setCopied(true);
      toast.success("تم نسخ رابط المشروع");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("تعذر نسخ الرابط تلقائياً. انسخيه من شريط العنوان.");
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 font-bold text-foreground transition hover:-translate-y-0.5 hover:border-secondary hover:text-secondary"
    >
      {copied ? <Check className="size-5 text-secondary" aria-hidden="true" /> : canShare ? <Share2 className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
      {copied ? "تم نسخ الرابط" : canShare ? "مشاركة المشروع" : "نسخ رابط المشروع"}
    </button>
  );
}

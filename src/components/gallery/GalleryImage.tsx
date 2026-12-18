import { ImageOff } from "lucide-react";
import { useState } from "react";
import { assetUrl } from "@/lib/gallery";

export function GalleryImage({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`grid place-items-center bg-muted text-muted-foreground ${className}`} role="img" aria-label={`${alt} — الصورة غير متاحة`}>
        <div className="text-center">
          <ImageOff className="mx-auto mb-2 size-7" aria-hidden="true" />
          <span className="text-xs">الغلاف غير متاح</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

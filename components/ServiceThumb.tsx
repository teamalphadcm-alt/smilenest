/* =====================================================================
   SERVICE THUMBNAIL
   A small rounded photo of a service, used in menus and lists.
   It shows the same file as the service's main photo
   (/public/images/services/<slug>.jpg), so replacing that photo
   updates the thumbnail too.
   ===================================================================== */

import Image from "next/image";
import type { Service } from "@/lib/data";

export function ServiceThumb({
  s,
  px = 48,
  className = "rounded-xl",
}: {
  s: Pick<Service, "image" | "name">;
  px?: number; // displayed size in pixels
  className?: string;
}) {
  return (
    <span
      className={`img-fallback relative block shrink-0 overflow-hidden ring-1 ring-brand-dark/10 ${className}`}
      style={{ width: px, height: px }}
    >
      <Image
        src={s.image}
        alt=""
        fill
        sizes={`${px * 2}px`}
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </span>
  );
}

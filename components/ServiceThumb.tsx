/* =====================================================================
   SERVICE THUMBNAIL
   A small rounded photo of a service, used in menus and lists.
   It shows the same file as the service's main photo
   (/public/images/services/<slug>.jpg), so replacing that photo
   updates the thumbnail too.
   ===================================================================== */

import Image from "next/image";
import type { Service } from "@/lib/data";

/* Tailwind size classes for the sizes in use (avoids inline styles). */
const SIZE: Record<number, string> = { 30: "h-[30px] w-[30px]", 40: "h-10 w-10", 44: "h-11 w-11" };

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
      aria-hidden
      className={`img-fallback relative block shrink-0 overflow-hidden ring-1 ring-brand-dark/10 ${SIZE[px] ?? ""} ${className}`}
      style={SIZE[px] ? undefined : { width: px, height: px }}
    >
      {/* Decorative: the service name is always written next to the thumbnail. */}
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

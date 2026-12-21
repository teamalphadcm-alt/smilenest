"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/lib/data";

/* Click-to-load Google Map. The heavy Maps iframe (≈1 MB of third-party
   JavaScript) only loads when the visitor asks for it; until then a light
   placeholder of the same size is shown, so there is no layout shift. */
export function MapEmbed({ className = "", title = `Map to ${SITE.name}, Whitefield` }: { className?: string; title?: string }) {
  const [show, setShow] = useState(false);
  if (show)
    return <iframe title={title} src={SITE.mapEmbed} className={`border-0 ${className}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  return (
    <div className={`bg-dots relative grid place-items-center bg-peach-wash ${className}`}>
      <div className="flex flex-col items-center gap-3 px-6 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-dark text-white shadow-lg">
          <MapPin className="h-6 w-6" aria-hidden />
        </span>
        <p className="max-w-xs text-sm text-muted">
          {SITE.address.line1.split(",").slice(0, 2).join(",")}, {SITE.address.area}
        </p>
        <button
          type="button"
          onClick={() => setShow(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink shadow-md ring-1 ring-ink/10 transition-colors hover:bg-peach"
        >
          Show interactive map
        </button>
      </div>
    </div>
  );
}

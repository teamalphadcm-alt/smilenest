import { ImageResponse } from "next/og";
import { SITE } from "@/lib/data";

/* Page-specific social share card, 1200×630: /og?title=Dental%20Implants…
   Same brand design as app/opengraph-image.tsx, with the page's title. */

export const revalidate = 86400;

export function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("title") ?? "";
  const title = raw.slice(0, 90) || SITE.tagline;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "white",
          background: "linear-gradient(135deg, #5e2008 0%, #b54d16 55%, #f4a05a 100%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 8, opacity: 0.85 }}>SMILENEST DENTAL CLINIC</div>
        <div style={{ display: "flex", fontSize: title.length > 45 ? 68 : 80, fontWeight: 700, lineHeight: 1.08 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, opacity: 0.9 }}>
          <span>
            {SITE.address.area}, {SITE.address.city} · Open 7 days
          </span>
          <span>{SITE.phone}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    },
  );
}

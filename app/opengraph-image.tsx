import { ImageResponse } from "next/og";
import { SITE } from "@/lib/data";

/* The preview image shown when the site is shared on WhatsApp, Facebook,
   LinkedIn, etc. Generated automatically in the brand colours. */

export const alt = `${SITE.name} — Dental clinic in ${SITE.address.area}, ${SITE.address.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>Where every smile</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, color: "#fde2c8" }}>finds a home.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, opacity: 0.9 }}>
          <span>
            {SITE.address.area}, {SITE.address.city} · Open 7 days
          </span>
          <span>{SITE.phone}</span>
        </div>
      </div>
    ),
    size,
  );
}

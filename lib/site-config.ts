/* =====================================================================
   SITE CONFIG — settings that are NOT yet known or that come from the
   environment. Clinic name, address, phone, hours etc. (NAP) stay in
   lib/data.ts (SITE) so they are identical everywhere.

   Fill in every TODO below. An empty string hides that item on the site
   and leaves it out of the structured data.
   ===================================================================== */

/** Social profiles. Footer icons and schema.org `sameAs` are built from this list — empty values are skipped. */
export const SOCIAL = {
  facebook: "https://www.facebook.com/people/SmileNest-Dental-Clinic/61590498238028/",
  instagram: "https://www.instagram.com/smilenestdentalclinic/",
  linkedin: "", // TODO: e.g. "https://www.linkedin.com/company/<page>"
  youtube: "", // TODO: e.g. "https://www.youtube.com/@<channel>"
  x: "", // TODO: e.g. "https://x.com/<handle>"
} as const;

export type SocialKey = keyof typeof SOCIAL;

export const SOCIAL_LABELS: Record<SocialKey, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  x: "X (Twitter)",
};

/** Non-empty social profiles, in display order. */
export const socialLinks = () =>
  (Object.keys(SOCIAL) as SocialKey[]).filter((k) => SOCIAL[k]).map((k) => ({ key: k, label: SOCIAL_LABELS[k], url: SOCIAL[k] as string }));

/** Google Business Profile "write a review" link. TODO: replace with the short link from your Business Profile (Ask for reviews). */
export const GOOGLE_REVIEW_URL = "";

/** Price-range hint for schema.org (₹ symbols, not a price). TODO: confirm with the clinic. */
export const PRICE_RANGE = "₹₹";

/** Date the service/location/doctor copy was last reviewed — shown as "Updated …". Bump when copy changes. */
export const CONTENT_REVIEWED = "2026-12-21";

/* ---------- Analytics & verification (set in Vercel → Settings → Environment Variables) ---------- */
export const ANALYTICS = {
  /** GA4 measurement ID, "G-XXXXXXXXXX". Nothing loads when empty. */
  gaId: process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  /** Meta (Facebook) Pixel ID. Nothing loads when empty. */
  fbPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID || "",
};

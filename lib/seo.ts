import type { Metadata } from "next";
import { SITE } from "@/lib/data";

/* =====================================================================
   SEO HELPERS — page metadata. Structured-data builders live in
   lib/schema.ts and are re-exported here so older imports keep working.
   ===================================================================== */

export {
  LD_ID,
  SITE_DESCRIPTION,
  abs,
  breadcrumbLd,
  doctorPath,
  doctorSlug,
  faqLd,
  ldJson,
  personLd,
  physicianLd,
  siteGraphLd,
  webPageLd,
} from "@/lib/schema";

/** Bump this when page text changes, so sitemap <lastmod> dates stay honest. */
export const CONTENT_UPDATED = new Date("2026-12-21T00:00:00+05:30");

/** Brand suffix added to every page title by the root layout's title.template. */
export const TITLE_SUFFIX = ` | ${SITE.short}`;

/** The default 1200×630 share image (app/opengraph-image.tsx). */
export const DEFAULT_OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name}, dental clinic in Whitefield, Bengaluru` };

/** URL of the generated 1200×630 share card for a page title. */
export const ogCardUrl = (title: string) => `/og?title=${encodeURIComponent(title)}`;

/**
 * Unique metadata for one page: title, description, canonical URL,
 * Open Graph and Twitter Card.
 *
 * `title` is WITHOUT the brand — the root layout's template appends
 * " | SmileNest". Pass `absoluteTitle` to use a title exactly as given.
 * Aim for 50–60 characters in total and a 120–160 character description.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
  noindex = false,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** A 1200×630 social image file. Leave empty to use the generated card with the page title. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title}${TITLE_SUFFIX}`;
  // A page-specific 1200×630 share card (app/og/route.tsx) with this page's title.
  // `image` (a real 1200×630 file, e.g. a blog cover) overrides it.
  const images = image
    ? [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }]
    : [{ url: ogCardUrl(title), width: 1200, height: 630, alt: imageAlt ?? `${title} — ${SITE.name}` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [images[0].url],
    },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

import type { Metadata } from "next";
import { SERVICES, SITE, TEAM } from "@/lib/data";

/* =====================================================================
   SEO HELPERS
   One place for page metadata and the structured data (JSON-LD) that
   describes the clinic to search engines and AI assistants. Everything
   here is built from lib/data.ts, so the facts stay consistent across
   pages, sitemaps and /llms.txt.
   ===================================================================== */

/** Bump this when page text changes, so sitemap <lastmod> dates stay honest. */
export const CONTENT_UPDATED = new Date("2026-12-05T00:00:00+05:30");

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE.url}${path === "/" ? "" : path}`);

/* Stable IDs so every page's structured data points at the same entities. */
export const LD_ID = {
  clinic: `${SITE.url}/#clinic`,
  website: `${SITE.url}/#website`,
  doctor: (slug: string) => `${SITE.url}/team#${slug}`,
};

export const doctorSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/^dr\.?\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const SITE_DESCRIPTION =
  "SmileNest Dental Clinic is a family-friendly dental clinic in Whitefield, Bengaluru. Specialist dentists Dr. Moumita Chakraborty (Prosthodontist & Implantologist) and Dr. Urvashi Singh (Periodontist & Laser Specialist) offer implants, root canals, orthodontics, whitening, laser dentistry, gum care and pediatric dentistry. Open 7 days.";

/**
 * Unique metadata for one page: title, description, canonical URL,
 * Open Graph and Twitter Card. Without this, a page that only sets a
 * title would share the home page's social preview and og:url.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Social image; defaults to the site-wide generated share image. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  // A page that sets its own openGraph no longer inherits app/opengraph-image, so fall back to it explicitly.
  const images = image
    ? [{ url: image, alt: imageAlt ?? title }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name} — ${SITE.tagline}` }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: "en_IN",
      url: path,
      title: `${title} | ${SITE.short}`,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.short}`,
      description,
      images: [images[0].url],
    },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

/* ---------- Structured data ---------- */

const address = {
  "@type": "PostalAddress",
  streetAddress: SITE.address.line1,
  addressLocality: `${SITE.address.area}, ${SITE.address.city}`,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postal,
  addressCountry: SITE.address.country,
};

export function personLd(d: (typeof TEAM)[number]) {
  return {
    "@type": "Person",
    "@id": LD_ID.doctor(doctorSlug(d.name)),
    name: d.name,
    jobTitle: d.role,
    honorificSuffix: d.qual,
    description: d.bio,
    knowsAbout: d.specialities,
    image: abs(d.image),
    worksFor: { "@id": LD_ID.clinic },
    url: `${SITE.url}/team`,
  };
}

/** Site-wide graph: the clinic (a Dentist, which is a LocalBusiness), the website and the doctors. */
export function siteGraphLd(areasServed: string[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": LD_ID.clinic,
        name: SITE.name,
        alternateName: SITE.short,
        slogan: SITE.tagline,
        description: SITE_DESCRIPTION,
        url: SITE.url,
        logo: abs("/logo.png"),
        image: [abs("/opengraph-image"), abs("/images/clinic/clinic-interior.jpg")],
        telephone: SITE.phone,
        email: SITE.email,
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        address,
        geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        hasMap: SITE.mapLink,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "appointments",
          telephone: SITE.phone,
          email: SITE.email,
          areaServed: "IN",
          availableLanguage: ["en"],
        },
        areaServed: areasServed.map((a) => ({ "@type": "Place", name: `${a}, Bengaluru` })),
        medicalSpecialty: ["Dentistry"],
        employee: TEAM.map((d) => ({ "@id": LD_ID.doctor(doctorSlug(d.name)) })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Dental services",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", "@id": `${abs(`/services/${s.slug}`)}#service`, name: s.name, url: abs(`/services/${s.slug}`) },
          })),
        },
        ...(Object.values(SITE.social).some(Boolean) ? { sameAs: Object.values(SITE.social).filter(Boolean) } : {}),
      },
      {
        "@type": "WebSite",
        "@id": LD_ID.website,
        url: SITE.url,
        name: SITE.name,
        inLanguage: "en-IN",
        publisher: { "@id": LD_ID.clinic },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/blog?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
      ...TEAM.map(personLd),
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** A simple WebPage-type node (AboutPage, ContactPage, CollectionPage…) tied to the site graph. */
export function webPageLd(type: string, path: string, name: string, description: string, extra: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": LD_ID.website },
    about: { "@id": LD_ID.clinic },
    ...extra,
  };
}

/** Safe JSON for a <script type="application/ld+json"> block (no `</script>` break-out). */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

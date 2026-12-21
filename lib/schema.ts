import { SERVICES, SITE, TEAM, type Doctor, type Service } from "@/lib/data";
import { PRICE_RANGE, socialLinks } from "@/lib/site-config";

/* =====================================================================
   STRUCTURED DATA (schema.org JSON-LD) — typed builders.
   The root layout prints ONE site-wide @graph (WebSite + the clinic +
   the doctors). Pages add their own nodes (breadcrumbs, FAQ, procedure,
   article…) and point at the shared entities by @id, so nothing is
   duplicated. Render with <JsonLd data={…} /> (components/JsonLd.tsx).

   No AggregateRating / Review markup on purpose: Google ignores (and can
   penalise) self-collected "self-serving" reviews on a business's own site.
   ===================================================================== */

export type JsonLdNode = { "@type": string | string[]; "@id"?: string; [key: string]: unknown };
export type JsonLdDoc = (JsonLdNode & { "@context"?: string }) | { "@context": string; "@graph": JsonLdNode[] };

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE.url}${path === "/" ? "" : path}`);

export const doctorSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/^dr\.?\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Stable IDs so every page's structured data points at the same entities. */
export const LD_ID = {
  clinic: `${SITE.url}/#clinic`,
  website: `${SITE.url}/#website`,
  doctor: (slug: string) => `${SITE.url}/doctors/${slug}#person`,
  procedure: (slug: string) => `${SITE.url}/services/${slug}#service`,
  webpage: (path: string) => `${abs(path)}#webpage`,
};

export const doctorPath = (d: Pick<Doctor, "name">) => `/doctors/${doctorSlug(d.name)}`;

export const SITE_DESCRIPTION =
  "SmileNest Dental Clinic is a family-friendly dental clinic in Whitefield, Bengaluru. Specialist dentists Dr. Moumita Chakraborty (Prosthodontist & Implantologist) and Dr. Urvashi Singh (Periodontist & Laser Specialist) offer implants, root canals, orthodontics, whitening, laser dentistry, gum care and pediatric dentistry. Open 7 days.";

/** Areas listed in the clinic's `areaServed`. */
export const SCHEMA_AREAS = ["Whitefield", "Palm Meadows", "Varthur", "Brookefield", "ITPL", "Marathahalli", "Kadugodi", "Hope Farm", "Nallurhalli"];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: SITE.address.line1,
  addressLocality: `${SITE.address.area}, ${SITE.address.city}`,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postal,
  addressCountry: SITE.address.country,
};

/** A dental specialty for one doctor, from their role. */
function specialtyFor(d: Doctor) {
  const r = d.role.toLowerCase();
  const out = ["https://schema.org/Dentistry"];
  if (r.includes("prosthodont")) out.push("Prosthodontics");
  if (r.includes("implant")) out.push("Oral implantology");
  if (r.includes("periodont")) out.push("Periodontics");
  if (r.includes("laser")) out.push("Laser dentistry");
  return out;
}

/** Services a doctor is linked to in lib/data.ts. */
export const servicesFor = (d: Doctor) => SERVICES.filter((s) => s.doctors?.includes(d.name));

/** A doctor: Person + Physician (schema.org's medical-practitioner type). */
export function physicianLd(d: Doctor): JsonLdNode {
  const path = doctorPath(d);
  return {
    "@type": ["Person", "Physician"],
    "@id": LD_ID.doctor(doctorSlug(d.name)),
    name: d.name,
    jobTitle: d.role,
    honorificSuffix: d.qual,
    description: d.bio,
    knowsAbout: d.specialities,
    medicalSpecialty: specialtyFor(d),
    image: abs(d.image),
    url: abs(path),
    worksFor: { "@id": LD_ID.clinic },
    memberOf: { "@id": LD_ID.clinic },
    address: postalAddress,
    telephone: SITE.phone,
    ...(servicesFor(d).length ? { availableService: servicesFor(d).map((s) => ({ "@id": LD_ID.procedure(s.slug) })) } : {}),
    // alumniOf intentionally omitted — add it once the colleges are published on the site.
  };
}

/** @deprecated kept for older imports — same as physicianLd. */
export const personLd = physicianLd;

/** The clinic itself. */
export function clinicLd(areasServed: string[] = SCHEMA_AREAS): JsonLdNode {
  const sameAs = socialLinks().map((s) => s.url);
  return {
    "@type": ["Dentist", "MedicalClinic", "MedicalBusiness", "LocalBusiness"],
    "@id": LD_ID.clinic,
    name: SITE.name,
    alternateName: SITE.short,
    slogan: SITE.tagline,
    description: SITE_DESCRIPTION,
    url: SITE.url,
    logo: { "@type": "ImageObject", url: abs("/logo.png") },
    image: [abs("/opengraph-image"), abs("/images/clinic/clinic-interior.jpg"), abs("/images/clinic/reception.jpg")],
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: PRICE_RANGE,
    currenciesAccepted: "INR",
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapLink,
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS, opens: "10:00", closes: "20:00" }],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "appointments",
      telephone: SITE.phone,
      email: SITE.email,
      areaServed: "IN",
      availableLanguage: ["en"],
    },
    areaServed: areasServed.map((a) => ({ "@type": "Place", name: `${a}, Bengaluru` })),
    medicalSpecialty: ["https://schema.org/Dentistry"],
    availableService: SERVICES.map((s) => ({ "@id": LD_ID.procedure(s.slug) })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dental services",
      itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@id": LD_ID.procedure(s.slug) } })),
    },
    employee: TEAM.map((d) => ({ "@id": LD_ID.doctor(doctorSlug(d.name)) })),
    member: TEAM.map((d) => ({ "@id": LD_ID.doctor(doctorSlug(d.name)) })),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Light-weight procedure nodes so the clinic's availableService ids resolve on every page. */
function procedureStub(s: Service): JsonLdNode {
  return { "@type": ["MedicalProcedure", "Service"], "@id": LD_ID.procedure(s.slug), name: s.name, url: abs(`/services/${s.slug}`) };
}

/** Site-wide graph printed once by the root layout. */
export function siteGraphLd(areasServed: string[] = SCHEMA_AREAS) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": LD_ID.website,
        url: SITE.url,
        name: SITE.name,
        inLanguage: "en-IN",
        publisher: { "@id": LD_ID.clinic },
        // The blog has a real search (/blog?q=…), so a SearchAction is accurate.
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/blog?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
      clinicLd(areasServed),
      ...TEAM.map(physicianLd),
      ...SERVICES.map(procedureStub),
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

/** A WebPage-type node (AboutPage, ContactPage, CollectionPage…) tied to the site graph. */
export function webPageLd(type: string, path: string, name: string, description: string, extra: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": LD_ID.webpage(path),
    url: abs(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": LD_ID.website },
    about: { "@id": LD_ID.clinic },
    ...extra,
  };
}

/** Full procedure node for one service page. */
export function medicalProcedureLd(
  s: Service,
  opts: { description: string; reviewer?: Doctor; aftercare?: string[]; lastReviewed?: string },
) {
  const url = abs(`/services/${s.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalProcedure", "Service"],
    "@id": LD_ID.procedure(s.slug),
    name: s.name,
    serviceType: s.name,
    category: `${s.category} dentistry`,
    description: opts.description,
    url,
    image: abs(s.image),
    howPerformed: s.steps.map((st) => `${st.title}: ${st.text}`).join(" "),
    ...(opts.aftercare?.length ? { followup: opts.aftercare.join(" ") } : {}),
    medicalSpecialty: "https://schema.org/Dentistry",
    provider: { "@id": LD_ID.clinic },
    ...(s.doctors?.length
      ? { performer: TEAM.filter((d) => s.doctors?.includes(d.name)).map((d) => ({ "@id": LD_ID.doctor(doctorSlug(d.name)) })) }
      : {}),
    areaServed: SCHEMA_AREAS.map((a) => ({ "@type": "Place", name: `${a}, Bengaluru` })),
    audience: { "@type": "PeopleAudience", audienceType: "Children, adults and families" },
    mainEntityOfPage: {
      "@type": "MedicalWebPage",
      "@id": LD_ID.webpage(`/services/${s.slug}`),
      url,
      ...(opts.reviewer ? { reviewedBy: { "@id": LD_ID.doctor(doctorSlug(opts.reviewer.name)) } } : {}),
      ...(opts.lastReviewed ? { lastReviewed: opts.lastReviewed } : {}),
    },
  };
}

/** Safe JSON for a <script type="application/ld+json"> block (no `</script>` break-out). */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

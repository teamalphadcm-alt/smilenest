/* Shapes for the long-form SEO copy that extends lib/data.ts.
   Copy marked `// SEO-DRAFT: review with clinic` was drafted for search
   and has not yet been approved by the clinic — review before relying on it. */

export type FAQ = { q: string; a: string };

/** Extra long-form content for one /services/<slug> page. */
export type ServiceExtra = {
  /** 2 paragraphs. The first must contain the main keyword (e.g. "dental implants in Whitefield") in its first 100 words. */
  overview: [string, string];
  /** "Who is it for?" — 4–6 short bullet points. */
  whoFor: string[];
  /** Recovery & aftercare — 4–6 bullet points. */
  aftercare: string[];
  /** What the cost depends on — 4–6 bullet points. Never a price or a range. */
  costFactors: string[];
  /** Extra FAQs that do NOT repeat the service's existing FAQs in lib/data.ts. 4–5 items. */
  extraFaqs: FAQ[];
};

/** One location landing page at /dentist-in-<slug>. */
export type Location = {
  /** URL part after "dentist-in-", e.g. "palm-meadows". */
  slug: string;
  /** Display name, e.g. "Palm Meadows". */
  name: string;
  /** <title> without the brand suffix: 38–48 characters, keyword first. */
  title: string;
  /** Meta description, 120–160 characters. */
  metaDescription: string;
  /** Short hero sub-heading, one sentence. */
  sub: string;
  /** 2–3 intro paragraphs. The first must contain "dentist near <name>" or "dentist in <name>" in its first 100 words. */
  intro: string[];
  /** Rough travel note, e.g. "About 3 km — roughly 10–15 minutes by car outside peak hours". */
  distance: string;
  /** Step-by-step directions from the area to the clinic. 3–5 steps. */
  directions: string[];
  /** Well-known landmarks in or near the area (no businesses that compete with the clinic). 3–5. */
  landmarks: string[];
  /** Main roads used to reach the clinic. 2–4. */
  roads: string[];
  /** Why these services matter to people in this area — 2–3 sentences. */
  servicesNote: string;
  /** 4–6 service slugs from lib/data.ts SERVICES most relevant to this area's residents. */
  services: string[];
  /** 4–5 location-specific FAQs. */
  faqs: FAQ[];
};

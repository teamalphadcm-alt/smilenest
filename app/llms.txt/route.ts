import { AREAS_SERVED, FAQS, SERVICES, SITE, TEAM, WHY_US } from "@/lib/data";
import { sitemapPosts } from "@/lib/cms/public";
import { SITE_DESCRIPTION } from "@/lib/seo";
import { LOCATIONS } from "@/lib/content/locations";
import { doctorPath } from "@/lib/schema";

/* /llms.txt — a plain-Markdown summary of the clinic for AI assistants and
   answer engines (https://llmstxt.org). Generated from lib/data.ts and the
   live blog posts, so it never drifts from what the website says. */

export const revalidate = 60;

const u = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

export async function GET() {
  const posts = await sitemapPosts();
  const cats = ["Preventive", "Restorative", "Cosmetic", "Specialist"] as const;

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## About",
    "",
    `- Business: ${SITE.name} (${SITE.short}), a family dental clinic.`,
    `- Location: ${SITE.address.line1}, ${SITE.address.area}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postal}, India.`,
    `- Areas served: ${AREAS_SERVED.join(", ")} (Bengaluru).`,
    `- Opening hours: ${SITE.hours.map((h) => `${h.day}, ${h.time}`).join("; ")}.`,
    `- Patients: children, adults and families.`,
    `- Website purpose: information about dental treatments, the clinic's dentists and dental health, and booking appointments.`,
    "",
    "## Contact",
    "",
    `- Phone / WhatsApp: ${SITE.phone}`,
    `- Email: ${SITE.email}`,
    `- Book an appointment: ${u("/contact")}`,
    `- Map: ${SITE.mapLink}`,
    "",
    "## Dentists",
    "",
    ...TEAM.map((d) => `- ${d.name} (${d.qual}) — ${d.role}. Special interests: ${d.specialities.join(", ")}.`),
    ...TEAM.map((d) => `- Profile of ${d.name}: ${u(doctorPath(d))}`),
    `- All dentists: ${u("/team")}`,
    "",
    "## What makes the clinic different",
    "",
    ...WHY_US.map((w) => `- ${w.title}: ${w.text}`),
    "",
    "## Services",
    "",
    ...cats.flatMap((c) => [
      `### ${c}`,
      "",
      ...SERVICES.filter((s) => s.category === c).map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.short}`),
      "",
    ]),
    "## Key pages",
    "",
    `- [Home](${u("/")})`,
    `- [About the clinic](${u("/about")})`,
    `- [All dental services](${u("/services")})`,
    `- [Our dentists](${u("/team")})`,
    `- [Results & gallery](${u("/results")})`,
    `- [Patient testimonials](${u("/testimonials")})`,
    `- [Dental FAQs](${u("/faq")})`,
    `- [Contact & directions](${u("/contact")})`,
    `- [Dentist in Whitefield — location, hours, nearby areas](${u("/dentist-in-whitefield")})`,
    `- [Dental health blog](${u("/blog")})`,
    "",
    "## Areas served (location pages)",
    "",
    `- [Dentist in Whitefield](${u("/dentist-in-whitefield")})`,
    ...LOCATIONS.map((l) => `- [${l.title}](${u(`/dentist-in-${l.slug}`)}): ${l.distance}.`),
    "",
    "## Common questions",
    "",
    ...FAQS.map((f) => `- ${f.q} ${f.a}`),
    "",
    ...(posts.length
      ? ["## Articles", "", ...posts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)})`), ""]
      : []),
    "## Optional",
    "",
    `- [XML sitemap index](${u("/sitemap.xml")})`,
    `- [Human-readable site map](${u("/site-map")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

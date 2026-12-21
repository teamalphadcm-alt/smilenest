import "server-only";
import { GALLERY, GALLERY_PHOTOS, IMG, SERVICES, TEAM } from "@/lib/data";
import { sitemapCategories, sitemapPosts } from "@/lib/cms/public";
import { CONTENT_UPDATED, abs } from "@/lib/seo";
import { LOCATIONS } from "@/lib/content/locations";
import { doctorPath } from "@/lib/schema";

/* =====================================================================
   XML SITEMAPS
   /sitemap.xml is an index pointing at five child sitemaps. Only public,
   indexable, canonical URLs are listed: no admin pages, no search or tag
   filters, no drafts, future scheduled posts or noindex posts.
   ===================================================================== */

export const CHILD_SITEMAPS = ["pages", "services", "blog", "images", "categories"] as const;
export type ChildSitemap = (typeof CHILD_SITEMAPS)[number];

type Entry = {
  path: string;
  lastmod: Date;
  changefreq?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
  images?: { src: string; title?: string }[];
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const latest = (...dates: Date[]) => new Date(Math.max(...dates.map((d) => d.getTime())));

/* ---------- Entries per child sitemap ---------- */

/** Main static pages. (Services and blog have their own sitemaps.) */
async function pages(): Promise<Entry[]> {
  const posts = await sitemapPosts();
  const newest = latest(CONTENT_UPDATED, ...posts.map((p) => p.updatedAt));
  return [
    { path: "/", lastmod: newest, changefreq: "weekly", priority: 1 },
    { path: "/about", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.8 },
    { path: "/team", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.7 },
    { path: "/contact", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.9 },
    { path: "/dentist-in-whitefield", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.9 },
    { path: "/results", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.7 },
    { path: "/testimonials", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.6 },
    { path: "/faq", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.7 },
    { path: "/site-map", lastmod: newest, changefreq: "monthly", priority: 0.3 },
    ...TEAM.map((d) => ({ path: doctorPath(d), lastmod: CONTENT_UPDATED, changefreq: "monthly" as const, priority: 0.7 })),
    ...LOCATIONS.map((l) => ({ path: `/dentist-in-${l.slug}`, lastmod: CONTENT_UPDATED, changefreq: "monthly" as const, priority: 0.8 })),
  ];
}

async function services(): Promise<Entry[]> {
  return [
    { path: "/services", lastmod: CONTENT_UPDATED, changefreq: "monthly", priority: 0.9 },
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, lastmod: CONTENT_UPDATED, changefreq: "monthly" as const, priority: 0.85 })),
  ];
}

async function blog(): Promise<Entry[]> {
  const posts = await sitemapPosts();
  const newest = latest(CONTENT_UPDATED, ...posts.map((p) => p.updatedAt));
  return [
    { path: "/blog", lastmod: newest, changefreq: "weekly", priority: 0.8 },
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.updatedAt, changefreq: "monthly" as const, priority: 0.6 })),
  ];
}

/** Blog category landing pages (the only category-style pages the site has). */
async function categories(): Promise<Entry[]> {
  const cats = await sitemapCategories();
  return cats.map((c) => ({
    path: `/blog?category=${encodeURIComponent(c.slug)}`,
    lastmod: c.updatedAt,
    changefreq: "weekly" as const,
    priority: 0.5,
  }));
}

/** Important images, attached to the page each one appears on. */
async function images(): Promise<Entry[]> {
  const posts = await sitemapPosts();
  const img = (src: string, title?: string) => ({ src, title });
  return [
    {
      path: "/",
      lastmod: CONTENT_UPDATED,
      images: [img(IMG.clinic, "SmileNest Dental Clinic, Whitefield"), img(IMG.kids, "Kids dentistry at SmileNest"), ...GALLERY.map((g) => img(g.src, g.alt))],
    },
    { path: "/about", lastmod: CONTENT_UPDATED, images: [img(IMG.clinic, "Inside SmileNest Dental Clinic"), img(IMG.treatmentRoom, "Treatment room")] },
    { path: "/team", lastmod: CONTENT_UPDATED, images: TEAM.map((d) => img(d.image, `${d.name}, ${d.role}`)) },
    ...TEAM.map((d) => ({ path: doctorPath(d), lastmod: CONTENT_UPDATED, images: [img(d.image, `${d.name}, ${d.role}`)] })),
    { path: "/contact", lastmod: CONTENT_UPDATED, images: [img(IMG.reception, "SmileNest reception")] },
    { path: "/dentist-in-whitefield", lastmod: CONTENT_UPDATED, images: [img(IMG.clinic, "SmileNest Dental Clinic, Whitefield")] },
    { path: "/results", lastmod: CONTENT_UPDATED, images: [...GALLERY, ...GALLERY_PHOTOS].map((g) => img(g.src, g.alt)) },
    { path: "/services", lastmod: CONTENT_UPDATED, images: SERVICES.map((s) => img(s.image, s.name)) },
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, lastmod: CONTENT_UPDATED, images: [img(s.image, `${s.name} at SmileNest`)] })),
    ...posts
      .filter((p) => p.coverImage)
      .map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.updatedAt, images: [img(p.coverImage as string, p.title)] })),
  ];
}

const BUILDERS: Record<ChildSitemap, () => Promise<Entry[]>> = { pages, services, blog, images, categories };

/** Every indexable page URL with the child sitemap it is listed in (images sitemap excluded). */
export async function sitemapPageList() {
  const names = CHILD_SITEMAPS.filter((n) => n !== "images");
  const lists = await Promise.all(names.map(async (n) => (await BUILDERS[n]()).map((e) => ({ url: abs(e.path), sitemap: `sitemap-${n}.xml` }))));
  return lists.flat();
}

/* ---------- XML ---------- */

function urlset(entries: Entry[], withImages: boolean) {
  const ns = withImages ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' : "";
  const body = entries
    .map((e) => {
      const parts = [`    <loc>${esc(abs(e.path))}</loc>`, `    <lastmod>${e.lastmod.toISOString()}</lastmod>`];
      if (e.changefreq) parts.push(`    <changefreq>${e.changefreq}</changefreq>`);
      if (e.priority !== undefined) parts.push(`    <priority>${e.priority.toFixed(1)}</priority>`);
      if (withImages)
        for (const im of e.images ?? []) {
          parts.push(`    <image:image>\n      <image:loc>${esc(abs(im.src))}</image:loc>\n    </image:image>`);
        }
      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${ns}>\n${body}\n</urlset>\n`;
}

export async function childSitemapXml(name: ChildSitemap) {
  return urlset(await BUILDERS[name](), name === "images");
}

export async function sitemapIndexXml() {
  // Each child's lastmod is the newest lastmod inside it.
  const items = await Promise.all(
    CHILD_SITEMAPS.map(async (name) => {
      const entries = await BUILDERS[name]();
      const lastmod = entries.length ? latest(...entries.map((e) => e.lastmod)) : CONTENT_UPDATED;
      return `  <sitemap>\n    <loc>${esc(abs(`/sitemap-${name}.xml`))}</loc>\n    <lastmod>${lastmod.toISOString()}</lastmod>\n  </sitemap>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`;
}

export function xmlResponse(xml: string) {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

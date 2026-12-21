import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site";
import { Reveal } from "@/components/motion";
import { SERVICES, SITE, TEAM } from "@/lib/data";
import { LOCATION_LINKS } from "@/lib/content/location-list";
import { doctorPath } from "@/lib/schema";
import { sitemapCategories, sitemapPosts } from "@/lib/cms/public";

/* Human-readable site map — every page on one screen, for visitors (the
   XML version for search engines is /sitemap.xml). */

export const revalidate = 60;

export const metadata: Metadata = pageMeta({
  title: "Site Map: All Pages & Dental Treatments",
  description:
    "All pages on the SmileNest Dental Clinic website: dental treatments in Whitefield, our dentists, areas we serve, patient results, FAQs and dental articles.",
  path: "/site-map",
});

const MAIN = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About SmileNest" },
  { href: "/team", label: "Our dentists" },
  { href: "/services", label: "All dental services" },
  { href: "/results", label: "Results & gallery" },
  { href: "/testimonials", label: "Patient testimonials" },
  { href: "/faq", label: "FAQs" },
  { href: "/blog", label: "Dental health blog" },
  { href: "/contact", label: "Contact & directions" },
];

const DOCTORS = TEAM.map((d) => ({ href: doctorPath(d), label: `${d.name}, ${d.role}` }));
const AREAS = LOCATION_LINKS.map((l) => ({ href: l.href, label: `Dentist in ${l.name}` }));

const CATEGORIES = ["Preventive", "Restorative", "Cosmetic", "Specialist"] as const;

function LinkList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="space-y-1">
      {items.map((it) => (
        <li key={it.href}>
          <Link
            href={it.href}
            className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[15px] text-ink transition-colors hover:bg-white hover:text-brand-dark"
          >
            {it.label}
            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/25 transition-all group-hover:rotate-45 group-hover:text-brand-dark" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Group({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  return (
    <Reveal delay={delay} className="rounded-[26px] bg-white/60 p-5 ring-1 ring-ink/5 md:p-6">
      <h2 className="mb-3 px-3 font-serif text-2xl text-ink">{title}</h2>
      {children}
    </Reveal>
  );
}

export default async function SiteMapPage() {
  const [posts, blogCats] = await Promise.all([sitemapPosts(), sitemapCategories()]);
  return (
    <>
      <PageHero
        eyebrow="Site map"
        crumb="Site map"
        title={
          <>
            Everything on <em className="text-brand-dark">one page</em>
          </>
        }
        sub="Find any treatment, page or article on the SmileNest Dental Clinic website."
      />
      <section className="px-5 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Group title="Main pages">
            <LinkList items={MAIN} />
          </Group>

          <Group title="Our dentists">
            <LinkList items={DOCTORS} />
          </Group>

          <Group title="Areas we serve">
            <LinkList items={AREAS} />
          </Group>

          {CATEGORIES.map((cat, i) => {
            const items = SERVICES.filter((s) => s.category === cat);
            if (!items.length) return null;
            return (
              <Group key={cat} title={`${cat} dentistry`} delay={0.05 * (i + 1)}>
                <LinkList items={items.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))} />
              </Group>
            );
          })}

          {blogCats.length > 0 && (
            <Group title="Blog topics" delay={0.1}>
              <LinkList items={blogCats.map((c) => ({ href: `/blog?category=${encodeURIComponent(c.slug)}`, label: c.name }))} />
            </Group>
          )}

          {posts.length > 0 && (
            <Group title="Blog articles" delay={0.1}>
              <LinkList items={posts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title }))} />
            </Group>
          )}
        </div>
      </section>
    </>
  );
}

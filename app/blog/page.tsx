import type { Metadata } from "next";
import { BlogList } from "@/components/blog";
import { CTABanner } from "@/components/sections";
import { SITE } from "@/lib/data";
import { categoriesWithPosts, listLivePosts } from "@/lib/cms/public";
import { LD_ID, abs, breadcrumbLd, ldJson, pageMeta } from "@/lib/seo";

type Search = { q?: string; category?: string; tag?: string; page?: string };

export async function generateMetadata({ searchParams }: { searchParams: Promise<Search> }): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = !!(sp.q || sp.tag || (sp.page && sp.page !== "1"));
  const cat = sp.category ? (await categoriesWithPosts()).find((c) => c.slug === sp.category) : undefined;
  // Category pages are real landing pages with their own title; an unknown category isn't.
  const meta = cat
    ? pageMeta({
        title: `${cat.name}: Dental Tips from Whitefield Dentists`,
        description: `${cat.name} articles from the specialist dentists at SmileNest Dental Clinic, Whitefield, Bengaluru: practical advice, treatment guides and answers to common questions.`,
        path: `/blog?category=${encodeURIComponent(cat.slug)}`,
      })
    : pageMeta({
        title: "Dental Health Blog by Whitefield Dentists",
        description:
          "Dental care tips and treatment guides from the specialists at SmileNest, Whitefield, Bengaluru: implants, root canals, gum health, kids' teeth and more.",
        path: "/blog",
      });
  // Search results, tag filters, deep pages and unknown categories shouldn't compete with the main listing.
  if (filtered || (sp.category && !cat)) meta.robots = { index: false, follow: true };
  return meta;
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 100) || undefined;
  const category = sp.category?.slice(0, 90) || undefined;
  const tag = sp.tag?.slice(0, 90) || undefined;
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);

  const [{ posts, total, pages }, categories] = await Promise.all([
    listLivePosts({ q, category, tag, page }),
    categoriesWithPosts(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${abs("/blog")}#blog`,
    name: `${SITE.short} Dental Blog`,
    url: abs("/blog"),
    inLanguage: "en-IN",
    publisher: { "@id": LD_ID.clinic },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE.url}/blog/${p.slug}`,
      datePublished: p.date,
      author: { "@type": "Person", name: p.author },
    })),
  };

  const activeCat = category ? categories.find((c) => c.slug === category) : undefined;
  const crumbs = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    ...(activeCat ? [{ name: activeCat.name, path: `/blog?category=${encodeURIComponent(activeCat.slug)}` }] : []),
  ]);

  return (
    <>
      {/* Visible hero removed; keep one page heading for search engines and screen readers. */}
      <h1 className="sr-only">SmileNest blog — dental health tips from Whitefield dentists</h1>
      <h2 className="sr-only">Latest dental health articles</h2>
      <BlogList
        posts={posts}
        categories={categories.map((c) => ({ name: c.name, slug: c.slug, count: c._count.posts }))}
        q={q}
        category={category}
        tag={tag}
        page={page}
        pages={pages}
        total={total}
      />
      <CTABanner title="Have a question about your teeth?" sub="Book a consultation or send us a WhatsApp message — we're happy to help." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([jsonLd, crumbs]) }} />
    </>
  );
}

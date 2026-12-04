import type { Metadata } from "next";
import { BlogList } from "@/components/blog";
import { CTABanner } from "@/components/sections";
import { SITE } from "@/lib/data";
import { categoriesWithPosts, listLivePosts } from "@/lib/cms/public";

type Search = { q?: string; category?: string; tag?: string; page?: string };

export async function generateMetadata({ searchParams }: { searchParams: Promise<Search> }): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = !!(sp.q || sp.tag || (sp.page && sp.page !== "1"));
  return {
    title: "Dental Health Blog — Tips from Whitefield Dentists",
    description:
      "Dental care tips and treatment guides from the specialists at SmileNest Dental Clinic, Whitefield, Bengaluru — implants, root canals, gum health, kids' teeth and more.",
    alternates: { canonical: sp.category && !filtered ? `/blog?category=${encodeURIComponent(sp.category)}` : "/blog" },
    // Search results and deep pages shouldn't compete with the main listing.
    ...(filtered ? { robots: { index: false, follow: true } } : {}),
  };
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
    name: `${SITE.short} Dental Blog`,
    url: `${SITE.url}/blog`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE.url}/blog/${p.slug}`,
      datePublished: p.date,
      author: { "@type": "Person", name: p.author },
    })),
  };

  return (
    <>
      {/* Visible hero removed; keep one page heading for search engines and screen readers. */}
      <h1 className="sr-only">SmileNest blog — dental health tips from Whitefield dentists</h1>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

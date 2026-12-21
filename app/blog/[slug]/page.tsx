import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { PostArticle } from "@/components/PostArticle";
import { getLivePost, relatedPosts } from "@/lib/cms/public";
import { ogCardUrl } from "@/lib/seo";

/* Blog articles come from the database. Pages are cached and refreshed
   at most every 60 s (and immediately when a post is saved in the admin),
   which is also how scheduled posts appear on time. */
export const revalidate = 60;

// Build no pages ahead of time; each article is rendered on first visit, then cached.
export function generateStaticParams() {
  return [];
}

const load = cache((slug: string) => getLivePost(slug));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await load(slug);
  if (!p) return {};
  const title = p.seoTitle || p.title;
  const description = p.seoDescription || p.excerpt;
  const image = p.ogImage || p.coverImage;
  return {
    // Posts' own SEO title wins; otherwise "<title> | SmileNest" (shorter suffix keeps more titles under 60 chars).
    title: { absolute: p.seoTitle ? p.seoTitle : `${p.title} | SmileNest` },
    description,
    keywords: p.seoKeywords,
    authors: [{ name: p.authorName }],
    alternates: { canonical: p.canonicalUrl || `/blog/${p.slug}` },
    robots: p.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      siteName: "SmileNest Dental Clinic",
      locale: "en_IN",
      title,
      description,
      url: `/blog/${p.slug}`,
      publishedTime: p.publishAt?.toISOString(),
      modifiedTime: p.updatedAt.toISOString(),
      authors: [p.authorName],
      section: p.category?.name,
      tags: p.tags.map((t) => t.name),
      images: image ? [{ url: image, alt: p.coverAlt || p.title }] : [{ url: ogCardUrl(p.title), width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image || ogCardUrl(p.title)] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await load(slug);
  if (!post) notFound();
  const related = await relatedPosts(post);
  return <PostArticle post={post} related={related} />;
}

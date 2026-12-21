import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { PostArticle } from "@/components/PostArticle";
import { getLivePost, liveSlugs, relatedPosts } from "@/lib/posts";
import { ogCardUrl } from "@/lib/seo";

/* Blog articles come from the code in lib/posts/. Every live post is built
   ahead of time; pages re-check every 60 s so a post dated in the future
   appears on its day without a new deploy. */
export const revalidate = 60;

export function generateStaticParams() {
  return liveSlugs().map((slug) => ({ slug }));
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

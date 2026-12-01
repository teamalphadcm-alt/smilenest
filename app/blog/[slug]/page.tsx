import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";
import { MorePosts, PostBody } from "@/components/blog";
import { ServiceThumb } from "@/components/ServiceThumb";
import { CTABanner, Eyebrow, Reveal, SmartImage } from "@/components/site";
import { SERVICES, SITE, TEAM } from "@/lib/data";
import { POSTS, formatDate, getPost } from "@/lib/blog";

/* One page per entry in POSTS (lib/blog.ts). */

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.metaDescription,
    keywords: p.keywords,
    authors: [{ name: p.author }],
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.metaDescription,
      url: `/blog/${p.slug}`,
      publishedTime: p.date,
      authors: [p.author],
      images: [p.image],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const author = TEAM.find((d) => d.name === p.author);
  const related = SERVICES.filter((s) => p.related?.includes(s.slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.metaDescription,
    image: `${SITE.url}${p.image}`,
    datePublished: p.date,
    dateModified: p.date,
    author: { "@type": "Person", name: p.author, jobTitle: author?.role },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } },
    mainEntityOfPage: `${SITE.url}/blog/${p.slug}`,
    keywords: p.keywords.join(", "),
  };

  return (
    <>
      <article>
        <header className="bg-peach-wash relative overflow-hidden px-5 pb-12 pt-32 md:px-8 md:pb-16 md:pt-44">
          <div className="animate-blob pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <Reveal>
              <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
                <Link href="/" className="hover:text-ink">Home</Link>
                <span aria-hidden>/</span>
                <Link href="/blog" className="hover:text-ink">Blog</Link>
                <span aria-hidden>/</span>
                <span className="text-ink" aria-current="page">{p.category}</span>
              </nav>
              <Eyebrow>{p.category}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 font-serif text-3xl leading-[1.12] tracking-tight text-ink sm:text-4xl md:text-6xl">{p.title}</h1>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
                {author && (
                  <span className="flex items-center gap-3">
                    <span className="relative h-10 w-10 overflow-hidden rounded-full">
                      <SmartImage src={author.image} alt={author.name} sizes="40px" className="object-top" />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{author.name}</span>
                      <span className="block text-xs">{author.qual}</span>
                    </span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> <time dateTime={p.date}>{formatDate(p.date)}</time></span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {p.readMins} min read</span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="px-5 md:px-8">
          <Reveal className="relative mx-auto -mt-2 aspect-[16/9] max-w-5xl overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgba(124,45,11,0.55)] md:mt-0">
            <SmartImage src={p.image} alt={p.title} sizes="(min-width:1024px) 1024px, 92vw" priority />
          </Reveal>
        </div>

        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <p className="font-serif text-xl leading-relaxed text-ink md:text-2xl">{p.excerpt}</p>
          <PostBody blocks={p.body} />

          {related.length > 0 && (
            <div className="mt-14 rounded-[28px] bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark">Related treatments</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex items-center gap-3 rounded-2xl bg-cream p-2.5 font-semibold text-ink transition-colors hover:bg-peach/50">
                      <ServiceThumb s={s} px={44} />
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {author && (
            <aside className="mt-8 flex flex-col gap-5 rounded-[28px] border border-brand-dark/15 p-6 sm:flex-row sm:items-center md:p-8">
              <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                <SmartImage src={author.image} alt={author.name} sizes="80px" className="object-top" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark">About the author</p>
                <p className="mt-1 font-serif text-xl text-ink">{author.name}, {author.qual}</p>
                <p className="text-sm font-medium text-cocoa">{author.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{author.bio}</p>
              </div>
            </aside>
          )}

          <p className="mt-8 text-xs leading-relaxed text-muted">
            This article is general information, not a diagnosis. Please book a consultation for advice about your own teeth.
          </p>
        </div>
      </article>

      <MorePosts exclude={p.slug} />
      <div className="pt-20" />
      <CTABanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

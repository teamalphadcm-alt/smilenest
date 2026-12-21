import Link from "next/link";
import { CalendarDays, Phone, ShieldCheck } from "lucide-react";
import { MorePosts } from "@/components/blog";
import { CTABanner } from "@/components/sections";
import { ServiceThumb } from "@/components/ServiceThumb";
import { ShareButtons } from "@/components/ShareButtons";
import { Eyebrow, Reveal, SmartImage } from "@/components/site";
import { SERVICES, SITE, TEAM, WHATSAPP_LINK, getAuthor } from "@/lib/data";
import { formatDate, type PostSummary } from "@/lib/blog-types";
import { LD_ID, doctorPath, doctorSlug, faqLd as faqLdFor, ldJson } from "@/lib/seo";
import { extractFaqs } from "@/lib/cms/faq";

/* One blog article. Used by the public post page and by the admin
   preview, so what you preview is exactly what visitors see.
   `content` must already be sanitised HTML (it is sanitised on save). */

export type ArticleData = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  coverAlt: string | null;
  publishAt: Date | null;
  updatedAt: Date;
  readMins: number;
  authorName: string;
  reviewerName?: string | null;
  reviewedAt?: Date | null;
  relatedServices: string[];
  seoDescription: string | null;
  seoKeywords: string[];
  category: { name: string; slug: string } | null;
  tags: { name: string; slug: string }[];
};

const abs = (src: string) => (src.startsWith("http") ? src : `${SITE.url}${src}`);

export function PostArticle({ post: p, related }: { post: ArticleData; related: PostSummary[] }) {
  const author = getAuthor(p.authorName);
  const reviewer = p.reviewerName ? TEAM.find((d) => d.name === p.reviewerName) : undefined;
  const faqs = extractFaqs(p.content);
  // Every article links to at least two treatments: its chosen ones, topped up with the most-requested services.
  const chosen = SERVICES.filter((s) => p.relatedServices.includes(s.slug));
  const services = chosen.length >= 2 ? chosen : [...chosen, ...SERVICES.filter((s) => s.featured && !chosen.includes(s))].slice(0, Math.max(2, chosen.length));
  const date = (p.publishAt ?? p.updatedAt).toISOString();
  const url = `${SITE.url}/blog/${p.slug}`;
  const updated = p.updatedAt.toISOString();
  const showUpdated = p.publishAt && p.updatedAt.getTime() - p.publishAt.getTime() > 24 * 3600 * 1000;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.seoDescription ?? p.excerpt,
    ...(p.coverImage ? { image: abs(p.coverImage) } : {}),
    datePublished: date,
    dateModified: p.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: p.authorName,
      ...(author?.isDentist ? { "@id": LD_ID.doctor(doctorSlug(author.name)), url: `${SITE.url}${doctorPath(author)}` } : {}),
      ...(author ? { jobTitle: author.role } : {}),
    },
    publisher: { "@type": "Organization", "@id": LD_ID.clinic, name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } },
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE.url}/blog#blog` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
      // Medical review by a SmileNest dentist (schema.org WebPage.reviewedBy / lastReviewed).
      ...(reviewer
        ? {
            reviewedBy: { "@type": ["Person", "Physician"], "@id": LD_ID.doctor(doctorSlug(reviewer.name)), name: reviewer.name, jobTitle: reviewer.role },
            ...(p.reviewedAt ? { lastReviewed: p.reviewedAt.toISOString().slice(0, 10) } : {}),
          }
        : {}),
    },
    ...(p.category ? { articleSection: p.category.name } : {}),
    ...(p.seoKeywords.length || p.tags.length ? { keywords: [...p.seoKeywords, ...p.tags.map((t) => t.name)].join(", ") } : {}),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
      ...(p.category
        ? [{ "@type": "ListItem", position: 3, name: p.category.name, item: `${SITE.url}/blog?category=${encodeURIComponent(p.category.slug)}` }]
        : []),
      { "@type": "ListItem", position: p.category ? 4 : 3, name: p.title, item: url },
    ],
  };
  const faqLd = faqs.length >= 2 ? faqLdFor(faqs) : null;

  return (
    <>
      <article>
        <header className="bg-peach-wash relative overflow-hidden px-5 pb-12 pt-32 md:px-8 md:pb-16 md:pt-44">
          <div className="animate-blob pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <Reveal onMount>
              <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
                <Link href="/" className="hover:text-ink">Home</Link>
                <span aria-hidden>›</span>
                <Link href="/blog" className="hover:text-ink">Blog</Link>
                {p.category && (
                  <>
                    <span aria-hidden>›</span>
                    <Link href={`/blog?category=${p.category.slug}`} className="hover:text-ink">{p.category.name}</Link>
                  </>
                )}
              </nav>
              {p.category && <Eyebrow>{p.category.name}</Eyebrow>}
            </Reveal>
            <Reveal onMount delay={0.08}>
              <h1 className="mt-6 font-serif text-3xl leading-[1.12] tracking-tight text-ink sm:text-4xl md:text-6xl">{p.title}</h1>
            </Reveal>
            <Reveal onMount delay={0.16}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
                <span className="flex items-center gap-3">
                  <Avatar name={p.authorName} image={author?.image} px={40} />
                  <span>
                    <span className="block text-xs">Written by</span>
                    <span className="block font-semibold text-ink">{p.authorName}</span>
                    {author && <span className="block text-xs">{author.qual ?? author.role}</span>}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> <time dateTime={date}>{formatDate(date)}</time></span>
                {showUpdated && <span>Updated <time dateTime={updated}>{formatDate(updated)}</time></span>}
              </div>
              {reviewer && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm text-ink ring-1 ring-ink/10">
                  <ShieldCheck className="h-4 w-4 text-brand-dark" />
                  Medically reviewed by{" "}
                  <Link href={doctorPath(reviewer)} className="font-semibold underline-offset-4 hover:underline">{reviewer.name}, {reviewer.qual}</Link>
                  {p.reviewedAt && <> · <time dateTime={p.reviewedAt.toISOString()}>{formatDate(p.reviewedAt.toISOString())}</time></>}
                </p>
              )}
            </Reveal>
          </div>
        </header>

        {p.coverImage && (
          <div className="px-5 md:px-8">
            {/* Cover photo = LCP: visible from the first frame (no fade-in). */}
            <div className="relative mx-auto -mt-2 aspect-[16/9] max-w-5xl overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgba(124,45,11,0.55)] md:mt-0">
              <SmartImage src={p.coverImage} alt={p.coverAlt || p.title} sizes="(min-width:1024px) 1024px, 92vw" priority />
            </div>
          </div>
        )}

        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <p className="font-serif text-xl leading-relaxed text-ink md:text-2xl">{p.excerpt}</p>
          <div className="post-content mt-8" dangerouslySetInnerHTML={{ __html: p.content }} />

          <aside aria-label="Book an appointment" className="mt-10 rounded-[28px] bg-ember-glow p-6 text-white md:p-8">
            <p className="font-serif text-2xl leading-snug md:text-3xl">Have a question about your teeth?</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75 md:text-base">
              Talk to the dentists at {SITE.name}, {SITE.address.area}. Open every day, 10 AM – 8 PM.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-peach">
                Book a consultation
              </Link>
              <a href={SITE.phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold transition-colors hover:bg-white/10">
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
              <a href={WHATSAPP_LINK(`Hi SmileNest, I read "${p.title}" and have a question.`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-sm font-semibold transition-colors hover:bg-white/10">
                WhatsApp us
              </a>
            </div>
          </aside>

          {p.tags.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
              {p.tags.map((t) => (
                <li key={t.slug}>
                  <Link href={`/blog?tag=${t.slug}`} className="inline-block rounded-full bg-white px-3 py-1 text-sm text-cocoa ring-1 ring-ink/10 hover:bg-peach/50">
                    #{t.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 border-y border-ink/10 py-5">
            <ShareButtons url={url} title={p.title} />
          </div>

          {services.length > 0 && (
            <div className="mt-10 rounded-[28px] bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark">Related treatments</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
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
              <Avatar name={author.name} image={author.image} px={80} rounded="rounded-2xl" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-dark">About the author</p>
                <p className="mt-1 font-serif text-xl text-ink">{author.name}{author.qual ? `, ${author.qual}` : ""}</p>
                <p className="text-sm font-medium text-cocoa">{author.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{author.bio}</p>
                {reviewer && (
                  <p className="mt-3 text-sm text-ink">
                    Medically reviewed by <Link href={doctorPath(reviewer)} className="font-semibold underline-offset-4 hover:underline">{reviewer.name}</Link>, {reviewer.role}.
                  </p>
                )}
              </div>
            </aside>
          )}

          <p className="mt-8 text-xs leading-relaxed text-muted">
            This article is general information, not a diagnosis. Please book a consultation for advice about your own teeth.
          </p>
        </div>
      </article>

      {related.length > 0 && <MorePosts posts={related} />}
      <div className="pt-20" />
      <CTABanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLd) }} />}
    </>
  );
}

/* Tailwind size classes for the avatar sizes in use (avoids inline styles). */
const AVATAR: Record<number, string> = { 40: "h-10 w-10 text-[15px]", 80: "h-20 w-20 text-3xl" };

function Avatar({ name, image, px, rounded = "rounded-full" }: { name: string; image?: string; px: number; rounded?: string }) {
  if (image)
    return (
      <span className={`relative shrink-0 overflow-hidden ${AVATAR[px] ?? ""} ${rounded}`} style={AVATAR[px] ? undefined : { width: px, height: px }}>
        <SmartImage src={image} alt={`${name}, SmileNest Dental Clinic`} sizes={`${px}px`} className="object-top" />
      </span>
    );
  const initials = name
    .replace(/^dr\.?\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center bg-peach/70 font-serif font-semibold text-brand-dark ${AVATAR[px] ?? ""} ${rounded}`}
      style={AVATAR[px] ? undefined : { width: px, height: px, fontSize: px * 0.38 }}
    >
      {initials}
    </span>
  );
}

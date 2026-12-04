"use client";

/* =====================================================================
   BLOG — home teaser, listing (search, categories, load more), cards.
   Components take posts as props, so they work with any data source.
   ===================================================================== */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Search, X } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { ClipReveal, EASE, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button, SectionHeading, SmartImage } from "@/components/site";
import { formatDate, type PostSummary } from "@/lib/blog-types";

/* ---------------------------------------------------------------------
   Cards
   --------------------------------------------------------------------- */

function Meta({ p, light = false }: { p: PostSummary; light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium ${light ? "text-white/75" : "text-muted"}`}>
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="h-3.5 w-3.5" /> <time dateTime={p.date}>{formatDate(p.date)}</time>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" /> {p.readMins} min read
      </span>
    </p>
  );
}

export function PostCard({ p, large = false }: { p: PostSummary; large?: boolean }) {
  return (
    <Link
      href={`/blog/${p.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_20px_50px_-30px_rgba(124,45,11,0.35)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-30px_rgba(124,45,11,0.5)] focus-visible:outline-2 focus-visible:outline-brand md:rounded-[28px] ${large ? "lg:grid lg:grid-cols-[1.15fr_1fr]" : ""}`}
    >
      <div className={`relative overflow-hidden ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[400px]" : "aspect-[16/10]"}`}>
        {p.image && (
          <SmartImage
            src={p.image}
            alt={p.imageAlt || p.title}
            sizes={large ? "(min-width:1024px) 680px, 92vw" : "(min-width:1024px) 400px, (min-width:640px) 45vw, 92vw"}
            priority={large}
            className="transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark backdrop-blur">
          {p.category}
        </span>
      </div>
      <div className={`flex flex-1 flex-col p-5 md:p-7 ${large ? "lg:justify-center lg:p-12" : ""}`}>
        <Meta p={p} />
        <h3
          className={`mt-3 font-serif leading-snug text-ink transition-colors group-hover:text-brand-dark ${large ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"}`}
        >
          {p.title}
        </h3>
        <p className={`mt-3 leading-relaxed text-muted ${large ? "" : "line-clamp-3"}`}>{p.excerpt}</p>
        <span className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="text-sm font-medium text-ink/80">{p.author}</span>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark">
            Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </div>
    </Link>
  );
}

/** Image-led card with the title over the photo. */
function FeatureCard({ p }: { p: PostSummary }) {
  return (
    <Link
      href={`/blog/${p.slug}`}
      className="group relative block h-full min-h-[380px] overflow-hidden rounded-[28px] text-white md:min-h-[520px] md:rounded-[32px]"
    >
      {p.image && (
        <SmartImage
          src={p.image}
          alt={p.imageAlt || p.title}
          sizes="(min-width:1024px) 60vw, 92vw"
          className="transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
      <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark">{p.category}</span>
      <span className="absolute inset-x-5 bottom-5 md:inset-x-8 md:bottom-8">
        <Meta p={p} light />
        <span className="mt-3 block max-w-2xl font-serif text-2xl leading-tight md:text-4xl">{p.title}</span>
        <span className="mt-3 hidden max-w-xl text-white/80 md:block">{p.excerpt}</span>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors group-hover:bg-peach">
          Read article <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
        </span>
      </span>
    </Link>
  );
}

/** Compact row: thumbnail + title. */
function RowCard({ p }: { p: PostSummary }) {
  return (
    <Link href={`/blog/${p.slug}`} className="group flex items-center gap-4 rounded-[22px] bg-white p-3 pr-4 transition-all duration-500 hover:shadow-xl md:gap-5 md:p-4">
      <span className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl md:w-32">
        {p.image && <SmartImage src={p.image} alt={p.imageAlt || p.title} sizes="128px" className="transition-transform duration-700 group-hover:scale-110" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-dark">{p.category}</span>
        <span className="mt-1 line-clamp-3 block font-serif text-lg leading-snug text-ink transition-colors group-hover:text-brand-dark md:text-xl">
          {p.title}
        </span>
        <span className="mt-1.5 block text-xs text-muted">
          {formatDate(p.date)} · {p.readMins} min
        </span>
      </span>
    </Link>
  );
}

/* ---------------------------------------------------------------------
   Home teaser — editorial: one feature + two compact rows
   --------------------------------------------------------------------- */

export function BlogTeaser({ posts }: { posts: PostSummary[] }) {
  const [first, ...rest] = posts.slice(0, 3);
  if (!first) return null;
  return (
    <section className="px-5 py-16 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="From our blog"
            title={
              <>
                Dental tips from <em className="text-brand-dark">our specialists</em>
              </>
            }
            sub="Simple, honest advice to help your family keep healthy smiles between visits."
          />
          <Reveal delay={0.2} className="hidden md:block">
            <Button href="/blog" variant="outline">
              All articles
            </Button>
          </Reveal>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:gap-5">
          <ClipReveal from="up" zoom={false} className="relative">
            <FeatureCard p={first} />
          </ClipReveal>
          <Stagger className="flex flex-col gap-3 md:gap-4" gap={0.12}>
            {rest.map((p) => (
              <StaggerItem key={p.slug} from="right">
                <RowCard p={p} />
              </StaggerItem>
            ))}
            <StaggerItem className="mt-auto hidden lg:block">
              <div className="rounded-[22px] border border-dashed border-brand-dark/25 p-6">
                <p className="font-serif text-xl text-ink">Have a question you&apos;d like answered?</p>
                <p className="mt-1 text-sm text-muted">Ask us at your next visit — the best questions become articles.</p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
        <div className="mt-6 md:hidden">
          <Button href="/blog" variant="outline" className="w-full">
            All articles
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Blog listing — search, category filter, load more
   --------------------------------------------------------------------- */

export type BlogCategory = { name: string; slug: string; count: number };

/* Public blog index. Filtering, search and pagination happen on the
   server (URL: /blog?q=…&category=…&tag=…&page=…), so every result
   page has its own link and works without JavaScript. Typing in the
   search box updates the URL after a short pause. */
export function BlogList({
  posts,
  categories,
  q = "",
  category = "",
  tag = "",
  page = 1,
  pages = 1,
  total,
}: {
  posts: PostSummary[];
  categories: BlogCategory[];
  q?: string;
  category?: string;
  tag?: string;
  page?: number;
  pages?: number;
  total: number;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(q);
  const [navigating, startNav] = useTransition();
  useEffect(() => setQuery(q), [q]);

  const href = (patch: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    const merged: Record<string, string | number | undefined> = { q, category, tag, page, ...patch };
    for (const [k, v] of Object.entries(merged)) if (v && !(k === "page" && Number(v) === 1)) params.set(k, String(v));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  // Debounced live search.
  useEffect(() => {
    if (query.trim() === q) return;
    const id = setTimeout(() => startNav(() => router.replace(href({ q: query.trim() || undefined, page: 1 }), { scroll: false })), 400);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const filtered = !!(q || category || tag);
  const [first, ...rest] = !filtered && page === 1 ? posts : [undefined, ...posts];
  const chips = [{ name: "All", slug: "", count: 0 }, ...categories];

  return (
    <section className="px-4 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36" id="articles">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0" aria-label="Filter articles by category">
              {chips.map((c) => {
                const on = category === c.slug && !tag;
                return (
                  <Link
                    key={c.slug || "all"}
                    href={href({ category: c.slug || undefined, tag: undefined, page: 1 })}
                    scroll={false}
                    aria-current={on ? "page" : undefined}
                    className={`relative inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-colors ${on ? "text-white" : "bg-white text-ink hover:bg-peach/50"}`}
                  >
                    {on && <motion.span layoutId="blog-filter" className="absolute inset-0 rounded-full bg-brand-dark" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                    <span className="relative">{c.name}</span>
                    {c.slug && <span className={`relative text-xs ${on ? "text-white/70" : "text-muted"}`}>{c.count}</span>}
                  </Link>
                );
              })}
            </nav>
            <form action="/blog" role="search" className="relative block md:w-72" onSubmit={(e) => { e.preventDefault(); startNav(() => router.replace(href({ q: query.trim() || undefined, page: 1 }), { scroll: false })); }}>
              {category && <input type="hidden" name="category" value={category} />}
              <label className="sr-only" htmlFor="blog-search">Search articles</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="blog-search"
                type="search"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                className="min-h-12 w-full rounded-full border border-ink/10 bg-white pl-11 pr-10 text-base text-ink outline-none transition-all placeholder:text-ink/40 focus:border-brand focus:ring-4 focus:ring-peach/50 md:text-sm"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-cream" aria-label="Clear search">
                  <X className="h-4 w-4" />
                </button>
              )}
            </form>
          </div>
        </Reveal>

        {(filtered || navigating) && (
          <p className="mt-5 text-sm text-muted" aria-live="polite">
            {navigating ? "Searching…" : `${total} article${total === 1 ? "" : "s"}`}
            {tag && !navigating && <> tagged <strong className="text-ink">#{tag}</strong></>}
            {q && !navigating && <> for “<strong className="text-ink">{q}</strong>”</>}
            {filtered && !navigating && (
              <>
                {" · "}
                <Link href="/blog" scroll={false} className="font-semibold text-brand-dark hover:underline">Clear</Link>
              </>
            )}
          </p>
        )}

        {posts.length === 0 && (
          <div className="mt-12 rounded-[28px] border border-dashed border-ink/15 p-10 text-center">
            <p className="font-serif text-2xl text-ink">No articles match that search</p>
            <p className="mt-2 text-muted">Try another word, or browse all categories.</p>
          </div>
        )}

        <div className={`transition-opacity duration-300 ${navigating ? "opacity-50" : ""}`}>
          {first && (
            <motion.div key={`${category}-${q}-${page}-first`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="mt-8 md:mt-10">
              <PostCard p={first} large />
            </motion.div>
          )}
          <div className="mt-4 grid gap-4 md:mt-5 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {rest.filter(Boolean).map((p, i) => (
                <motion.div
                  layout
                  key={p!.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: 0.05 * i, ease: EASE }}
                >
                  <PostCard p={p!} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {pages > 1 && (
          <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
            {page > 1 && (
              <Link href={href({ page: page - 1 })} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink ring-1 ring-ink/10 hover:bg-peach/50" rel="prev">
                Previous
              </Link>
            )}
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={href({ page: n })}
                aria-current={n === page ? "page" : undefined}
                className={`grid h-11 w-11 place-items-center rounded-full text-sm font-semibold ${n === page ? "bg-brand-dark text-white" : "bg-white text-ink ring-1 ring-ink/10 hover:bg-peach/50"}`}
              >
                {n}
              </Link>
            ))}
            {page < pages && (
              <Link href={href({ page: page + 1 })} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink ring-1 ring-ink/10 hover:bg-peach/50" rel="next">
                Next
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   More posts (end of an article)
   --------------------------------------------------------------------- */

export function MorePosts({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null;
  return (
    <section className="bg-peach-wash px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4">
          <Reveal>
            <h2 className="font-serif text-3xl text-ink md:text-4xl">Keep reading</h2>
          </Reveal>
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-dark hover:text-ink">
            All articles <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <Stagger className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3" gap={0.1}>
          {posts.map((p) => (
            <StaggerItem key={p.slug}>
              <PostCard p={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

"use client";

/* =====================================================================
   BLOG — home teaser, listing with category filter, and article body.
   Articles come from lib/blog.ts.
   ===================================================================== */

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Lightbulb } from "lucide-react";
import { Fragment, useState } from "react";
import { Button, EASE, Reveal, SectionHeading, SmartImage } from "@/components/site";
import { SORTED_POSTS, formatDate, type BlogBlock, type BlogPost } from "@/lib/blog";

/* ---------------------------------------------------------------------
   Card
   --------------------------------------------------------------------- */

export function PostCard({ p, large = false }: { p: BlogPost; large?: boolean }) {
  return (
    <Link
      href={`/blog/${p.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_-30px_rgba(124,45,11,0.35)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_70px_-30px_rgba(124,45,11,0.5)] focus-visible:outline-2 focus-visible:outline-brand ${large ? "lg:grid lg:grid-cols-2" : ""}`}
    >
      <div className={`relative overflow-hidden ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[360px]" : "aspect-[16/10]"}`}>
        <SmartImage
          src={p.image}
          alt={p.title}
          sizes={large ? "(min-width:1024px) 640px, 92vw" : "(min-width:1024px) 400px, (min-width:640px) 45vw, 92vw"}
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark backdrop-blur">
          {p.category}
        </span>
      </div>
      <div className={`flex flex-1 flex-col p-6 ${large ? "md:p-10 lg:justify-center" : "md:p-7"}`}>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {formatDate(p.date)}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {p.readMins} min read</span>
        </p>
        <h3 className={`mt-3 font-serif leading-snug text-ink transition-colors group-hover:text-brand-dark ${large ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"}`}>
          {p.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{p.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand-dark">
          Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/* ---------------------------------------------------------------------
   Home teaser — latest three posts
   --------------------------------------------------------------------- */

export function BlogTeaser() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="From our blog"
            title={<>Dental tips from <em className="text-brand-dark">our specialists</em></>}
            sub="Simple, honest advice to help your family keep healthy smiles between visits."
          />
          <Reveal>
            <Button href="/blog" variant="outline">All articles</Button>
          </Reveal>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SORTED_POSTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <PostCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Blog listing with category filter
   --------------------------------------------------------------------- */

export function BlogList() {
  const categories = ["All", ...Array.from(new Set(SORTED_POSTS.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? SORTED_POSTS : SORTED_POSTS.filter((p) => p.category === cat);
  const [first, ...rest] = list;

  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0" role="tablist" aria-label="Filter articles">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${cat === c ? "text-white" : "bg-white text-ink hover:bg-peach/50"}`}
              >
                {cat === c && (
                  <motion.span layoutId="blog-filter" className="absolute inset-0 rounded-full bg-brand-dark" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {first && (
          <motion.div key={`${cat}-first`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="mt-10">
            <PostCard p={first} large />
          </motion.div>
        )}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <motion.div
              key={`${cat}-${p.slug}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 * i, ease: EASE }}
            >
              <PostCard p={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Article body renderer
   --------------------------------------------------------------------- */

/** Turns **bold** into <strong>. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

export function PostBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="prose-post">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <Reveal key={i} y={16}>
                <h2>{b.text}</h2>
              </Reveal>
            );
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden />
                    <span>
                      <Inline text={it} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "tip":
            return (
              <Reveal key={i} y={16}>
                <aside className="mt-8 flex gap-4 rounded-3xl border border-brand/25 bg-peach/35 p-5 md:p-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Lightbulb className="h-5 w-5" />
                  </span>
                  <p className="!mt-0 !text-ink">
                    <strong>Dentist&apos;s tip: </strong>
                    <Inline text={b.text} />
                  </p>
                </aside>
              </Reveal>
            );
        }
      })}
    </div>
  );
}

export function MorePosts({ exclude }: { exclude: string }) {
  const more = SORTED_POSTS.filter((p) => p.slug !== exclude).slice(0, 3);
  return (
    <section className="bg-peach-wash px-5 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4">
          <Reveal>
            <h2 className="font-serif text-3xl text-ink md:text-4xl">Keep reading</h2>
          </Reveal>
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-dark hover:text-ink">
            All articles <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {more.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <PostCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

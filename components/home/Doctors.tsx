"use client";

/* =====================================================================
   HOME — DOCTORS SECTION
   The clinic's two doctors, side by side: photo, name, speciality and a
   short bio. Names, bios and photos come from TEAM in lib/data.ts.
   ===================================================================== */

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, SectionHeading, SmartImage } from "@/components/site";
import { TEAM } from "@/lib/data";

export function Doctors() {
  return (
    <section id="doctors" className="bg-sand px-5 py-16 md:px-8 md:py-24">
      <SectionHeading
        eyebrow="Our doctors"
        title={
          <>
            Meet the doctors behind <em className="text-brand-dark">your smile</em>
          </>
        }
        sub="Our founding dentists bring years of expertise, modern techniques and genuine compassion to every patient."
      />

      <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:mt-14 md:gap-8 md:grid-cols-2">
        {TEAM.map((d, i) => (
          <Reveal key={d.name} delay={i * 0.12}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-30px_rgba(46,26,15,0.35)]">
              <div className="relative aspect-square overflow-hidden md:aspect-[4/5]">
                <SmartImage
                  src={d.image}
                  alt={`${d.name}, ${d.role}`}
                  sizes="(min-width:768px) 480px, 92vw"
                  className="object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-serif text-2xl leading-tight md:text-3xl text-ink">{d.name}</h3>
                <p className="mt-1.5 font-semibold text-brand-dark">{d.role}</p>
                <p className="mt-1 text-sm text-muted">{d.qual}</p>
                <p className="mt-3 leading-relaxed text-muted md:mt-4">{d.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {d.specialities.map((s) => (
                    <li key={s} className="rounded-full bg-peach/50 px-3 py-1 text-xs font-medium text-cocoa">
                      {s}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-auto inline-flex items-center gap-2 self-start pt-5 text-sm font-semibold text-ink transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
                >
                  Book a visit<span className="hidden md:inline"> with {d.name}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

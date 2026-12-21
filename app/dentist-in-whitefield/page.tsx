import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { MapEmbed } from "@/components/MapEmbed";
import { CTABanner, FAQAccordion, TeamGrid } from "@/components/sections";
import { LOCATION_LINKS } from "@/lib/content/location-list";
import { PageHero, Reveal, SectionHeading } from "@/components/site";
import { AREAS_SERVED, IMG, SERVICES, SITE, TEAM, WHATSAPP_LINK } from "@/lib/data";
import { LD_ID, abs, faqLd, ldJson, pageMeta, webPageLd } from "@/lib/seo";

/* Location landing page for Whitefield. Only verified clinic details from
   lib/data.ts are used: the address, hours, phone, doctors, services and the
   clinic's stated service area (AREAS_SERVED). Other areas have their own
   data-driven pages (app/[location], copy in lib/content/locations.ts). */

export const metadata: Metadata = pageMeta({
  title: "Dentist in Whitefield, Bengaluru: Open 7 Days",
  description:
    "Looking for a dentist in Whitefield? SmileNest at Nallurhalli Circle, Palm Meadows is open daily, 10 AM–8 PM, with specialist MDS dentists. Book a visit.",
  path: "/dentist-in-whitefield",
  imageAlt: `${SITE.name}, Whitefield, Bengaluru`,
});

const CATEGORIES = ["Preventive", "Restorative", "Cosmetic", "Specialist"] as const;
const fullAddress = `${SITE.address.line1}, ${SITE.address.area}, ${SITE.address.city} ${SITE.address.postal}`;
const nearby = AREAS_SERVED.filter((a) => a !== "Whitefield");

const FAQ = [
  {
    q: "Where is SmileNest Dental Clinic in Whitefield?",
    a: `We are on the 2nd floor of Swathi Sapphire Commercial Complex, Borewell Road, beside Union Bank, at Palm Meadows, Nallurhalli Circle, Whitefield, Bengaluru ${SITE.address.postal}.`,
  },
  {
    q: "What are the clinic's opening hours?",
    a: `We are open every day, including weekends: ${SITE.hours.map((h) => `${h.day}, ${h.time}`).join("; ")}.`,
  },
  {
    q: "Which areas near Whitefield is the clinic convenient for?",
    a: `SmileNest is at Nallurhalli Circle in Whitefield and is convenient for patients from ${nearby.join(", ")} and the rest of Whitefield.`,
  },
  {
    q: "Do you treat children and families?",
    a: "Yes. We care for children, adults and seniors — from a child's first dental visit to implants and full mouth rehabilitation — so the whole family can see the same team.",
  },
  {
    q: "Who are the dentists at SmileNest?",
    a: `${TEAM.map((d) => `${d.name} (${d.qual}), ${d.role}`).join(", and ")}.`,
  },
  {
    q: "How do I book an appointment?",
    a: `Call or WhatsApp ${SITE.phone}, email us, or send your details through the contact page. For severe pain, swelling or a broken tooth, call us so we can prioritise you.`,
  },
];

const pageLd = webPageLd("WebPage", "/dentist-in-whitefield", "Dentist in Whitefield, Bengaluru", metadata.description as string, {
  mainEntity: { "@id": LD_ID.clinic },
  primaryImageOfPage: abs(IMG.clinic),
});

export default function WhitefieldPage() {
  return (
    <>
      <PageHero
        eyebrow="Whitefield, Bengaluru"
        crumb="Dentist in Whitefield"
        title={
          <>
            Your dentist in <em className="text-brand-dark">Whitefield</em>
          </>
        }
        sub={`${SITE.name} is a family dental clinic at Nallurhalli Circle, Palm Meadows — led by specialist dentists and open every day from 10 AM to 8 PM.`}
        image={IMG.clinic}
        imageAlt={`Inside ${SITE.name}, Whitefield`}
      >
        <div className="flex flex-wrap gap-3">
          <a href={SITE.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-ink">
            <Phone className="h-4 w-4" /> Call {SITE.phone}
          </a>
          <a href={WHATSAPP_LINK()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 text-sm font-semibold text-ink transition-colors hover:bg-white">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </PageHero>

      {/* Visit details + map */}
      <section aria-labelledby="visit" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="rounded-[28px] bg-white p-6 shadow-[0_24px_60px_-40px_rgba(124,45,11,0.5)] md:p-8">
            <h2 id="visit" className="font-serif text-3xl text-ink md:text-4xl">
              Visit us
            </h2>
            <dl className="mt-6 space-y-5 text-[15px]">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" />
                <div>
                  <dt className="font-semibold text-ink">Address</dt>
                  <dd className="mt-1 leading-relaxed text-muted">
                    <address className="not-italic">{fullAddress}</address>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" />
                <div>
                  <dt className="font-semibold text-ink">Opening hours</dt>
                  <dd className="mt-1 text-muted">{SITE.hours.map((h) => `${h.day}: ${h.time}`).join(" · ")}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" />
                <div>
                  <dt className="font-semibold text-ink">Phone &amp; WhatsApp</dt>
                  <dd className="mt-1">
                    <a href={SITE.phoneHref} className="font-medium text-brand-dark underline-offset-4 hover:underline">
                      {SITE.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
            <h3 className="mt-8 font-serif text-xl text-ink">Finding us</h3>
            <p className="mt-2 leading-relaxed text-muted">
              Look for Swathi Sapphire Commercial Complex on Borewell Road at Nallurhalli Circle, Palm Meadows — the clinic is on the 2nd floor,
              beside Union Bank.
            </p>
            <a
              href={SITE.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              <Navigation className="h-4 w-4" /> Get directions on Google Maps
            </a>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-[28px] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)]">
            <MapEmbed title={`Map to ${SITE.name}, Whitefield`} className="h-full min-h-[320px] w-full lg:min-h-[460px]" />
          </Reveal>
        </div>
      </section>

      {/* Nearby areas */}
      <section aria-labelledby="areas" className="px-5 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-6xl rounded-[32px] bg-peach-wash p-6 md:p-10">
          <h2 id="areas" className="font-serif text-3xl text-ink md:text-4xl">
            Convenient for East Bengaluru
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">
            Our clinic at Nallurhalli Circle is easy to reach from across Whitefield, including these neighbourhoods:
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {AREAS_SERVED.map((a) => {
              const page = LOCATION_LINKS.find((l) => l.name === a && l.slug !== "whitefield");
              const cls = "inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-medium text-ink ring-1 ring-ink/10";
              return (
                <li key={a}>
                  {page ? (
                    <Link href={page.href} className={`${cls} hover:text-brand-dark`}>
                      Dentist in {a}
                    </Link>
                  ) : (
                    <span className={cls}>{a}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted">
            Treatments such as root canals, braces and implants need a few visits, so a clinic close to home or work makes a real difference — and
            we are open on weekends too.
          </p>
        </div>
      </section>

      {/* Treatments */}
      <section aria-labelledby="treatments" className="px-5 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Treatments"
            title={
              <span id="treatments">
                Dental treatments in <em className="text-brand-dark">Whitefield</em>
              </span>
            }
            sub="Everything from check-ups to implants, under one roof."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c} delay={i * 0.05} className="rounded-[26px] bg-white/70 p-6 ring-1 ring-ink/5">
                <h3 className="font-serif text-2xl text-ink">{c} dentistry</h3>
                <ul className="mt-4 space-y-3">
                  {SERVICES.filter((s) => s.category === c).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="group block rounded-xl px-3 py-2 transition-colors hover:bg-white">
                        <span className="font-semibold text-ink group-hover:text-brand-dark">{s.name}</span>
                        <span className="block text-sm text-muted">{s.short}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dentists */}
      <section className="px-5 md:px-8">
        <SectionHeading eyebrow="Our dentists" title={<>Specialist care, <em className="text-brand-dark">close to home</em></>} />
      </section>
      <TeamGrid />

      {/* FAQ */}
      <section aria-labelledby="whitefield-faq" className="px-5 py-16 md:px-8 md:py-24">
        <h2 id="whitefield-faq" className="mb-8 text-center font-serif text-3xl text-ink md:mb-12 md:text-5xl">
          Visiting a dentist in Whitefield: <em className="text-brand-dark">your questions</em>
        </h2>
        <FAQAccordion items={FAQ} id="whitefield" />
        <p className="mx-auto mt-8 max-w-3xl text-center text-muted">
          More answers on our <Link href="/faq" className="font-medium text-brand-dark underline underline-offset-4">dental FAQ page</Link>, or read{" "}
          <Link href="/blog" className="font-medium text-brand-dark underline underline-offset-4">dental health articles</Link> from our team.
        </p>
      </section>

      <CTABanner title="Book a visit in Whitefield." sub="Call, WhatsApp or send your details — we'll confirm a time that suits you." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([pageLd, faqLd(FAQ)]) }} />
    </>
  );
}

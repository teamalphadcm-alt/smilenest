import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { CTABanner, FAQAccordion } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/site";
import { LOCATION_LINKS } from "@/lib/content/location-list";
import { LOCATIONS } from "@/lib/content/locations";
import { SERVICES, SITE, TEAM, WHATSAPP_LINK } from "@/lib/data";
import { LD_ID, abs, doctorPath, faqLd, webPageLd } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

/* Location landing pages: /dentist-in-<area>, one per entry in
   lib/content/locations.ts (all copy there is SEO-DRAFT). Whitefield has its
   own hand-built page at app/dentist-in-whitefield. */

const PREFIX = "dentist-in-";
export const dynamicParams = false;

// Every footer link must have a page.
for (const l of LOCATION_LINKS) {
  if (l.slug !== "whitefield" && !LOCATIONS.some((x) => x.slug === l.slug)) throw new Error(`Location "${l.slug}" has no copy in lib/content/locations.ts`);
}

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ location: `${PREFIX}${l.slug}` }));
}

const find = (param: string) => (param.startsWith(PREFIX) ? LOCATIONS.find((l) => l.slug === param.slice(PREFIX.length)) : undefined);

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }): Promise<Metadata> {
  const loc = find((await params).location);
  if (!loc) return {};
  return pageMeta({ title: loc.title, description: loc.metaDescription, path: `/${PREFIX}${loc.slug}` });
}

const fullAddress = `${SITE.address.line1}, ${SITE.address.area}, ${SITE.address.city} ${SITE.address.postal}`;

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const loc = find((await params).location);
  if (!loc) notFound();
  const path = `/${PREFIX}${loc.slug}`;
  const services = loc.services.map((slug) => SERVICES.find((s) => s.slug === slug)).filter((s) => !!s);
  const others = LOCATION_LINKS.filter((l) => l.slug !== loc.slug);

  const jsonLd = [
    webPageLd("WebPage", path, `Dentist near ${loc.name}, Bengaluru`, loc.metaDescription, {
      mainEntity: { "@id": LD_ID.clinic },
      about: {
        "@id": LD_ID.clinic,
      },
      spatialCoverage: { "@type": "Place", name: `${loc.name}, Bengaluru, Karnataka` },
      // The clinic serves this area (its full areaServed list is in the site-wide graph).
      mentions: { "@type": "Dentist", "@id": LD_ID.clinic, areaServed: { "@type": "Place", name: `${loc.name}, Bengaluru` } },
      primaryImageOfPage: abs("/images/clinic/clinic-interior.jpg"),
    }),
    faqLd(loc.faqs),
  ];

  return (
    <>
      <PageHero
        eyebrow={`${loc.name}, Bengaluru`}
        crumb={`Dentist in ${loc.name}`}
        title={
          <>
            Your dentist near <em className="text-brand-dark">{loc.name}</em>
          </>
        }
        sub={loc.sub}
      >
        <div className="flex flex-wrap gap-3">
          <a href={SITE.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-ink">
            <Phone className="h-4 w-4" aria-hidden /> Call {SITE.phone}
          </a>
          <a
            href={WHATSAPP_LINK(`Hi SmileNest, I live near ${loc.name} and would like to book an appointment.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 text-sm font-semibold text-ink transition-colors hover:bg-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp us
          </a>
        </div>
      </PageHero>

      {/* Intro */}
      <section aria-labelledby="intro" className="px-5 pt-14 md:px-8 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <h2 id="intro" className="font-serif text-3xl leading-tight text-ink md:text-4xl">
            A family dental clinic close to {loc.name}
          </h2>
          {loc.intro.map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Getting here + NAP + map */}
      <section aria-labelledby="directions" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-[28px] bg-white p-6 shadow-[0_24px_60px_-40px_rgba(124,45,11,0.5)] md:p-8">
            <h2 id="directions" className="font-serif text-3xl text-ink md:text-4xl">
              Getting here from {loc.name}
            </h2>
            <p className="mt-3 text-muted">{loc.distance}.</p>
            <h3 className="mt-6 font-semibold text-ink">Directions</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-muted">
              {loc.directions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold text-ink">Landmarks</h3>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {loc.landmarks.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink">Main roads</h3>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {loc.roads.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className="mt-8 space-y-4 border-t border-ink/10 pt-6 text-[15px]">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">{SITE.name}</dt>
                  <dd className="mt-1 leading-relaxed text-muted">
                    <address className="not-italic">{fullAddress}</address>
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">Opening hours</dt>
                  <dd className="mt-1 text-muted">{SITE.hours.map((h) => `${h.day}: ${h.time}`).join(" · ")}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark" aria-hidden />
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
            <a
              href={SITE.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              <Navigation className="h-4 w-4" aria-hidden /> Get directions from {loc.name} on Google Maps
            </a>
          </div>
          <div className="overflow-hidden rounded-[28px] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.3)]">
            <MapEmbed title={`Map to ${SITE.name} from ${loc.name}`} className="h-full min-h-[320px] w-full lg:min-h-[460px]" />
          </div>
        </div>
      </section>

      {/* Relevant treatments */}
      <section aria-labelledby="treatments" className="px-5 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Treatments"
            title={
              <span id="treatments">
                Popular treatments for <em className="text-brand-dark">{loc.name}</em> families
              </span>
            }
          />
          <p className="mx-auto mt-5 max-w-3xl text-center leading-relaxed text-muted">{loc.servicesNote}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group block h-full rounded-[22px] bg-white/70 p-5 ring-1 ring-ink/5 transition-colors hover:bg-white">
                  <span className="font-semibold text-ink group-hover:text-brand-dark">{s.name} in Whitefield</span>
                  <span className="mt-1 block text-sm text-muted">{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-muted">
            See <Link href="/services" className="font-medium text-brand-dark underline underline-offset-4">all dental services at SmileNest</Link>, or meet{" "}
            {TEAM.map((d, i) => (
              <span key={d.name}>
                {i > 0 && " and "}
                <Link href={doctorPath(d)} className="font-medium text-brand-dark underline underline-offset-4">
                  {d.name}
                </Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="loc-faq" className="px-5 pb-16 md:px-8 md:pb-24">
        <h2 id="loc-faq" className="mb-8 text-center font-serif text-3xl text-ink md:mb-12 md:text-5xl">
          Dentist near {loc.name}: <em className="text-brand-dark">your questions</em>
        </h2>
        <FAQAccordion items={loc.faqs} id={`${loc.slug}-faq`} />
      </section>

      {/* Other areas */}
      <nav aria-label="Other areas we serve" className="px-5 pb-16 md:px-8">
        <div className="mx-auto max-w-6xl rounded-[32px] bg-peach-wash p-6 md:p-10">
          <h2 className="font-serif text-2xl text-ink md:text-3xl">Other areas we serve</h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {others.map((l) => (
              <li key={l.slug}>
                <Link href={l.href} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-medium text-ink ring-1 ring-ink/10 hover:text-brand-dark">
                  Dentist in {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CTABanner title={`Book a visit from ${loc.name}.`} sub="Call, WhatsApp or send your details — we'll confirm a time that suits you." />
      <JsonLd data={jsonLd} />
    </>
  );
}

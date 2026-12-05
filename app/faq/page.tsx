import type { Metadata } from "next";
import { CTABanner, FAQAccordion, FAQTopics } from "@/components/sections";
import { PageHero } from "@/components/site";
import { FAQS, SERVICES } from "@/lib/data";
import { ldJson, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Dental FAQs — Treatments, Costs & Appointments",
  description: "Clear answers to common dental questions — root canals, implants, braces, whitening, gum disease, kids' dental visits and emergencies — from SmileNest Dental Clinic, Whitefield, Bengaluru.",
  path: "/faq",
});

// One entry per question in the structured data (search engines dislike duplicates).
const allFaqs = [...FAQS, ...SERVICES.flatMap((t) => t.faqs)].filter(
  (f, i, list) => list.findIndex((g) => g.q.toLowerCase() === f.q.toLowerCase()) === i,
);
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const groups = [{ id: "general", title: "Common dental questions", items: FAQS }, ...SERVICES.map((t) => ({ id: t.slug, title: t.name, items: t.faqs }))];

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        crumb="FAQ"
        title={<>Questions? <em className="text-brand-dark">We&apos;ve got answers</em></>}
        sub="Everything you might want to know before your visit. Can't find it here? Just call or WhatsApp us."
      />
      <section className="px-4 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-4xl">
          <FAQTopics groups={groups.map(({ id, title }) => ({ id, title }))} />
          <div className="mt-8 space-y-14 md:mt-12 md:space-y-20">
            {groups.map((g) => (
              <FAQAccordion key={g.id} id={g.id} items={g.items} title={g.title} />
            ))}
          </div>
        </div>
      </section>
      <CTABanner title="Still have a question?" sub="Our front desk is happy to help — call, WhatsApp or drop in." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLd) }} />
    </>
  );
}

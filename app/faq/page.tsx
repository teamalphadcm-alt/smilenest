import type { Metadata } from "next";
import { CTABanner, FAQAccordion, PageHero } from "@/components/site";
import { FAQS, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Dental FAQs — Appointments, Treatments & Costs",
  description: "Answers to common questions about appointments, timings, payments and dental treatments at SmileNest Dental Clinic, Whitefield, Bengaluru.",
  alternates: { canonical: "/faq" },
};

const allFaqs = [...FAQS, ...SERVICES.flatMap((t) => t.faqs)];
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        crumb="FAQ"
        title={<>Questions? <em className="text-brand-dark">We&apos;ve got answers</em></>}
        sub="Everything you might want to know before your visit. Can't find it here? Just call or WhatsApp us."
      />
      <section className="space-y-16 px-5 pb-24 md:px-8">
        <FAQAccordion title="General" />
        {SERVICES.map((t) => (
          <FAQAccordion key={t.slug} items={t.faqs} title={t.name} />
        ))}
      </section>
      <CTABanner title="Still have a question?" sub="Our front desk is happy to help — call, WhatsApp or drop in." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}

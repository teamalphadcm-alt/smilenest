import type { Metadata } from "next";
import { BlogTeaser } from "@/components/blog";
import { Doctors } from "@/components/home/Doctors";
import { Hero } from "@/components/home/Hero";
import { Results } from "@/components/home/Results";
import { ServicesGrid, ServicesMarquee } from "@/components/services";
import {
  CTABanner,
  FAQSection,
  KidsSection,
  ProcessSteps,
  StatsBand,
  TestimonialCarousel,
  WhyUs,
} from "@/components/site";
import { FAQS } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.slice(0, 4).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

/* Home page — reorder or remove sections here. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesMarquee />
      <Results />
      <ServicesGrid />
      <StatsBand />
      <Doctors />
      <WhyUs />
      <KidsSection />
      <ProcessSteps />
      <TestimonialCarousel />
      <BlogTeaser />
      <FAQSection limit={4} />
      <CTABanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}

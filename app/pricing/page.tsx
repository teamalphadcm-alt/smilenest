import type { Metadata } from "next";
import { CTABanner, PageHero, PricingCards, TreatmentPriceTable } from "@/components/site";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description: "Transparent starting prices for dental treatments at Smile Nest, plus care plans and no-cost EMI options.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        crumb="Pricing"
        title={<>Clear prices, <em className="text-brand-dark">no surprises</em></>}
        sub="Simple care plans for everyday dentistry, and honest starting prices for every treatment."
      />
      <PricingCards />
      <TreatmentPriceTable />
      <CTABanner title="Want an exact estimate?" sub="Book a consultation and get a written plan with costs before any treatment." />
    </>
  );
}

import type { Metadata } from "next";
import { CTABanner, PageHero, ProcessSteps, ServicesGrid } from "@/components/site";

export const metadata: Metadata = {
  title: "Dental Services",
  description: "Cosmetic dentistry, clear aligners, dental implants, teeth whitening, root canal treatment and kids' dentistry at Smile Nest.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        crumb="Services"
        title={<>Complete care for <em className="text-brand-dark">every smile</em></>}
        sub="From routine check-ups to full smile makeovers — every treatment is planned digitally and explained clearly before we begin."
      />
      <ServicesGrid withHeading={false} />
      <ProcessSteps />
      <div className="pt-24" />
      <CTABanner />
    </>
  );
}

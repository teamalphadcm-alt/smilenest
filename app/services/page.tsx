import type { Metadata } from "next";
import { ServiceIndex, ServicesGrid } from "@/components/services";
import { CTABanner, ProcessSteps } from "@/components/sections";
import { PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "Dental Services in Whitefield, Bengaluru",
  description:
    "14 dental services in Whitefield, Bengaluru: general dentistry, teeth cleaning, dental implants, cosmetic and laser dentistry, oral surgery, dentures, crown & bridges, root canal, teeth whitening, periodontics, pediatric dentistry, orthodontics and full mouth rehabilitation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        crumb="Services"
        title={<>Complete dental care for <em className="text-brand-dark">your whole family</em></>}
        sub="From preventive check-ups to dental implants, laser dentistry and full mouth rehabilitation — specialist care with a gentle, patient-first approach, all under one roof in Whitefield."
      />
      <ServicesGrid
        heading={{
          eyebrow: "Most requested",
          title: (
            <>
              Treatments families <em className="text-brand-dark">ask us about most</em>
            </>
          ),
          sub: "Hover or tap a treatment to see it — every one starts with a gentle consultation.",
        }}
      />
      <ServiceIndex />
      <ProcessSteps />
      <div className="pt-20" />
      <CTABanner />
    </>
  );
}

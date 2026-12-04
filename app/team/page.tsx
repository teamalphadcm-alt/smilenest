import type { Metadata } from "next";
import { CTABanner, TeamGrid, WhyUs } from "@/components/sections";
import { PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "Our Dentists — Specialist MDS Doctors in Whitefield",
  description: "Meet the dentists at SmileNest, Whitefield — Dr. Moumita Chakraborty (BDS, MDS), Maxillofacial Prosthodontist & Oral Implantologist, and Dr. Urvashi Singh (BDS, MDS), Periodontist & Dental Laser Specialist.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        crumb="Team"
        title={<>The caring experts <em className="text-brand-dark">behind SmileNest</em></>}
        sub="Our founding dentists bring years of expertise, modern techniques and genuine compassion to every patient."
      />
      <TeamGrid />
      <WhyUs />
      <CTABanner title="Meet us in person." sub="Book a consultation with the specialist who suits your needs." />
    </>
  );
}

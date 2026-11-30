import type { Metadata } from "next";
import { CTABanner, PageHero, TeamGrid, WhyUs } from "@/components/site";

export const metadata: Metadata = {
  title: "Our Dentists",
  description: "Meet the specialist dentists at Smile Nest — cosmetic, implant, orthodontic and endodontic experts under one roof.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        crumb="Team"
        title={<>Specialists who <em className="text-brand-dark">listen first</em></>}
        sub="Every dentist at Smile Nest holds a postgraduate specialisation, so you're always treated by someone who focuses on exactly what you need."
      />
      <TeamGrid />
      <WhyUs />
      <CTABanner title="Meet us in person." sub="Book a consultation with the specialist who suits your needs." />
    </>
  );
}

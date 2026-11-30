import type { Metadata } from "next";
import { AboutStory, CTABanner, PageHero, StatsBand, TeamGrid, WhyUs, SectionHeading } from "@/components/site";
import { IMG } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet Smile Nest — a modern clinic built around honest plans, digital precision and calm, unhurried care.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Smile Nest"
        crumb="About"
        title={<>Gentle care, <em className="text-brand-dark">modern</em> dentistry</>}
        sub="We're a team of specialists who believe a dental visit should leave you informed, comfortable and genuinely looking forward to your next smile."
        image={IMG.clinic}
      />
      <StatsBand />
      <AboutStory />
      <WhyUs />
      <section className="px-5 pt-12 md:px-8">
        <SectionHeading eyebrow="Our specialists" title={<>The people behind <em className="text-brand-dark">your smile</em></>} />
      </section>
      <TeamGrid />
      <CTABanner />
    </>
  );
}

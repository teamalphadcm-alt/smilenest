import type { Metadata } from "next";
import { AboutStory, CTABanner, TeamGrid, WhyUs } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/site";
import { IMG } from "@/lib/data";

export const metadata: Metadata = {
  title: "About SmileNest — Family Dental Clinic in Whitefield",
  description: "SmileNest is a family dental clinic at Nallurhalli Circle, Whitefield, Bengaluru, founded by specialist dentists Dr. Moumita Chakraborty and Dr. Urvashi Singh — where dental care feels like coming home.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SmileNest"
        crumb="About"
        title={<>Where every smile <em className="text-brand-dark">finds a home</em></>}
        sub="More than a dental clinic — we're a caring community dedicated to making dental health comfortable, accessible and stress-free for every family."
        image={IMG.clinic}
        imageAlt="Inside SmileNest Dental Clinic, Whitefield"
      />
      <AboutStory />
      <WhyUs />
      <section className="px-5 pt-8 md:px-8 md:pt-12">
        <SectionHeading eyebrow="Our doctors" title={<>The people behind <em className="text-brand-dark">your smile</em></>} />
      </section>
      <TeamGrid />
      <CTABanner />
    </>
  );
}

import type { Metadata } from "next";
import { Results } from "@/components/home/Results";
import { CTABanner, PhotoGrid } from "@/components/sections";
import { PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "Results & Gallery",
  description: "See smile results from SmileNest Dental Clinic, Whitefield, and take a look inside our modern, family-friendly clinic.",
  alternates: { canonical: "/results" },
};

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results"
        crumb="Results"
        title={<>Smiles that speak <em className="text-brand-dark">for themselves</em></>}
        sub="Real people, real treatment plans, results shown exactly as they are."
      />
      <Results titleLead="Results Worth" titleTail="a Second Look" />
      <PhotoGrid />
      <CTABanner title="Your smile could be next." />
    </>
  );
}

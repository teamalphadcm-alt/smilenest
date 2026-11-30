import type { Metadata } from "next";
import { ContactSection, PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description: "Book a dental appointment at Smile Nest — call, WhatsApp or send your details online.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        crumb="Contact"
        title={<>Let&apos;s plan your <em className="text-brand-dark">visit</em></>}
        sub="Book an appointment, ask a question or tell us about a dental emergency — we reply fast."
      />
      <ContactSection />
    </>
  );
}

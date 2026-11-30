import type { Metadata } from "next";
import { TreatmentDetail } from "@/components/site";
import { SITE, TREATMENTS } from "@/lib/data";

const t = TREATMENTS.find((x) => x.slug === "dental-implants")!;

export const metadata: Metadata = {
  title: `${t.name} in ${SITE.address.city}`,
  description: `${t.short} ${t.intro}`.slice(0, 160),
  alternates: { canonical: "/dental-implants" },
};

export default function Page() {
  return <TreatmentDetail slug="dental-implants" />;
}

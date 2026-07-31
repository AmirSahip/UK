import type { Metadata } from "next";

import { CompanySection } from "@/components/sections/company-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";

export const metadata: Metadata = {
  title: "О компании",
  description:
    "MGM Service Company — эксплуатация жилых комплексов в Алматы: процессы и стандарты обслуживания.",
};

export default function AboutPage() {
  return (
    <>
      <CompanySection lead />
      <HowWeWorkSection tone="default" />
      <ContactCtaSection />
    </>
  );
}

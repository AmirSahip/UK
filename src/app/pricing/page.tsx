import type { Metadata } from "next";

import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { PricingSection } from "@/components/sections/pricing-section";

export const metadata: Metadata = {
  title: "Цены",
  description: "Тарифы на обслуживание жилых комплексов: базовый, стандарт и комплексный пакет.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection lead />
      <ContactCtaSection />
    </>
  );
}

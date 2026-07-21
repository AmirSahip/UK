import type { Metadata } from "next";

import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { ServicesSection } from "@/components/sections/services-section";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Инженерные и сервисные услуги для жилых комплексов: электрика, сантехника, диспетчеризация, аварийная служба 24/7.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesSection lead />
      <ContactCtaSection />
    </>
  );
}

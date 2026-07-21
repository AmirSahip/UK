import { AdvantagesSection } from "@/components/sections/advantages-section";
import { ClientsSection } from "@/components/sections/clients-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <AdvantagesSection />
      <TestimonialsSection />
      <ContactCtaSection />
    </>
  );
}

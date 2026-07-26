import { AdvantagesSection } from "@/components/sections/advantages-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AdvantagesSection />
      <TestimonialsSection />
      <ContactCtaSection />
    </>
  );
}

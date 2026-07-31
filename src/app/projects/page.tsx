import type { Metadata } from "next";

import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { ProjectsSection } from "@/components/sections/projects-section";

export const metadata: Metadata = {
  title: "Наши объекты",
  description: "Жилые комплексы в Алматы и области, которые обслуживает MGM Service Company.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsSection lead />
      <ContactCtaSection />
    </>
  );
}

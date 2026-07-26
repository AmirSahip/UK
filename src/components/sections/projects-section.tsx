import Image from "next/image";

import { SectionCta } from "@/components/layout/section-cta";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { SurfaceCard } from "@/components/ui/surface-card";
import { projects } from "@/lib/site-data";

type ProjectsSectionProps = {
  lead?: boolean;
  limit?: number;
};

export function ProjectsSection({ lead = false, limit }: ProjectsSectionProps) {
  const items = typeof limit === "number" ? projects.slice(0, limit) : projects;
  const isPreview = typeof limit === "number" && limit < projects.length;

  return (
    <SectionShell
      id="projects"
      tone="mint"
      divider={lead ? "none" : "top"}
      className={lead ? "pt-16 sm:pt-20 lg:pt-24" : undefined}
    >
      <SectionHeader
        eyebrow="Объекты"
        title="Дома, где уже живётся легче"
        description={
          isPreview
            ? "Жилые комплексы в Алматы и области, которые мы обслуживаем каждый день."
            : "Жилые комплексы в Алматы и области — с ухоженным двором и понятным сервисом для жителей."
        }
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
        {items.map((project, index) => (
          <FadeIn key={project.name} delay={(index % 3) * 0.05}>
            <SurfaceCard as="article" className="group overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#eef1f5]">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="border-t border-border px-5 py-5 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {project.city}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {project.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {project.services}
                </p>
              </div>
            </SurfaceCard>
          </FadeIn>
        ))}
      </div>
      {isPreview ? <SectionCta href="/projects" label="Все объекты" /> : null}
    </SectionShell>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionCta } from "@/components/layout/section-cta";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { SurfaceCard } from "@/components/ui/surface-card";
import { services } from "@/lib/site-data";

type ServicesSectionProps = {
  lead?: boolean;
  limit?: number;
};

export function ServicesSection({ lead = false, limit }: ServicesSectionProps) {
  const items = typeof limit === "number" ? services.slice(0, limit) : services;
  const isPreview = typeof limit === "number" && limit < services.length;

  return (
    <SectionShell
      id="services"
      tone="sky"
      divider={lead ? "none" : "top"}
      className={lead ? "pt-16 sm:pt-20 lg:pt-24" : undefined}
    >
      <SectionHeader
        eyebrow="Что делаем"
        title="Услуги с заботой о дворе и людях"
        description={
          isPreview
            ? "Главные направления — от инженерии до зелёных зон. Полный список на странице услуг."
            : "Инженерия, территория, чистота и поддержка 24/7 — чтобы дом жил спокойно, а двор радовал."
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((service, index) => {
          const Icon = service.icon;
          const iconTone =
            index % 2 === 0
              ? "bg-primary/10 text-primary ring-primary/15 group-hover:bg-primary group-hover:text-white"
              : "bg-brand-accent/10 text-brand-accent ring-brand-accent/20 group-hover:bg-brand-accent group-hover:text-white";
          return (
            <FadeIn key={service.title} delay={(index % 6) * 0.04}>
              <SurfaceCard
                as="article"
                className="group flex h-full flex-col p-6 lg:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex size-14 items-center justify-center rounded-2xl ring-1 transition-all duration-300 group-hover:scale-[1.03] ${iconTone}`}
                  >
                    <Icon className="size-6 stroke-[1.5]" aria-hidden />
                  </div>
                  <Link
                    href={isPreview ? "/services" : "/contacts"}
                    className="inline-flex size-9 items-center justify-center rounded-md border border-transparent text-primary opacity-0 transition-all duration-300 group-hover:border-border group-hover:bg-white group-hover:opacity-100"
                    aria-label={`Подробнее: ${service.title}`}
                  >
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.02em] text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <Link
                  href={isPreview ? "/services" : "/contacts"}
                  className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Подробнее
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </SurfaceCard>
            </FadeIn>
          );
        })}
      </div>
      {isPreview ? <SectionCta href="/services" label="Все услуги" /> : null}
    </SectionShell>
  );
}

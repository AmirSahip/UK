import { Check } from "lucide-react";
import Link from "next/link";

import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { SurfaceCard } from "@/components/ui/surface-card";
import { pricingPlans } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type PricingSectionProps = {
  lead?: boolean;
};

export function PricingSection({ lead = false }: PricingSectionProps) {
  return (
    <SectionShell
      id="pricing"
      tone="default"
      divider={lead ? "none" : "top"}
      className={lead ? "pt-16 sm:pt-20 lg:pt-24" : undefined}
    >
      <SectionHeader
        eyebrow="Тарифы"
        title="Цены"
        description="Три уровня сотрудничества. Точная стоимость рассчитывается после осмотра объекта и согласования перечня работ."
        align="center"
        className="mx-auto text-center"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan, index) => (
          <FadeIn key={plan.name} delay={index * 0.06}>
            <SurfaceCard
              as="article"
              className={cn(
                "flex h-full flex-col px-8 py-10 lg:py-12",
                plan.highlighted && "ring-1 ring-primary/15"
              )}
            >
              {plan.highlighted ? (
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                  Рекомендуем
                </p>
              ) : (
                <span className="block h-[17px]" aria-hidden />
              )}
              <h3 className="mt-3 text-xl font-semibold text-primary">{plan.name}</h3>
              <p className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground">
                {plan.price}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                {plan.description}
              </p>
              <ul className="mt-8 flex-1 space-y-3 border-t border-border pt-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-[14px] text-muted-foreground">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-brand-accent"
                      aria-hidden
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contacts"
                className={cn(
                  buttonVariants({
                    variant: plan.highlighted ? "default" : "outline",
                    size: "lg",
                  }),
                  "mt-10 h-11 w-full rounded-md text-[14px] font-semibold"
                )}
              >
                Получить предложение
              </Link>
            </SurfaceCard>
          </FadeIn>
        ))}
      </div>
    </SectionShell>
  );
}

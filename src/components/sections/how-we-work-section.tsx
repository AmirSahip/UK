import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { workProcessSteps } from "@/lib/site-data";

type HowWeWorkSectionProps = {
  tone?: "default" | "muted" | "subtle";
};

export function HowWeWorkSection({ tone = "default" }: HowWeWorkSectionProps) {
  return (
    <SectionShell id="process" tone={tone}>
      <SectionHeader
        eyebrow="Процесс"
        title="Как мы работаем"
        description="Прозрачная цепочка от первичного аудита до регулярной отчётности — в духе инженерных стандартов крупных сервисных компаний."
      />
      <div className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
        <div
          className="absolute top-8 hidden h-px bg-border lg:left-0 lg:block lg:w-full"
          aria-hidden
        />
        {workProcessSteps.map((item, index) => {
          const Icon = item.icon;
          return (
            <FadeIn key={item.step} delay={index * 0.06}>
              <article className="relative">
                <div className="flex items-start gap-4 lg:flex-col lg:items-stretch">
                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-white text-primary shadow-sm transition-shadow duration-300 hover:shadow-md">
                    <Icon className="size-5 stroke-[1.5]" aria-hidden />
                  </div>
                  <div className="min-w-0 pt-1 lg:pt-5">
                    <p className="text-[11px] font-semibold tabular-nums text-brand-accent">
                      {item.step}
                    </p>
                    <h3 className="mt-2 text-base font-semibold tracking-[-0.02em] text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </SectionShell>
  );
}

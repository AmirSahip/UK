import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { SurfaceCard } from "@/components/ui/surface-card";
import { workProcessSteps } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type HowWeWorkSectionProps = {
  tone?: "default" | "muted" | "subtle" | "sky" | "mint" | "sun";
};

const tones = [
  "border-primary/20 bg-primary/8 text-primary",
  "border-brand-accent/25 bg-brand-accent/10 text-brand-accent",
  "border-primary/15 bg-secondary text-primary",
  "border-brand-accent/20 bg-accent text-brand-accent",
  "border-primary/20 bg-primary/8 text-primary",
] as const;

export function HowWeWorkSection({ tone = "mint" }: HowWeWorkSectionProps) {
  return (
    <SectionShell id="process" tone={tone}>
      <SectionHeader
        eyebrow="Процесс"
        title="Как мы работаем"
        description="От первого аудита до регулярных отчётов — прозрачно, по шагам и без лишней бюрократии."
      />

      <ol className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
        {workProcessSteps.map((item, index) => {
          const Icon = item.icon;
          return (
            <FadeIn key={item.step} delay={index * 0.05} className="min-w-0 h-full">
              <li className="h-full list-none">
                <SurfaceCard className="flex h-full flex-col p-5 sm:p-6">
                  <p className="font-heading text-[12px] font-semibold tabular-nums text-brand-accent">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-[16px] font-semibold leading-snug tracking-[-0.02em] text-primary sm:text-[17px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <div
                    className={cn(
                      "mt-5 flex size-12 shrink-0 items-center justify-center rounded-2xl border",
                      tones[index % tones.length]
                    )}
                  >
                    <Icon className="size-5 stroke-[1.5]" aria-hidden />
                  </div>
                </SurfaceCard>
              </li>
            </FadeIn>
          );
        })}
      </ol>
    </SectionShell>
  );
}

import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { advantages } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function AdvantagesSection() {
  return (
    <SectionShell tone="default" divider="top">
      <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-20">
        <FadeIn className="lg:col-span-4 xl:col-span-5">
          <SectionHeader
            eyebrow="Преимущества"
            title="Надёжный партнёр для эксплуатации жилого фонда"
            description="Сочетаем отраслевой опыт, регламентированные процессы и оперативную работу с заявками жителей."
            className="mb-0 lg:mb-0 lg:max-w-md"
          />
          <div className="mt-10 hidden border-l-2 border-brand-accent/80 pl-5 lg:block">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Стандарты обслуживания, сопоставимые с практикой крупных инженерных и facility-компаний.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:mt-0 xl:col-span-7">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={index * 0.05}>
                <article
                  className={cn(
                    "group relative h-full overflow-hidden rounded-lg border border-border/90 bg-white p-6 shadow-sm",
                    "transition-[transform,box-shadow,border-color] duration-300 ease-out",
                    "hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/[0.06]"
                  )}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-accent transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-14 items-center justify-center rounded-full bg-primary/[0.07] text-primary ring-1 ring-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-white group-hover:ring-primary/30">
                      <Icon className="size-6 stroke-[1.5]" aria-hidden />
                    </div>
                    <span className="text-[11px] font-semibold tabular-nums text-muted-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}

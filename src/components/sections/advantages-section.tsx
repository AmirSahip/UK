import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import { FadeIn } from "@/components/motion/fade-in";
import { advantages } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const iconLooks = [
  "bg-sky/15 text-primary ring-sky/30 group-hover:bg-primary group-hover:text-white",
  "bg-brand-accent/15 text-[#0b7a55] ring-brand-accent/30 group-hover:bg-brand-accent group-hover:text-brand-accent-foreground",
  "bg-sunny/15 text-[#c2410c] ring-sunny/30 group-hover:bg-sunny group-hover:text-white",
  "bg-[#fbbf24]/20 text-[#a16207] ring-[#fbbf24]/40 group-hover:bg-[#fbbf24] group-hover:text-[#422006]",
  "bg-secondary text-primary ring-primary/15 group-hover:bg-primary group-hover:text-white",
  "bg-accent text-[#0b7a55] ring-brand-accent/25 group-hover:bg-brand-accent group-hover:text-brand-accent-foreground",
] as const;

const barLooks = [
  "bg-primary",
  "bg-brand-accent",
  "bg-sunny",
  "bg-[#fbbf24]",
  "bg-sky",
  "bg-brand-accent",
] as const;

export function AdvantagesSection() {
  return (
    <SectionShell tone="sky" divider="top">
      <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-20">
        <FadeIn className="lg:col-span-4 xl:col-span-5">
          <SectionHeader
            eyebrow="Почему мы"
            title="Серьёзный сервис — с лёгким характером"
            description="Опыт, скорость и понятные процессы. Без сухой бюрократии: жители чувствуют заботу, УК видит результат."
            className="mb-0 lg:mb-0 lg:max-w-md"
          />
          <div className="mt-10 hidden border-l-[3px] border-sunny pl-5 lg:block">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Работаем так, чтобы двор был живым, а заявки закрывались быстрее, чем остывает кофе.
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
                    "group relative h-full overflow-hidden rounded-2xl border border-white/90 bg-white/90 p-6",
                    "shadow-[0_12px_32px_-20px_rgba(14,92,168,0.4)]",
                    "transition-[transform,box-shadow] duration-300 ease-out",
                    "hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-18px_rgba(14,92,168,0.45)]"
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                      barLooks[index % barLooks.length]
                    )}
                    aria-hidden
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={cn(
                        "flex size-14 items-center justify-center rounded-2xl ring-1 transition-all duration-300 group-hover:rotate-3 group-hover:scale-105",
                        iconLooks[index % iconLooks.length]
                      )}
                    >
                      <Icon className="size-6 stroke-[1.5]" aria-hidden />
                    </div>
                    <span className="font-heading text-[12px] font-semibold tabular-nums text-muted-foreground/55">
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

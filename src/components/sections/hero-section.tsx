import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { stats } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section id="hero" className="border-b border-border bg-white">
      <Container className="pt-16 pb-0 sm:pt-20 lg:pt-24 xl:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <FadeIn className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Эксплуатация и содержание
            </p>
            <h1 className="mt-5 text-[2.125rem] font-semibold leading-[1.08] tracking-[-0.03em] text-primary sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]">
              Обслуживание жилых комплексов
            </h1>
            <p className="mt-8 max-w-xl text-[17px] leading-[1.7] text-muted-foreground lg:text-lg lg:leading-[1.75]">
              Инженерные системы, содержание территории и диспетчеризация заявок — по
              регламентам, с отчётностью для управляющих компаний и советов домов.
            </p>

            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Link
                href="/contacts"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-md px-8 text-[15px] font-semibold"
                )}
              >
                Получить консультацию
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary transition-colors hover:text-primary/80"
              >
                Наши услуги
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-5" delay={0.08}>
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#eef1f5] sm:aspect-[4/3] lg:aspect-[5/6] lg:min-h-[420px]">
              <Image
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=85"
                alt="Современный жилой комплекс"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </FadeIn>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border py-12 sm:grid-cols-4 lg:mt-20 lg:py-14">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.05}>
              <div>
                <p className="text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[12rem] text-[13px] leading-snug text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

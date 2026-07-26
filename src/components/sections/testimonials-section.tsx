"use client";

import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

import { SectionHeader } from "@/components/layout/section-header";
import { SectionShell } from "@/components/layout/section-shell";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { SurfaceCard } from "@/components/ui/surface-card";
import { testimonials } from "@/lib/site-data";

type TestimonialsSectionProps = {
  lead?: boolean;
  tone?: "default" | "muted" | "subtle" | "sky" | "mint" | "sun";
};

export function TestimonialsSection({
  lead = false,
  tone = "mint",
}: TestimonialsSectionProps) {
  const autoplay = useRef(
    Autoplay({
      delay: 4500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  return (
    <SectionShell
      id="testimonials"
      tone={tone}
      divider={lead ? "none" : "top"}
      className={lead ? "pt-16 sm:pt-20 lg:pt-24" : undefined}
    >
      <SectionHeader
        eyebrow="Говорят о нас"
        title="Отзывы, от которых тепло"
        description="Управляющие компании, советы домов и жители — делятся тем, как стало спокойнее жить и проще управлять домом."
        align="center"
        className="mx-auto text-center"
      />

      <Carousel
        opts={{ align: "start", loop: true }}
        plugins={[autoplay.current]}
        className="mx-auto w-full max-w-6xl px-10 sm:px-12"
      >
        <CarouselContent className="-ml-4 sm:-ml-6">
          {testimonials.map((item, index) => (
            <CarouselItem
              key={`${item.role}-${index}`}
              className="pl-4 sm:pl-6 md:basis-1/2 lg:basis-1/3"
            >
              <SurfaceCard className="flex h-full flex-col px-6 py-8 sm:px-7 sm:py-9">
                <span
                  className="font-heading text-5xl leading-none text-brand-accent/80"
                  aria-hidden
                >
                  “
                </span>
                <p className="mt-2 flex-1 text-[15px] leading-[1.7] text-foreground/90 sm:text-[16px]">
                  {item.text}
                </p>
                <footer className="mt-8 border-t border-border/80 pt-6">
                  <cite className="not-italic">
                    <span className="block text-[15px] font-semibold text-primary">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug text-muted-foreground">
                      {item.role}
                    </span>
                  </cite>
                </footer>
              </SurfaceCard>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="border-border bg-white/90 transition-all hover:scale-105 hover:border-brand-accent/40 hover:shadow-md" />
        <CarouselNext className="border-border bg-white/90 transition-all hover:scale-105 hover:border-brand-accent/40 hover:shadow-md" />
      </Carousel>
    </SectionShell>
  );
}

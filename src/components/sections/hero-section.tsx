"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/motion/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, stats } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const HERO_IMAGE = "/images/hero-residential.jpg";

const statColors = [
  "text-primary",
  "text-brand-accent",
  "text-sunny",
  "text-sky",
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.45], [0, -40]);

  return (
    <>
      <section
        ref={sectionRef}
        id="hero"
        className="relative -mt-14 h-[100svh] min-h-[560px] overflow-hidden"
      >
        <motion.div
          className="absolute inset-0"
          style={{ scale: imageScale, y: imageY }}
        >
          <Image
            src={HERO_IMAGE}
            alt="Жилой комплекс бизнес-класса с парком, зелёными и прогулочными зонами"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>

        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,40,80,0.45)_0%,rgba(14,92,168,0.28)_40%,rgba(8,50,70,0.78)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-accent/25 to-transparent"
          aria-hidden
        />

        <Container className="relative flex h-full flex-col justify-end pb-16 pt-28 sm:pb-20 lg:pb-24">
          <motion.div style={{ opacity: contentOpacity, y: contentY }}>
            <motion.p
              initial={{ opacity: 0, y: 18, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-[2.75rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl xl:text-[4.35rem]"
            >
              {siteConfig.name}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-2xl lg:text-[1.85rem]"
            >
              Дом, в котором всё работает — и жить приятно
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base lg:text-[17px] lg:leading-[1.7]"
            >
              Инженерные системы, зелёный двор и быстрые ответы на заявки — чтобы жители
              чувствовали заботу, а не бюрократию.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Link
                href="/contacts"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-xl bg-sunny px-8 text-[15px] font-semibold text-sunny-foreground hover:bg-[#ff8d5c] hover:scale-[1.02]"
                )}
              >
                Получить консультацию
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-white transition-all hover:gap-3 hover:text-brand-accent"
              >
                Наши услуги
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </motion.div>
          </motion.div>

          <motion.a
            href="#after-hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-white/60 transition-colors hover:text-white"
            aria-label="Листать вниз"
          >
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="size-5" aria-hidden />
            </motion.span>
          </motion.a>
        </Container>
      </section>

      <section id="after-hero" className="relative z-10 scroll-mt-20 bg-atmosphere-mint">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" aria-hidden />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <FadeIn>
            <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-primary/80">
              <span className="size-2.5 rotate-45 bg-sunny" aria-hidden />
              Эксплуатация с настроением
            </p>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold tracking-[-0.03em] text-primary sm:text-4xl">
              Порядок во дворе — и хорошее настроение у жителей
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-muted-foreground">
              Берём на себя сети, уборку, озеленение и заявки 24/7. Вы получаете спокойствие,
              прозрачные отчёты и двор, в который хочется выйти.
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5 lg:mt-16">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.08}>
                <div className="rounded-2xl border border-white/80 bg-white/80 p-5 shadow-[0_10px_30px_-18px_rgba(14,92,168,0.35)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                  <p
                    className={cn(
                      "font-heading text-3xl font-semibold tracking-[-0.03em] sm:text-4xl",
                      statColors[index % statColors.length]
                    )}
                  >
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
    </>
  );
}
